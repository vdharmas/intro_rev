import type { Metadata } from "next";
import { TechnologyGroupForm } from "@/components/technology-groups/technology-group-form";
import { loadStudioData } from "@/lib/admin-data";

export const metadata: Metadata = { title: "New technology group" };

export default async function NewTechnologyGroupPage() {
  const { portfolio } = await loadStudioData();
  const nextSortOrder =
    Math.max(-1, ...portfolio.technologyGroups.map((group) => group.sortOrder)) + 1;

  return <TechnologyGroupForm group={null} nextSortOrder={nextSortOrder} />;
}
