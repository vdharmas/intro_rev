import {
  createHash,
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";
import type { PrismaClient } from "@prisma/client";
import { GraphQLError } from "graphql";
import { prisma } from "./prisma.js";
import { unauthenticated } from "./errors.js";
import { validateEmail } from "./validation.js";

const scrypt = promisify(scryptCallback);
const sessionDurationMilliseconds = 1000 * 60 * 60 * 24 * 7;

interface LoginAttempt {
  count: number;
  resetAt: number;
}

const loginAttempts = new Map<string, LoginAttempt>();
const maximumLoginAttempts = 5;
const loginWindowMilliseconds = 1000 * 60 * 15;

export function hashSessionToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function hashPassword(password: string): Promise<string> {
  if (password.length < 12) {
    throw new Error("Admin passwords must be at least 12 characters.");
  }

  const salt = randomBytes(16).toString("hex");
  const derivedKey = (await scrypt(password, salt, 64)) as Buffer;
  return `scrypt$${salt}$${derivedKey.toString("hex")}`;
}

export async function verifyPassword(
  password: string,
  storedHash: string,
): Promise<boolean> {
  const [algorithm, salt, hash] = storedHash.split("$");

  if (algorithm !== "scrypt" || !salt || !hash) {
    return false;
  }

  const storedKey = Buffer.from(hash, "hex");
  const derivedKey = (await scrypt(password, salt, storedKey.length)) as Buffer;

  return (
    storedKey.length === derivedKey.length &&
    timingSafeEqual(storedKey, derivedKey)
  );
}

export function issueSessionToken(): {
  token: string;
  tokenHash: string;
  expiresAt: Date;
} {
  const token = randomBytes(32).toString("base64url");
  return {
    token,
    tokenHash: hashSessionToken(token),
    expiresAt: new Date(Date.now() + sessionDurationMilliseconds),
  };
}

export async function authenticateAdmin(
  authorizationHeader?: string,
): Promise<{ id: string; email: string } | null> {
  if (!authorizationHeader?.startsWith("Bearer ")) {
    return null;
  }

  const token = authorizationHeader.slice("Bearer ".length).trim();

  if (!token) {
    return null;
  }

  const session = await prisma.adminSession.findUnique({
    where: { tokenHash: hashSessionToken(token) },
    include: { user: true },
  });

  if (!session || session.expiresAt.getTime() <= Date.now()) {
    return null;
  }

  if (Date.now() - session.lastSeenAt.getTime() > 1000 * 60 * 60) {
    await prisma.adminSession.update({
      where: { id: session.id },
      data: { lastSeenAt: new Date() },
    });
  }

  return { id: session.user.id, email: session.user.email };
}

export function requireAdmin(
  admin: { id: string; email: string } | null,
): { id: string; email: string } {
  if (!admin) {
    unauthenticated();
  }

  return admin;
}

export async function loginAdmin(
  database: PrismaClient,
  email: string,
  password: string,
) {
  const normalizedEmail = validateEmail(email);
  const now = Date.now();
  const attempt = loginAttempts.get(normalizedEmail);

  if (attempt && attempt.resetAt > now && attempt.count >= maximumLoginAttempts) {
    throw new GraphQLError("Too many login attempts. Try again later.", {
      extensions: { code: "BAD_USER_INPUT" },
    });
  }

  const user = await database.adminUser.findUnique({
    where: { email: normalizedEmail },
  });

  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    const currentAttempt =
      attempt && attempt.resetAt > now
        ? attempt
        : { count: 0, resetAt: now + loginWindowMilliseconds };

    loginAttempts.set(normalizedEmail, {
      count: currentAttempt.count + 1,
      resetAt: currentAttempt.resetAt,
    });

    throw new GraphQLError("Email or password is incorrect.", {
      extensions: { code: "UNAUTHENTICATED" },
    });
  }

  loginAttempts.delete(normalizedEmail);
  const sessionToken = issueSessionToken();

  await database.$transaction([
    database.adminSession.create({
      data: {
        tokenHash: sessionToken.tokenHash,
        userId: user.id,
        expiresAt: sessionToken.expiresAt,
      },
    }),
    database.adminUser.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    }),
  ]);

  return {
    token: sessionToken.token,
    expiresAt: sessionToken.expiresAt,
    user,
  };
}

export async function revalidateContent(reason: string): Promise<void> {
  const revalidationUrl = process.env.APP_REVALIDATION_URL;
  const revalidationSecret = process.env.REVALIDATION_SECRET;

  if (!revalidationUrl || !revalidationSecret) {
    return;
  }

  try {
    const response = await fetch(revalidationUrl, {
      method: "POST",
      headers: {
        authorization: `Bearer ${revalidationSecret}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ reason }),
    });

    if (!response.ok) {
      console.error(`Revalidation failed with status ${response.status}.`);
    }
  } catch (error) {
    console.error("Revalidation request failed.", error);
  }
}
