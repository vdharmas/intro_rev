import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TechnologyGroupForm } from "@/components/technology-groups/technology-group-form";
import { loadStudioData } from "@/lib/admin-data";

interface TechnologyGroupPageProps {
  params: Promise<{ groupId: string }>;
}

export async function generateMetadata({
  params,
}: TechnologyGroupPageProps): Promise<Metadata> {
  const { groupId } = await params;
  const { portfolio } = await loadStudioData();
  const group = portfolio.technologyGroups.find(
    (candidate) => candidate.id === groupId,
  );
  return { title: group ? `Edit ${group.title}` : "Technology group" };
}

export default async function TechnologyGroupPage({
  params,
}: TechnologyGroupPageProps) {
  const { groupId } = await params;
  const { portfolio } = await loadStudioData();
  const group = portfolio.technologyGroups.find(
    (candidate) => candidate.id === groupId,
  );

  if (!group) {
    notFound();
  }

  return (
    <TechnologyGroupForm group={group} nextSortOrder={group.sortOrder} />
  );
}
