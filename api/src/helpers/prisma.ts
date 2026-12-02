import { PrismaClient } from "@prisma/client";

const globalPrisma = globalThis as unknown as {
  portfolioPrisma?: PrismaClient;
};

export const prisma =
  globalPrisma.portfolioPrisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["warn", "error"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalPrisma.portfolioPrisma = prisma;
}
