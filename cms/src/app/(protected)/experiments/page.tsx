import type { Metadata } from "next";
import { CollectionPage } from "@/components/collection/collection-page";
import { loadStudioData } from "@/lib/admin-data";

export const metadata: Metadata = { title: "Creative Lab" };

export default async function ExperimentsPage() {
  const { portfolio } = await loadStudioData();

  return (
    <CollectionPage
      eyebrow="Creative Lab"
      title="Small studies,"
      accentTitle="sharp thinking."
      description="Manage the interaction studies and visual experiments shown in the Creative Lab carousel."
      createHref="/experiments/new"
      createLabel="New experiment"
      searchPlaceholder="Search experiments…"
      collection="experiments"
      emptyTitle="No experiments yet"
      emptyDescription="Add the first interaction study to start the Creative Lab carousel."
      items={portfolio.experiments.map((experiment) => ({
        id: experiment.id,
        title: experiment.title,
        description: experiment.summary,
        meta: `${experiment.year} · ${experiment.category}`,
        status: experiment.status,
        editHref: `/experiments/${experiment.id}`,
        imageUrl: experiment.image.url,
      }))}
    />
  );
}
