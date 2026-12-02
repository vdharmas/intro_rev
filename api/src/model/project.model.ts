import type { Prisma, PrismaClient } from "@prisma/client";
import { badUserInput, conflict, notFound } from "../helpers/errors.js";
import { revalidateContent } from "../helpers/auth.js";
import { reorderCollection } from "../helpers/reorder.js";
import {
  normalizeSlug,
  normalizeTextArray,
  optionalHttpUrl,
  optionalText,
  requiredText,
  validateYear,
} from "../helpers/validation.js";
import type {
  CreateProjectInput,
  UpdateProjectInput,
} from "./generated/graphql.js";

export const projectInclude = {
  coverImage: true,
  gallery: {
    include: { mediaAsset: true },
    orderBy: { sortOrder: "asc" as const },
  },
} satisfies Prisma.ProjectInclude;

export type ProjectWithRelations = Prisma.ProjectGetPayload<{
  include: typeof projectInclude;
}>;

const orderedProject = [{ sortOrder: "asc" as const }, { id: "asc" as const }];

export function getProjects(
  database: PrismaClient,
  status: "DRAFT" | "PUBLISHED" | "ALL",
) {
  return database.project.findMany({
    where: status === "ALL" ? undefined : { status },
    include: projectInclude,
    orderBy: orderedProject,
  });
}

export async function getProjectPage(
  database: PrismaClient,
  slug: string,
  status: "DRAFT" | "PUBLISHED" | "ALL",
) {
  const projects = await getProjects(database, status);
  const projectIndex = projects.findIndex((project) => project.slug === slug);

  if (projectIndex < 0) {
    return null;
  }

  return {
    project: projects[projectIndex],
    nextProject:
      projects.length > 1
        ? projects[(projectIndex + 1) % projects.length]
        : null,
  };
}

export function getProjectRoutes(database: PrismaClient) {
  return database.project.findMany({
    where: { status: "PUBLISHED" },
    select: { slug: true, updatedAt: true },
    orderBy: orderedProject,
  });
}

async function validateGallery(
  database: PrismaClient,
  gallery: CreateProjectInput["gallery"],
) {
  if (gallery.length > 30) {
    badUserInput("Projects may contain at most 30 gallery images.");
  }

  if (new Set(gallery.map((image) => image.mediaAssetId)).size !== gallery.length) {
    badUserInput("Each gallery image may only be used once.");
  }

  for (const image of gallery) {
    const media = await database.mediaAsset.findUnique({
      where: { id: image.mediaAssetId },
    });

    if (!media || media.status !== "READY") {
      badUserInput("Every gallery image must be ready.");
    }
  }
}

async function normalizeProjectInput(
  database: PrismaClient,
  input: CreateProjectInput,
) {
  const coverImage = await database.mediaAsset.findUnique({
    where: { id: input.coverImageId },
  });

  if (!coverImage || coverImage.status !== "READY") {
    badUserInput("Choose a ready cover image.");
  }

  await validateGallery(database, input.gallery);

  return {
    slug: normalizeSlug(input.slug),
    title: requiredText(input.title, "Title", 160),
    year: validateYear(input.year),
    category: requiredText(input.category, "Category", 100),
    summary: requiredText(input.summary, "Summary", 500),
    role: requiredText(input.role, "Role", 160),
    services: normalizeTextArray(input.services),
    technologies: normalizeTextArray(input.technologies),
    challenge: requiredText(input.challenge, "Challenge"),
    approach: requiredText(input.approach, "Approach"),
    outcome: requiredText(input.outcome, "Outcome"),
    liveUrl: optionalHttpUrl(input.liveUrl, "Live site URL"),
    sourceUrl: optionalHttpUrl(input.sourceUrl, "Source URL"),
    seoTitle: optionalText(input.seoTitle),
    seoDescription: optionalText(input.seoDescription),
    isFeatured: input.isFeatured,
    coverImageId: input.coverImageId,
  };
}

function galleryCreateData(gallery: CreateProjectInput["gallery"]) {
  return gallery.map((image, index) => ({
    mediaAssetId: image.mediaAssetId,
    altText: optionalText(image.altText),
    sortOrder: index,
  }));
}

export async function createProject(
  database: PrismaClient,
  input: CreateProjectInput,
) {
  const normalizedInput = await normalizeProjectInput(database, input);
  const lastProject = await database.project.findFirst({
    orderBy: { sortOrder: "desc" },
    select: { sortOrder: true },
  });

  const project = await database.project.create({
    data: {
      ...normalizedInput,
      status: "DRAFT",
      sortOrder: (lastProject?.sortOrder ?? -1) + 1,
      gallery: { create: galleryCreateData(input.gallery) },
    },
    include: projectInclude,
  });

  return project;
}

export async function updateProject(
  database: PrismaClient,
  input: UpdateProjectInput,
) {
  const existingProject = await database.project.findUnique({
    where: { id: input.id },
  });

  if (!existingProject) {
    notFound("Project not found.");
  }

  if (
    Math.abs(existingProject.updatedAt.getTime() - new Date(input.expectedUpdatedAt).getTime()) >
    1000
  ) {
    conflict("This project changed elsewhere. Refresh before saving.");
  }

  const normalizedInput = await normalizeProjectInput(database, input);
  const normalizedSlug = normalizeSlug(input.slug);

  if (existingProject.publishedAt && normalizedSlug !== existingProject.slug) {
    badUserInput("Published project slugs cannot be changed.");
  }

  return database.$transaction(async (transaction) => {
    await transaction.projectGalleryImage.deleteMany({
      where: { projectId: input.id },
    });

    return transaction.project.update({
      where: { id: input.id },
      data: {
        ...normalizedInput,
        slug: normalizedSlug,
        gallery: { create: galleryCreateData(input.gallery) },
      },
      include: projectInclude,
    });
  });
}

export async function publishProject(
  database: PrismaClient,
  id: string,
) {
  const project = await database.project.findUnique({
    where: { id },
    include: projectInclude,
  });

  if (!project) {
    notFound("Project not found.");
  }

  if (project.coverImage.status !== "READY") {
    badUserInput("A ready cover image is required before publishing.");
  }

  if (project.gallery.some((image) => image.mediaAsset.status !== "READY")) {
    badUserInput("Every gallery image must be ready before publishing.");
  }

  return database.project.update({
    where: { id },
    data: {
      status: "PUBLISHED",
      publishedAt: project.publishedAt ?? new Date(),
    },
    include: projectInclude,
  });
}

export async function unpublishProject(
  database: PrismaClient,
  id: string,
) {
  const project = await database.project.findUnique({ where: { id } });

  if (!project) {
    notFound("Project not found.");
  }

  return database.project.update({
    where: { id },
    data: { status: "DRAFT" },
    include: projectInclude,
  });
}

export async function deleteProject(database: PrismaClient, id: string) {
  const project = await database.project.findUnique({ where: { id } });

  if (!project) {
    notFound("Project not found.");
  }

  await database.project.delete({ where: { id } });
  return true;
}

export async function reorderProjects(
  database: PrismaClient,
  projectIds: string[],
) {
  await reorderCollection(database, "project", projectIds);
  return getProjects(database, "ALL");
}

export async function notifyProjectChange(reason: string) {
  await revalidateContent(reason);
}
