import type { PrismaClient } from "@prisma/client";
import { notFound } from "../helpers/errors.js";
import { requiredText } from "../helpers/validation.js";
import type { UpdateSiteSettingsInput } from "./generated/graphql.js";

export async function getSiteSettings(database: PrismaClient) {
  const settings = await database.siteSettings.findUnique({
    where: { id: "default" },
  });

  if (!settings) {
    notFound("Site settings have not been seeded.");
  }

  return settings;
}

export async function updateSiteSettings(
  database: PrismaClient,
  input: UpdateSiteSettingsInput,
) {
  return database.siteSettings.update({
    where: { id: "default" },
    data: {
      defaultTitle: requiredText(input.defaultTitle, "Default title", 160),
      titleTemplate: requiredText(input.titleTemplate, "Title template", 160),
      description: requiredText(input.description, "Description", 500),
      siteName: requiredText(input.siteName, "Site name", 120),
      openGraphTitle: requiredText(input.openGraphTitle, "Open Graph title", 160),
      openGraphDescription: requiredText(
        input.openGraphDescription,
        "Open Graph description",
        500,
      ),
      twitterTitle: requiredText(input.twitterTitle, "Twitter title", 160),
      twitterDescription: requiredText(
        input.twitterDescription,
        "Twitter description",
        500,
      ),
    },
  });
}
