import type { PrismaClient } from "@prisma/client";
import { badUserInput, conflict, notFound } from "../helpers/errors.js";
import { reorderCollection } from "../helpers/reorder.js";
import {
  normalizeSlug,
  normalizeTextArray,
  requiredText,
} from "../helpers/validation.js";
import type {
  CreateTechnologyGroupInput,
  UpdateTechnologyGroupInput,
} from "./generated/graphql.js";

const orderedGroup = [{ sortOrder: "asc" as const }, { id: "asc" as const }];

export function getTechnologyGroups(
  database: PrismaClient,
  status: "DRAFT" | "PUBLISHED" | "ALL",
) {
  return database.technologyGroup.findMany({
    where: status === "ALL" ? undefined : { status },
    orderBy: orderedGroup,
  });
}

function normalizeTechnologyGroupInput(input: CreateTechnologyGroupInput) {
  return {
    slug: normalizeSlug(input.slug),
    title: requiredText(input.title, "Title", 160),
    description: requiredText(input.description, "Description", 800),
    technologies: normalizeTextArray(input.technologies),
  };
}

export async function createTechnologyGroup(
  database: PrismaClient,
  input: CreateTechnologyGroupInput,
) {
  const lastItem = await database.technologyGroup.findFirst({
    orderBy: { sortOrder: "desc" },
    select: { sortOrder: true },
  });

  return database.technologyGroup.create({
    data: {
      ...normalizeTechnologyGroupInput(input),
      status: "DRAFT",
      sortOrder: (lastItem?.sortOrder ?? -1) + 1,
    },
  });
}

export async function updateTechnologyGroup(
  database: PrismaClient,
  input: UpdateTechnologyGroupInput,
) {
  const existing = await database.technologyGroup.findUnique({
    where: { id: input.id },
  });

  if (!existing) {
    notFound("Technology group not found.");
  }

  if (
    Math.abs(existing.updatedAt.getTime() - new Date(input.expectedUpdatedAt).getTime()) >
    1000
  ) {
    conflict("This technology group changed elsewhere. Refresh before saving.");
  }

  if (existing.publishedAt && input.slug !== existing.slug) {
    badUserInput("Published technology group slugs cannot be changed.");
  }

  return database.technologyGroup.update({
    where: { id: input.id },
    data: normalizeTechnologyGroupInput(input),
  });
}

export async function publishTechnologyGroup(database: PrismaClient, id: string) {
  const group = await database.technologyGroup.findUnique({ where: { id } });

  if (!group) {
    notFound("Technology group not found.");
  }

  return database.technologyGroup.update({
    where: { id },
    data: { status: "PUBLISHED", publishedAt: group.publishedAt ?? new Date() },
  });
}

export async function unpublishTechnologyGroup(database: PrismaClient, id: string) {
  const group = await database.technologyGroup.findUnique({ where: { id } });

  if (!group) {
    notFound("Technology group not found.");
  }

  return database.technologyGroup.update({
    where: { id },
    data: { status: "DRAFT" },
  });
}

export async function deleteTechnologyGroup(database: PrismaClient, id: string) {
  const group = await database.technologyGroup.findUnique({ where: { id } });

  if (!group) {
    notFound("Technology group not found.");
  }

  await database.technologyGroup.delete({ where: { id } });
  return true;
}

export async function reorderTechnologyGroups(
  database: PrismaClient,
  groupIds: string[],
) {
  await reorderCollection(database, "technologyGroup", groupIds);
  return getTechnologyGroups(database, "ALL");
}
