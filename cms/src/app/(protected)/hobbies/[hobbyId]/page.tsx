import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HobbyForm } from "@/components/hobbies/hobby-form";
import { loadStudioData } from "@/lib/admin-data";

interface HobbyPageProps {
  params: Promise<{ hobbyId: string }>;
}

export async function generateMetadata({
  params,
}: HobbyPageProps): Promise<Metadata> {
  const { hobbyId } = await params;
  const { portfolio } = await loadStudioData();
  const hobby = portfolio.hobbies.find((candidate) => candidate.id === hobbyId);
  return { title: hobby ? `Edit ${hobby.title}` : "Field note" };
}

export default async function HobbyPage({ params }: HobbyPageProps) {
  const { hobbyId } = await params;
  const { portfolio, media } = await loadStudioData();
  const hobby = portfolio.hobbies.find((candidate) => candidate.id === hobbyId);

  if (!hobby) {
    notFound();
  }

  return (
    <HobbyForm hobby={hobby} media={media} nextSortOrder={hobby.sortOrder} />
  );
}
