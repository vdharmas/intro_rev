import type { PrismaClient } from "@prisma/client";
import { getProfile } from "./profile.model.js";
import { getSections } from "./section.model.js";
import { getSiteSettings } from "./site.model.js";
import { getProjects, projectInclude } from "./project.model.js";
import { getExperiments } from "./experiment.model.js";
import { getTechnologyGroups } from "./technology-group.model.js";
import { getHobbies } from "./hobby.model.js";

function sectionHref(sectionKey: string): string {
  return `/#${sectionKey.toLowerCase()}`;
}

type SectionRows = Awaited<ReturnType<typeof getSections>>;

function buildNavigation(sections: SectionRows) {
  return sections
    .filter((section) => section.showInPrimaryNav)
    .sort(
      (firstSection, secondSection) =>
        (firstSection.primaryNavPosition ?? 999) -
        (secondSection.primaryNavPosition ?? 999),
    )
    .map((section) => ({
      label: section.navigationLabel,
      href: sectionHref(section.key),
      sectionKey: section.key,
      chapter: section.chapter,
      description: section.navigationDescription,
    }));
}

function buildSectionNavigation(sections: SectionRows) {
  return sections.map((section) => ({
    label: section.sectionNavigationLabel || section.navigationLabel,
    href: sectionHref(section.key),
    sectionKey: section.key,
    chapter: section.chapter,
    description:
      section.sectionNavigationDescription || section.navigationDescription,
  }));
}

export async function getPortfolio(
  database: PrismaClient,
  visibility: "PUBLIC" | "ADMIN",
) {
  const collectionStatus = visibility === "PUBLIC" ? "PUBLISHED" : "ALL";
  const site = await getSiteSettings(database);
  const profile = await getProfile(database);
  const sections = await getSections(database);
  const projects = await getProjects(database, collectionStatus);
  const experiments = await getExperiments(database, collectionStatus);
  const technologyGroups = await getTechnologyGroups(database, collectionStatus);
  const hobbies = await getHobbies(database, collectionStatus);

  const navigation = buildNavigation(sections);
  const sectionNavigation = buildSectionNavigation(sections);

  return {
    site,
    profile,
    sections,
    navigation,
    sectionNavigation,
    projects,
    experiments,
    technologyGroups,
    hobbies,
  };
}

export async function getSiteShell(database: PrismaClient) {
  const site = await getSiteSettings(database);
  const profile = await getProfile(database);
  const sections = await getSections(database);

  return {
    site,
    profile,
    navigation: buildNavigation(sections),
    sectionNavigation: buildSectionNavigation(sections),
  };
}

export async function getProjectCounts(database: PrismaClient) {
  const [publishedProjects, draftProjects, mediaAssets] = await database.$transaction([
    database.project.count({ where: { status: "PUBLISHED" } }),
    database.project.count({ where: { status: "DRAFT" } }),
    database.mediaAsset.count({ where: { status: "READY" } }),
  ]);

  return { publishedProjects, draftProjects, mediaAssets };
}

export { projectInclude };
