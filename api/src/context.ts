import type { PrismaClient } from "@prisma/client";
import { prisma } from "./helpers/prisma.js";
import { authenticateAdmin } from "./helpers/auth.js";
import { hashSessionToken } from "./helpers/auth.js";

export type AppContext = Record<PropertyKey, unknown> & {
  prisma: PrismaClient;
  admin: { id: string; email: string } | null;
  sessionTokenHash: string | null;
};

export async function createContext({
  authorizationHeader,
}: {
  authorizationHeader?: string;
}): Promise<AppContext> {
  const admin = await authenticateAdmin(authorizationHeader);
  const token = authorizationHeader?.startsWith("Bearer ")
    ? authorizationHeader.slice("Bearer ".length).trim()
    : "";

  return {
    prisma,
    admin,
    sessionTokenHash: token ? hashSessionToken(token) : null,
  };
}
