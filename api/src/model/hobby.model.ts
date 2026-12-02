import type { Prisma, PrismaClient } from "@prisma/client";
import { badUserInput, conflict, notFound } from "../helpers/errors.js";
import { reorderCollection } from "../helpers/reorder.js";
import { normalizeSlug, requiredText } from "../helpers/validation.js";
import type { CreateHobbyInput, UpdateHobbyInput } from "./generated/graphql.js";

const hobbyInclude = { image: true } satisfies Prisma.HobbyInclude;
const orderedHobby = [{ sortOrder: "asc" as const }, { id: "asc" as const }];

export function getHobbies(
  database: PrismaClient,
  status: "DRAFT" | "PUBLISHED" | "ALL",
) {
  return database.hobby.findMany({
    where: status === "ALL" ? undefined : { status },
    include: hobbyInclude,
    orderBy: orderedHobby,
  });
}

async function normalizeHobbyInput(
  database: PrismaClient,
  input: CreateHobbyInput,
) {
  const image = await database.mediaAsset.findUnique({
    where: { id: input.imageId },
  });

  if (!image || image.status !== "READY") {
    badUserInput("Choose a ready hobby image.");
  }

  return {
    slug: normalizeSlug(input.slug),
    title: requiredText(input.title, "Title", 120),
    description: requiredText(input.description, "Description", 800),
    imageId: input.imageId,
  };
}

export async function createHobby(
  database: PrismaClient,
  input: CreateHobbyInput,
) {
  const normalizedInput = await normalizeHobbyInput(database, input);
  const lastItem = await database.hobby.findFirst({
    orderBy: { sortOrder: "desc" },
    select: { sortOrder: true },
  });

  return database.hobby.create({
    data: {
      ...normalizedInput,
      status: "DRAFT",
      sortOrder: (lastItem?.sortOrder ?? -1) + 1,
    },
    include: hobbyInclude,
  });
}

export async function updateHobby(
  database: PrismaClient,
  input: UpdateHobbyInput,
) {
  const existing = await database.hobby.findUnique({ where: { id: input.id } });

  if (!existing) {
    notFound("Hobby not found.");
  }

  if (
    Math.abs(existing.updatedAt.getTime() - new Date(input.expectedUpdatedAt).getTime()) >
    1000
  ) {
    conflict("This hobby changed elsewhere. Refresh before saving.");
  }

  if (existing.publishedAt && input.slug !== existing.slug) {
    badUserInput("Published hobby slugs cannot be changed.");
  }

  return database.hobby.update({
    where: { id: input.id },
    data: await normalizeHobbyInput(database, input),
    include: hobbyInclude,
  });
}

export async function publishHobby(database: PrismaClient, id: string) {
  const hobby = await database.hobby.findUnique({
    where: { id },
    include: hobbyInclude,
  });

  if (!hobby) {
    notFound("Hobby not found.");
  }

  if (hobby.image.status !== "READY") {
    badUserInput("A ready image is required before publishing.");
  }

  return database.hobby.update({
    where: { id },
    data: { status: "PUBLISHED", publishedAt: hobby.publishedAt ?? new Date() },
    include: hobbyInclude,
  });
}

export async function unpublishHobby(database: PrismaClient, id: string) {
  const hobby = await database.hobby.findUnique({ where: { id } });

  if (!hobby) {
    notFound("Hobby not found.");
  }

  return database.hobby.update({
    where: { id },
    data: { status: "DRAFT" },
    include: hobbyInclude,
  });
}

export async function deleteHobby(database: PrismaClient, id: string) {
  const hobby = await database.hobby.findUnique({ where: { id } });

  if (!hobby) {
    notFound("Hobby not found.");
  }

  await database.hobby.delete({ where: { id } });
  return true;
}

export async function reorderHobbies(
  database: PrismaClient,
  hobbyIds: string[],
) {
  await reorderCollection(database, "hobby", hobbyIds);
  return getHobbies(database, "ALL");
}
