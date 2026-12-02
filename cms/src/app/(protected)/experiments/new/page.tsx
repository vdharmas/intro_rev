import type { Metadata } from "next";
import { ExperimentForm } from "@/components/experiments/experiment-form";
import { loadStudioData } from "@/lib/admin-data";

export const metadata: Metadata = { title: "New experiment" };

export default async function NewExperimentPage() {
  const { portfolio, media } = await loadStudioData();
  const nextSortOrder =
    Math.max(-1, ...portfolio.experiments.map((experiment) => experiment.sortOrder)) +
    1;

  return (
    <ExperimentForm
      experiment={null}
      media={media}
      nextSortOrder={nextSortOrder}
    />
  );
}
