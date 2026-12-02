import type { Metadata } from "next";
import { CollectionPage } from "@/components/collection/collection-page";
import { loadStudioData } from "@/lib/admin-data";

export const metadata: Metadata = {
  title: "Projects",
};

export default async function ProjectsPage() {
  const { portfolio } = await loadStudioData();

  return (
    <CollectionPage
      eyebrow="Selected work"
      title="Case studies with"
      accentTitle="room to breathe."
      description="Build, reorder, publish, and retire the project narratives shown across the portfolio."
      createHref="/projects/new"
      createLabel="New project"
      searchPlaceholder="Search projects…"
      collection="projects"
      emptyTitle="No projects yet"
      emptyDescription="Create the first case study to begin shaping the public work collection."
      items={portfolio.projects.map((project) => ({
        id: project.id,
        title: project.title,
        description: project.summary,
        meta: `${project.year} · ${project.category} · ${project.role}`,
        status: project.status,
        editHref: `/projects/${project.id}`,
        imageUrl: project.coverImage.url,
      }))}
    />
  );
}
