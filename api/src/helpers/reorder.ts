import type { PrismaClient } from "@prisma/client";
import { badUserInput } from "./errors.js";

type ReorderableCollection =
  | "project"
  | "creativeExperiment"
  | "technologyGroup"
  | "hobby";

async function currentCollectionIds(
  database: PrismaClient,
  collection: ReorderableCollection,
): Promise<Array<{ id: string }>> {
  switch (collection) {
    case "project":
      return database.project.findMany({ select: { id: true } });
    case "creativeExperiment":
      return database.creativeExperiment.findMany({ select: { id: true } });
    case "technologyGroup":
      return database.technologyGroup.findMany({ select: { id: true } });
    case "hobby":
      return database.hobby.findMany({ select: { id: true } });
  }
}

async function updateCollectionPosition(
  transaction: Parameters<Parameters<PrismaClient["$transaction"]>[0]>[0],
  collection: ReorderableCollection,
  id: string,
  sortOrder: number,
): Promise<void> {
  switch (collection) {
    case "project":
      await transaction.project.update({ where: { id }, data: { sortOrder } });
      return;
    case "creativeExperiment":
      await transaction.creativeExperiment.update({
        where: { id },
        data: { sortOrder },
      });
      return;
    case "technologyGroup":
      await transaction.technologyGroup.update({
        where: { id },
        data: { sortOrder },
      });
      return;
    case "hobby":
      await transaction.hobby.update({ where: { id }, data: { sortOrder } });
  }
}

export async function reorderCollection(
  database: PrismaClient,
  collection: ReorderableCollection,
  orderedIds: string[],
): Promise<void> {
  if (orderedIds.length === 0) {
    badUserInput("Provide at least one item to reorder.");
  }

  if (new Set(orderedIds).size !== orderedIds.length) {
    badUserInput("The reorder request contains duplicate IDs.");
  }

  const currentItems = await currentCollectionIds(database, collection);
  const currentIds = new Set(currentItems.map((item) => item.id));

  if (
    currentIds.size !== orderedIds.length ||
    orderedIds.some((id) => !currentIds.has(id))
  ) {
    badUserInput("The reorder request does not include every item.");
  }

  await database.$transaction(async (transaction) => {
    for (const [position, id] of orderedIds.entries()) {
      await updateCollectionPosition(transaction, collection, id, position);
    }
  });
}
