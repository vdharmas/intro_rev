import type { PrismaClient, SectionKey } from "@prisma/client";
import { notFound } from "../helpers/errors.js";
import { requiredText } from "../helpers/validation.js";
import type { UpdateSectionInput } from "./generated/graphql.js";

export const sectionOrder: SectionKey[] = [
  "TOP",
  "ABOUT",
  "WORK",
  "EXPERTISE",
  "LAB",
  "LIFE",
  "CONTACT",
];

export async function getSections(database: PrismaClient) {
  const sections = await database.sectionContent.findMany();
  const sectionsByKey = new Map(sections.map((section) => [section.key, section]));

  return sectionOrder
    .map((key) => sectionsByKey.get(key))
    .filter((section): section is (typeof sections)[number] => Boolean(section));
}

export async function updateSection(
  database: PrismaClient,
  key: SectionKey,
  input: UpdateSectionInput,
) {
  const existingSection = await database.sectionContent.findUnique({
    where: { key },
  });

  if (!existingSection) {
    notFound("That section does not exist.");
  }

  return database.sectionContent.update({
    where: { key },
    data: {
      chapter: requiredText(input.chapter, "Chapter", 12),
      navigationLabel: requiredText(input.navigationLabel, "Navigation label", 80),
      navigationDescription: requiredText(
        input.navigationDescription,
        "Navigation description",
        240,
      ),
      sectionNavigationLabel: requiredText(
        input.sectionNavigationLabel,
        "Section navigation label",
        80,
      ),
      sectionNavigationDescription: requiredText(
        input.sectionNavigationDescription,
        "Section navigation description",
        240,
      ),
      showInPrimaryNav: input.showInPrimaryNav,
      primaryNavPosition: input.primaryNavPosition ?? null,
      eyebrow: requiredText(input.eyebrow, "Eyebrow", 120),
      title: input.title.trim(),
      accentTitle: input.accentTitle.trim(),
      description: input.description.trim(),
      supportingTitle: input.supportingTitle.trim(),
      supportingText: input.supportingText.trim(),
      secondaryTitle: input.secondaryTitle.trim(),
      secondaryText: input.secondaryText.trim(),
      primaryActionLabel: input.primaryActionLabel.trim(),
      primaryActionHref: input.primaryActionHref.trim(),
      secondaryActionLabel: input.secondaryActionLabel.trim(),
      secondaryActionHref: input.secondaryActionHref.trim(),
      artworkLabel: input.artworkLabel.trim(),
      artworkText: input.artworkText.trim(),
      footerText: input.footerText.trim(),
    },
  });
}
