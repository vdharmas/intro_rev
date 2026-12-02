import type { Metadata } from "next";
import { HobbyForm } from "@/components/hobbies/hobby-form";
import { loadStudioData } from "@/lib/admin-data";

export const metadata: Metadata = { title: "New field note" };

export default async function NewHobbyPage() {
  const { portfolio, media } = await loadStudioData();
  const nextSortOrder =
    Math.max(-1, ...portfolio.hobbies.map((hobby) => hobby.sortOrder)) + 1;

  return <HobbyForm hobby={null} media={media} nextSortOrder={nextSortOrder} />;
}
