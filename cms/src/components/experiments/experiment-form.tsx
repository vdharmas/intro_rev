"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  createExperiment,
  removeExperiment,
  saveExperiment,
  setExperimentPublished,
} from "@/actions/content";
import { EditorShell } from "@/components/editor/editor-shell";
import { FormSection } from "@/components/editor/form-section";
import { MediaField } from "@/components/fields/media-field";
import { StringArrayField } from "@/components/fields/string-array-field";
import { Field, Input, Textarea } from "@/coreui/field";
import {
  PublishStatus,
  type ExperimentFieldsFragment,
} from "@/graphql/generated/graphql";
import type { MediaRecord } from "@/lib/graphql-server";
import { toPreviewImage } from "@/lib/preview-mappers";

interface ExperimentFormProps {
  experiment: ExperimentFieldsFragment | null;
  media: MediaRecord[];
  nextSortOrder: number;
}

interface ExperimentValues {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  technologies: string[];
  imageId: string;
  demoUrl: string;
  sourceUrl: string;
  status: PublishStatus;
  sortOrder: number;
  updatedAt: string;
}

function createValues(
  experiment: ExperimentFieldsFragment | null,
  nextSortOrder: number,
): ExperimentValues {
  return experiment
    ? {
        id: experiment.id,
        slug: experiment.slug,
        title: experiment.title,
        category: experiment.category,
        year: String(experiment.year),
        summary: experiment.summary,
        technologies: experiment.technologies,
        imageId: experiment.image.id,
        demoUrl: experiment.demoUrl ?? "",
        sourceUrl: experiment.sourceUrl ?? "",
        status: experiment.status,
        sortOrder: experiment.sortOrder,
        updatedAt: experiment.updatedAt,
      }
    : {
        id: "new-experiment",
        slug: "",
        title: "",
        category: "",
        year: String(new Date().getFullYear()),
        summary: "",
        technologies: [],
        imageId: "",
        demoUrl: "",
        sourceUrl: "",
        status: PublishStatus.Draft,
        sortOrder: nextSortOrder,
        updatedAt: new Date(0).toISOString(),
      };
}

export function ExperimentForm({
  experiment,
  media,
  nextSortOrder,
}: ExperimentFormProps) {
  const router = useRouter();
  const initialValues = useMemo(
    () => createValues(experiment, nextSortOrder),
    [experiment, nextSortOrder],
  );
  const [values, setValues] = useState(initialValues);
  const [baseline, setBaseline] = useState(initialValues);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [savedRevision, setSavedRevision] = useState(0);

  const isDirty = JSON.stringify(values) !== JSON.stringify(baseline);
  const selectedImage = media.find((mediaItem) => mediaItem.id === values.imageId);

  const updateValue = <Key extends keyof ExperimentValues>(
    key: Key,
    value: ExperimentValues[Key],
  ) => setValues((currentValues) => ({ ...currentValues, [key]: value }));

  const previewChange = selectedImage
    ? {
        kind: "experiment" as const,
        values: {
          id: values.id,
          slug: values.slug,
          title: values.title || "Untitled experiment",
          category: values.category,
          year: values.year,
          summary: values.summary,
          technologies: values.technologies,
          image: toPreviewImage(selectedImage),
          demoUrl: values.demoUrl || undefined,
          sourceUrl: values.sourceUrl || undefined,
          status: values.status,
          sortOrder: values.sortOrder,
        },
      }
    : null;

  const save = async () => {
    setIsSaving(true);
    setErrorMessage(null);

    try {
      const input = {
        slug: values.slug,
        title: values.title,
        category: values.category,
        year: Number(values.year),
        summary: values.summary,
        technologies: values.technologies,
        imageId: values.imageId,
        demoUrl: values.demoUrl || null,
        sourceUrl: values.sourceUrl || null,
      };
      const saved = experiment
        ? await saveExperiment({
            id: experiment.id,
            expectedUpdatedAt: values.updatedAt,
            ...input,
          })
        : await createExperiment(input);
      const savedValues = createValues(saved, values.sortOrder);
      setValues(savedValues);
      setBaseline(savedValues);
      setSavedRevision((revision) => revision + 1);

      if (!experiment) {
        router.replace(`/experiments/${saved.id}`);
      }

      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Experiment could not be saved.",
      );
      throw error;
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <EditorShell
      backHref="/experiments"
      backLabel="Creative Lab"
      eyebrow="Creative Lab / Experiment"
      title={values.title || "New experiment"}
      description="A compact interaction study with artwork, process notes, and optional links."
      status={values.status}
      content={
        <div className="grid gap-5 xl:grid-cols-[1fr_0.4fr]">
          <FormSection title="Experiment">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Title" className="sm:col-span-2">
                <Input
                  value={values.title}
                  onChange={(event) => updateValue("title", event.target.value)}
                />
              </Field>
              <Field label="Slug">
                <Input
                  value={values.slug}
                  onChange={(event) => updateValue("slug", event.target.value)}
                  placeholder="exp-007"
                />
              </Field>
              <Field label="Year">
                <Input
                  type="number"
                  value={values.year}
                  onChange={(event) => updateValue("year", event.target.value)}
                />
              </Field>
              <Field label="Category">
                <Input
                  value={values.category}
                  onChange={(event) =>
                    updateValue("category", event.target.value)
                  }
                />
              </Field>
              <Field label="Summary" className="sm:col-span-2">
                <Textarea
                  value={values.summary}
                  onChange={(event) =>
                    updateValue("summary", event.target.value)
                  }
                  rows={4}
                />
              </Field>
            </div>
          </FormSection>

          <FormSection title="Technologies">
            <StringArrayField
              label="Tools"
              values={values.technologies}
              onChange={(nextValues) =>
                updateValue("technologies", nextValues)
              }
            />
          </FormSection>
        </div>
      }
      settings={
        <div className="grid gap-5 xl:grid-cols-2">
          <FormSection title="Artwork">
            <MediaField
              label="Experiment image"
              media={media}
              value={values.imageId}
              onChange={(mediaAssetId) => updateValue("imageId", mediaAssetId)}
            />
          </FormSection>
          <FormSection
            title="Links and publication"
            description="External links open in a new tab. Publish once all content is ready."
          >
            <div className="space-y-5">
              <Field label="Demo URL">
                <Input
                  type="url"
                  value={values.demoUrl}
                  onChange={(event) =>
                    updateValue("demoUrl", event.target.value)
                  }
                />
              </Field>
              <Field label="Source URL">
                <Input
                  type="url"
                  value={values.sourceUrl}
                  onChange={(event) =>
                    updateValue("sourceUrl", event.target.value)
                  }
                />
              </Field>
            </div>
          </FormSection>
        </div>
      }
      isDirty={isDirty}
      isSaving={isSaving}
      errorMessage={errorMessage}
      lastSavedAt={values.updatedAt}
      onSave={save}
      previewChange={previewChange}
      previewTarget={{ kind: "home", sectionKey: "lab" }}
      savedRevision={savedRevision}
      onTogglePublished={
        experiment
          ? async () => {
              const saved = await setExperimentPublished(
                experiment.id,
                values.status !== "PUBLISHED",
              );
              const savedValues = createValues(saved, values.sortOrder);
              setValues(savedValues);
              setBaseline(savedValues);
              setSavedRevision((revision) => revision + 1);
              router.refresh();
            }
          : undefined
      }
      onDelete={
        experiment
          ? async () => {
              await removeExperiment(experiment.id);
              router.push("/experiments");
              router.refresh();
            }
          : undefined
      }
    />
  );
}
