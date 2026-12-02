import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionForm } from "@/components/sections/section-form";
import { loadStudioData } from "@/lib/admin-data";

interface SectionPageProps {
  params: Promise<{ sectionKey: string }>;
}

const pathToKey: Record<string, string> = {
  top: "TOP",
  about: "ABOUT",
  work: "WORK",
  expertise: "EXPERTISE",
  lab: "LAB",
  life: "LIFE",
  contact: "CONTACT",
};

export async function generateMetadata({
  params,
}: SectionPageProps): Promise<Metadata> {
  const { sectionKey } = await params;
  const { portfolio } = await loadStudioData();
  const section = portfolio.sections.find(
    (candidate) => candidate.key === pathToKey[sectionKey],
  );
  return {
    title: section ? `Edit ${section.navigationLabel}` : "Section",
  };
}

export default async function SectionPage({ params }: SectionPageProps) {
  const { sectionKey } = await params;
  const { portfolio } = await loadStudioData();
  const section = portfolio.sections.find(
    (candidate) => candidate.key === pathToKey[sectionKey],
  );

  if (!section) {
    notFound();
  }

  return <SectionForm section={section} />;
}
