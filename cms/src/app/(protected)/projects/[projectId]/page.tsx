import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/projects/project-form";
import { loadStudioData } from "@/lib/admin-data";

interface ProjectEditorPageProps {
  params: Promise<{ projectId: string }>;
}

export async function generateMetadata({
  params,
}: ProjectEditorPageProps): Promise<Metadata> {
  const { projectId } = await params;
  const { portfolio } = await loadStudioData();
  const project = portfolio.projects.find(
    (candidate) => candidate.id === projectId,
  );

  return { title: project ? `Edit ${project.title}` : "Project" };
}

export default async function ProjectEditorPage({
  params,
}: ProjectEditorPageProps) {
  const { projectId } = await params;
  const { portfolio, media } = await loadStudioData();
  const project = portfolio.projects.find(
    (candidate) => candidate.id === projectId,
  );

  if (!project) {
    notFound();
  }

  return (
    <ProjectForm
      project={project}
      media={media}
      nextSortOrder={project.sortOrder}
    />
  );
}
