import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExperimentForm } from "@/components/experiments/experiment-form";
import { loadStudioData } from "@/lib/admin-data";

interface ExperimentEditorPageProps {
  params: Promise<{ experimentId: string }>;
}

export async function generateMetadata({
  params,
}: ExperimentEditorPageProps): Promise<Metadata> {
  const { experimentId } = await params;
  const { portfolio } = await loadStudioData();
  const experiment = portfolio.experiments.find(
    (candidate) => candidate.id === experimentId,
  );
  return { title: experiment ? `Edit ${experiment.title}` : "Experiment" };
}

export default async function ExperimentEditorPage({
  params,
}: ExperimentEditorPageProps) {
  const { experimentId } = await params;
  const { portfolio, media } = await loadStudioData();
  const experiment = portfolio.experiments.find(
    (candidate) => candidate.id === experimentId,
  );

  if (!experiment) {
    notFound();
  }

  return (
    <ExperimentForm
      experiment={experiment}
      media={media}
      nextSortOrder={experiment.sortOrder}
    />
  );
}
