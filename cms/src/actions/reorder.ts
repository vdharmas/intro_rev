"use server";

import { revalidatePath } from "next/cache";
import { createAdminSdk } from "@/lib/graphql-server";

export type ReorderableCollection =
  | "projects"
  | "experiments"
  | "technology-groups"
  | "hobbies";

export async function moveCollectionItem(
  collection: ReorderableCollection,
  itemId: string,
  direction: "up" | "down",
): Promise<void> {
  const sdk = await createAdminSdk();
  const { adminPortfolio } = await sdk.AdminPortfolio();
  const collectionItems = {
    projects: adminPortfolio.projects,
    experiments: adminPortfolio.experiments,
    "technology-groups": adminPortfolio.technologyGroups,
    hobbies: adminPortfolio.hobbies,
  }[collection];

  const currentIndex = collectionItems.findIndex((item) => item.id === itemId);
  const nextIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;

  if (
    currentIndex < 0 ||
    nextIndex < 0 ||
    nextIndex >= collectionItems.length
  ) {
    return;
  }

  const orderedIds = collectionItems.map((item) => item.id);
  const [movedId] = orderedIds.splice(currentIndex, 1);

  if (!movedId) {
    return;
  }

  orderedIds.splice(nextIndex, 0, movedId);

  if (collection === "projects") {
    await sdk.ReorderProjects({ projectIds: orderedIds });
  } else if (collection === "experiments") {
    await sdk.ReorderExperiments({ experimentIds: orderedIds });
  } else if (collection === "technology-groups") {
    await sdk.ReorderTechnologyGroups({ groupIds: orderedIds });
  } else {
    await sdk.ReorderHobbies({ hobbyIds: orderedIds });
  }

  revalidatePath("/", "layout");
}
