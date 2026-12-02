import "dotenv/config";
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { hashPassword } from "../helpers/auth.js";
import { prisma } from "../helpers/prisma.js";
import { validateEmail } from "../helpers/validation.js";

async function readAdminCredentials() {
  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    return {
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    };
  }

  const prompt = createInterface({ input, output });

  try {
    const email = await prompt.question("Admin email: ");
    const password = await prompt.question("Admin password (12+ characters): ");
    return { email, password };
  } finally {
    prompt.close();
  }
}

async function main() {
  const credentials = await readAdminCredentials();
  const email = validateEmail(credentials.email);

  if (credentials.password.length < 12) {
    throw new Error("Admin passwords must be at least 12 characters.");
  }

  const passwordHash = await hashPassword(credentials.password);
  const admin = await prisma.adminUser.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, passwordHash },
  });

  await prisma.adminSession.deleteMany({ where: { userId: admin.id } });
  console.log(`Admin ready: ${admin.email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
