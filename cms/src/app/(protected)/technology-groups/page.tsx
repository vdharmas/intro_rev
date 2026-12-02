import type { Metadata } from "next";
import { CollectionPage } from "@/components/collection/collection-page";
import { loadStudioData } from "@/lib/admin-data";

export const metadata: Metadata = { title: "Expertise" };

export default async function TechnologyGroupsPage() {
  const { portfolio } = await loadStudioData();

  return (
    <CollectionPage
      eyebrow="Expertise"
      title="Tools chosen for"
      accentTitle="fit, not fashion."
      description="Arrange the technology groups that explain how the studio approaches interface, motion, data, and workflow."
      createHref="/technology-groups/new"
      createLabel="New group"
      searchPlaceholder="Search technology groups…"
      collection="technology-groups"
      emptyTitle="No technology groups yet"
      emptyDescription="Create a group to populate the public Expertise section."
      items={portfolio.technologyGroups.map((group) => ({
        id: group.id,
        title: group.title,
        description: group.description,
        meta: `${group.technologies.length} technologies`,
        status: group.status,
        editHref: `/technology-groups/${group.id}`,
      }))}
    />
  );
}
