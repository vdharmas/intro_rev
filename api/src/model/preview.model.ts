import { randomBytes } from "node:crypto";
import type { PrismaClient } from "@prisma/client";
import { badUserInput, notFound } from "../helpers/errors.js";
import { hashSessionToken } from "../helpers/auth.js";
import type { CreatePreviewGrantInput } from "./generated/graphql.js";

const previewDurationMilliseconds = 1000 * 60 * 15;

export async function createPreviewGrant(
  database: PrismaClient,
  adminId: string,
  input: CreatePreviewGrantInput,
) {
  if (input.scope === "PROJECT" && !input.contentId) {
    badUserInput("A project preview requires a project ID.");
  }

  if (input.contentId) {
    const project = await database.project.findUnique({
      where: { id: input.contentId },
      select: { id: true },
    });

    if (!project) {
      notFound("The project for this preview no longer exists.");
    }
  }

  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + previewDurationMilliseconds);

  await database.previewGrant.create({
    data: {
      tokenHash: hashSessionToken(token),
      adminId,
      scope: input.scope,
      contentId: input.contentId ?? null,
      expiresAt,
    },
  });

  return {
    token,
    expiresAt,
    scope: input.scope,
    contentId: input.contentId ?? null,
  };
}

export async function requirePreviewGrant(
  database: PrismaClient,
  token: string,
  expectedScope: "PORTFOLIO" | "PROJECT",
) {
  const grant = await database.previewGrant.findUnique({
    where: { tokenHash: hashSessionToken(token) },
  });

  if (
    !grant ||
    grant.scope !== expectedScope ||
    grant.expiresAt.getTime() <= Date.now()
  ) {
    notFound("This preview link is invalid or has expired.");
  }

  await database.previewGrant.update({
    where: { id: grant.id },
    data: { lastUsedAt: new Date() },
  });

  return grant;
}

export async function removeExpiredPreviewGrants(
  database: PrismaClient,
): Promise<void> {
  await database.previewGrant.deleteMany({
    where: { expiresAt: { lte: new Date() } },
  });
}
