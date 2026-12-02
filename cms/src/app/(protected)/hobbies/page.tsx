import type { Metadata } from "next";
import { CollectionPage } from "@/components/collection/collection-page";
import { loadStudioData } from "@/lib/admin-data";

export const metadata: Metadata = { title: "Beyond the screen" };

export default async function HobbiesPage() {
  const { portfolio } = await loadStudioData();

  return (
    <CollectionPage
      eyebrow="Beyond the screen"
      title="A life outside"
      accentTitle="the viewport."
      description="Edit the personal field notes that give the portfolio perspective and rhythm."
      createHref="/hobbies/new"
      createLabel="New field note"
      searchPlaceholder="Search field notes…"
      collection="hobbies"
      emptyTitle="No field notes yet"
      emptyDescription="Add an interest with a short story and one strong image."
      items={portfolio.hobbies.map((hobby) => ({
        id: hobby.id,
        title: hobby.title,
        description: hobby.description,
        meta: "Field note",
        status: hobby.status,
        editHref: `/hobbies/${hobby.id}`,
        imageUrl: hobby.image.url,
      }))}
    />
  );
}
