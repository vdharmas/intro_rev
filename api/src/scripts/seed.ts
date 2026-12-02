import "dotenv/config";
import type { PublishStatus } from "@prisma/client";
import { prisma } from "../helpers/prisma.js";
import { seedMediaAssets } from "../helpers/seed-assets.js";
import {
  seedExperiments,
  seedHobbies,
  seedProfile,
  seedProjects,
  seedSections,
  seedSiteSettings,
  seedTechnologyGroups,
} from "../helpers/seed-content.js";

async function seedSiteAndProfile(mediaIds: Map<string, string>) {
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: seedSiteSettings,
    create: { id: "default", ...seedSiteSettings },
  });

  const heroImageId = mediaIds.get("hero-chrome");

  if (!heroImageId) {
    throw new Error("The hero image was not prepared.");
  }

  const { socialLinks: _socialLinks, ...profileData } = seedProfile;

  await prisma.profile.upsert({
    where: { id: "default" },
    update: { ...profileData, heroImageId },
    create: { id: "default", ...profileData, heroImageId },
  });

  await prisma.socialLink.deleteMany({ where: { profileId: "default" } });

  if (seedProfile.socialLinks.length > 0) {
    await prisma.socialLink.createMany({
      data: seedProfile.socialLinks.map((socialLink, index) => ({
        profileId: "default",
        label: socialLink.label,
        href: socialLink.href,
        sortOrder: index,
      })),
    });
  }

  for (const section of seedSections) {
    const sectionData = {
      ...section,
      sectionNavigationLabel:
        section.sectionNavigationLabel ?? section.navigationLabel,
      sectionNavigationDescription:
        section.sectionNavigationDescription ?? section.navigationDescription,
    };

    await prisma.sectionContent.upsert({
      where: { key: section.key },
      update: sectionData,
      create: sectionData,
    });
  }
}

async function seedProjectCollection(mediaIds: Map<string, string>) {
  const publishedAt = new Date();

  for (const [sortOrder, project] of seedProjects.entries()) {
    const coverImageId = mediaIds.get(project.coverKey);

    if (!coverImageId) {
      throw new Error(`Missing project cover media: ${project.coverKey}`);
    }

    const projectData = {
      title: project.title,
      year: project.year,
      category: project.category,
      summary: project.summary,
      role: project.role,
      services: project.services,
      technologies: project.technologies,
      challenge: project.challenge,
      approach: project.approach,
      outcome: project.outcome,
      isFeatured: project.isFeatured,
      status: "PUBLISHED" as PublishStatus,
      publishedAt,
      sortOrder,
      coverImageId,
    };

    const savedProject = await prisma.project.upsert({
      where: { slug: project.slug },
      update: projectData,
      create: { slug: project.slug, ...projectData },
    });

    await prisma.projectGalleryImage.deleteMany({
      where: { projectId: savedProject.id },
    });

    for (const [galleryIndex, galleryKey] of project.galleryKeys.entries()) {
      const mediaAssetId = mediaIds.get(galleryKey);

      if (!mediaAssetId) {
        throw new Error(`Missing gallery media: ${galleryKey}`);
      }

      await prisma.projectGalleryImage.create({
        data: {
          projectId: savedProject.id,
          mediaAssetId,
          sortOrder: galleryIndex,
        },
      });
    }
  }
}

async function seedExperimentsCollection(mediaIds: Map<string, string>) {
  for (const [sortOrder, experiment] of seedExperiments.entries()) {
    const imageId = mediaIds.get(experiment.imageKey);

    if (!imageId) {
      throw new Error(`Missing experiment media: ${experiment.imageKey}`);
    }

    await prisma.creativeExperiment.upsert({
      where: { slug: experiment.slug },
      update: {
        title: experiment.title,
        category: experiment.category,
        year: experiment.year,
        summary: experiment.summary,
        technologies: experiment.technologies,
        imageId,
        status: "PUBLISHED",
        publishedAt: new Date(),
        sortOrder,
      },
      create: {
        slug: experiment.slug,
        title: experiment.title,
        category: experiment.category,
        year: experiment.year,
        summary: experiment.summary,
        technologies: experiment.technologies,
        imageId,
        status: "PUBLISHED",
        publishedAt: new Date(),
        sortOrder,
      },
    });
  }
}

async function seedTechnologyCollection() {
  for (const [sortOrder, group] of seedTechnologyGroups.entries()) {
    await prisma.technologyGroup.upsert({
      where: { slug: group.slug },
      update: {
        title: group.title,
        description: group.description,
        technologies: group.technologies,
        status: "PUBLISHED",
        publishedAt: new Date(),
        sortOrder,
      },
      create: {
        slug: group.slug,
        title: group.title,
        description: group.description,
        technologies: group.technologies,
        status: "PUBLISHED",
        publishedAt: new Date(),
        sortOrder,
      },
    });
  }
}

async function seedHobbyCollection(mediaIds: Map<string, string>) {
  for (const [sortOrder, hobby] of seedHobbies.entries()) {
    const imageId = mediaIds.get(hobby.imageKey);

    if (!imageId) {
      throw new Error(`Missing hobby media: ${hobby.imageKey}`);
    }

    await prisma.hobby.upsert({
      where: { slug: hobby.slug },
      update: {
        title: hobby.title,
        description: hobby.description,
        imageId,
        status: "PUBLISHED",
        publishedAt: new Date(),
        sortOrder,
      },
      create: {
        slug: hobby.slug,
        title: hobby.title,
        description: hobby.description,
        imageId,
        status: "PUBLISHED",
        publishedAt: new Date(),
        sortOrder,
      },
    });
  }
}

async function main() {
  console.log("Preparing media in object storage...");
  const mediaIds = await seedMediaAssets();
  console.log(`Prepared ${mediaIds.size} media assets.`);

  console.log("Writing portfolio content...");
  await seedSiteAndProfile(mediaIds);
  await seedProjectCollection(mediaIds);
  await seedExperimentsCollection(mediaIds);
  await seedTechnologyCollection();
  await seedHobbyCollection(mediaIds);
  console.log("Portfolio content is ready.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
