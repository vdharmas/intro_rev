import type { Prisma, PrismaClient } from "@prisma/client";
import { badUserInput, conflict, notFound } from "../helpers/errors.js";
import { reorderCollection } from "../helpers/reorder.js";
import {
  normalizeSlug,
  normalizeTextArray,
  optionalHttpUrl,
  requiredText,
  validateYear,
} from "../helpers/validation.js";
import type {
  CreateExperimentInput,
  UpdateExperimentInput,
} from "./generated/graphql.js";

const experimentInclude = { image: true } satisfies Prisma.CreativeExperimentInclude;
const orderedExperiment = [{ sortOrder: "asc" as const }, { id: "asc" as const }];

export function getExperiments(
  database: PrismaClient,
  status: "DRAFT" | "PUBLISHED" | "ALL",
) {
  return database.creativeExperiment.findMany({
    where: status === "ALL" ? undefined : { status },
    include: experimentInclude,
    orderBy: orderedExperiment,
  });
}

async function normalizeExperimentInput(
  database: PrismaClient,
  input: CreateExperimentInput,
) {
  const image = await database.mediaAsset.findUnique({
    where: { id: input.imageId },
  });

  if (!image || image.status !== "READY") {
    badUserInput("Choose a ready experiment image.");
  }

  return {
    slug: normalizeSlug(input.slug),
    title: requiredText(input.title, "Title", 160),
    category: requiredText(input.category, "Category", 100),
    year: validateYear(input.year),
    summary: requiredText(input.summary, "Summary", 500),
    technologies: normalizeTextArray(input.technologies),
    imageId: input.imageId,
    demoUrl: optionalHttpUrl(input.demoUrl, "Demo URL"),
    sourceUrl: optionalHttpUrl(input.sourceUrl, "Source URL"),
  };
}

export async function createExperiment(
  database: PrismaClient,
  input: CreateExperimentInput,
) {
  const normalizedInput = await normalizeExperimentInput(database, input);
  const lastItem = await database.creativeExperiment.findFirst({
    orderBy: { sortOrder: "desc" },
    select: { sortOrder: true },
  });

  return database.creativeExperiment.create({
    data: {
      ...normalizedInput,
      status: "DRAFT",
      sortOrder: (lastItem?.sortOrder ?? -1) + 1,
    },
    include: experimentInclude,
  });
}

export async function updateExperiment(
  database: PrismaClient,
  input: UpdateExperimentInput,
) {
  const existing = await database.creativeExperiment.findUnique({
    where: { id: input.id },
  });

  if (!existing) {
    notFound("Experiment not found.");
  }

  if (
    Math.abs(existing.updatedAt.getTime() - new Date(input.expectedUpdatedAt).getTime()) >
    1000
  ) {
    conflict("This experiment changed elsewhere. Refresh before saving.");
  }

  if (existing.publishedAt && input.slug !== existing.slug) {
    badUserInput("Published experiment slugs cannot be changed.");
  }

  return database.creativeExperiment.update({
    where: { id: input.id },
    data: await normalizeExperimentInput(database, input),
    include: experimentInclude,
  });
}

export async function publishExperiment(database: PrismaClient, id: string) {
  const experiment = await database.creativeExperiment.findUnique({
    where: { id },
    include: experimentInclude,
  });

  if (!experiment) {
    notFound("Experiment not found.");
  }

  if (experiment.image.status !== "READY") {
    badUserInput("A ready image is required before publishing.");
  }

  return database.creativeExperiment.update({
    where: { id },
    data: {
      status: "PUBLISHED",
      publishedAt: experiment.publishedAt ?? new Date(),
    },
    include: experimentInclude,
  });
}

export async function unpublishExperiment(database: PrismaClient, id: string) {
  const experiment = await database.creativeExperiment.findUnique({ where: { id } });

  if (!experiment) {
    notFound("Experiment not found.");
  }

  return database.creativeExperiment.update({
    where: { id },
    data: { status: "DRAFT" },
    include: experimentInclude,
  });
}

export async function deleteExperiment(database: PrismaClient, id: string) {
  const experiment = await database.creativeExperiment.findUnique({ where: { id } });

  if (!experiment) {
    notFound("Experiment not found.");
  }

  await database.creativeExperiment.delete({ where: { id } });
  return true;
}

export async function reorderExperiments(
  database: PrismaClient,
  experimentIds: string[],
) {
  await reorderCollection(database, "creativeExperiment", experimentIds);
  return getExperiments(database, "ALL");
}
