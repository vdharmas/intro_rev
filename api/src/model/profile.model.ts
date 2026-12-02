import type { PrismaClient } from "@prisma/client";
import { badUserInput, notFound } from "../helpers/errors.js";
import {
  normalizeTextArray,
  optionalHttpUrl,
  requiredText,
  validateEmail,
} from "../helpers/validation.js";
import type { UpdateProfileInput } from "./generated/graphql.js";

export const profileInclude = {
  heroImage: true,
  socialLinks: { orderBy: { sortOrder: "asc" as const } },
};

export async function getProfile(database: PrismaClient) {
  const profile = await database.profile.findUnique({
    where: { id: "default" },
    include: profileInclude,
  });

  if (!profile) {
    notFound("Profile content has not been seeded.");
  }

  return profile;
}

export async function updateProfile(
  database: PrismaClient,
  input: UpdateProfileInput,
) {
  const heroImage = await database.mediaAsset.findUnique({
    where: { id: input.heroImageId },
  });

  if (!heroImage || heroImage.status !== "READY") {
    badUserInput("Choose a ready hero image.");
  }

  const socialLinks = input.socialLinks.map((socialLink) => ({
    label: requiredText(socialLink.label, "Social link label", 80),
    href: optionalHttpUrl(socialLink.href, "Social link URL"),
  }));

  if (socialLinks.some((socialLink) => !socialLink.href)) {
    badUserInput("Social links require a valid URL.");
  }

  return database.$transaction(async (transaction) => {
    await transaction.socialLink.deleteMany({
      where: { profileId: "default" },
    });

    return transaction.profile.update({
      where: { id: "default" },
      data: {
        displayName: requiredText(input.displayName, "Display name", 100),
        wordmark: requiredText(input.wordmark, "Wordmark", 60),
        title: requiredText(input.title, "Title", 160),
        location: requiredText(input.location, "Location", 160),
        availability: requiredText(input.availability, "Availability", 120),
        email: validateEmail(input.email),
        practiceYear: input.practiceYear,
        heroFirstLine: requiredText(input.heroFirstLine, "Hero first line", 160),
        heroSecondLine: requiredText(input.heroSecondLine, "Hero second line", 160),
        heroAccentLine: requiredText(input.heroAccentLine, "Hero accent line", 160),
        heroIntroduction: requiredText(
          input.heroIntroduction,
          "Hero introduction",
          500,
        ),
        biography: requiredText(input.biography, "Biography", 2000),
        disciplines: normalizeTextArray(input.disciplines),
        heroImageId: input.heroImageId,
        socialLinks: {
          create: socialLinks.map((socialLink, index) => ({
            label: socialLink.label,
            href: socialLink.href as string,
            sortOrder: index,
          })),
        },
      },
      include: profileInclude,
    });
  });
}
