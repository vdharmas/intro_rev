import type { Metadata } from "next";
import { ProjectForm } from "@/components/projects/project-form";
import { loadStudioData } from "@/lib/admin-data";

export const metadata: Metadata = {
  title: "New project",
};

export default async function NewProjectPage() {
  const { portfolio, media } = await loadStudioData();
  const nextSortOrder =
    Math.max(-1, ...portfolio.projects.map((project) => project.sortOrder)) + 1;

  return (
    <ProjectForm
      project={null}
      media={media}
      nextSortOrder={nextSortOrder}
    />
  );
}
