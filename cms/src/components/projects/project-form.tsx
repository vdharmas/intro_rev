"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { PreviewChange } from "@portfolio/preview-contract";
import {
  removeProject,
  createProject,
  saveProject,
  setProjectPublished,
} from "@/actions/content";
import { EditorShell } from "@/components/editor/editor-shell";
import { FormSection } from "@/components/editor/form-section";
import { GalleryField, MediaField } from "@/components/fields/media-field";
import { StringArrayField } from "@/components/fields/string-array-field";
import { Checkbox } from "@/coreui/checkbox";
import { Field, Input, Textarea } from "@/coreui/field";
import {
  PublishStatus,
  type ProjectFieldsFragment,
} from "@/graphql/generated/graphql";
import type { MediaRecord } from "@/lib/graphql-server";
import { toPreviewImage } from "@/lib/preview-mappers";

interface ProjectFormProps {
  project: ProjectFieldsFragment | null;
  media: MediaRecord[];
  nextSortOrder: number;
}

interface ProjectFormValues {
  id: string;
  slug: string;
  title: string;
  year: string;
  category: string;
  summary: string;
  role: string;
  services: string[];
  technologies: string[];
  challenge: string;
  approach: string;
  outcome: string;
  liveUrl: string;
  sourceUrl: string;
  seoTitle: string;
  seoDescription: string;
  isFeatured: boolean;
  status: PublishStatus;
  sortOrder: number;
  updatedAt: string;
  coverImageId: string;
  gallery: Array<{ mediaAssetId: string; altText: string | null }>;
}

function createFormValues(
  project: ProjectFieldsFragment | null,
  nextSortOrder: number,
): ProjectFormValues {
  if (project) {
    return {
      id: project.id,
      slug: project.slug,
      title: project.title,
      year: String(project.year),
      category: project.category,
      summary: project.summary,
      role: project.role,
      services: project.services,
      technologies: project.technologies,
      challenge: project.challenge,
      approach: project.approach,
      outcome: project.outcome,
      liveUrl: project.liveUrl ?? "",
      sourceUrl: project.sourceUrl ?? "",
      seoTitle: project.seoTitle ?? "",
      seoDescription: project.seoDescription ?? "",
      isFeatured: project.isFeatured,
      status: project.status,
      sortOrder: project.sortOrder,
      updatedAt: project.updatedAt,
      coverImageId: project.coverImage.id,
      gallery: project.gallery.map((galleryImage) => ({
        mediaAssetId: galleryImage.media.id,
        altText: galleryImage.altText ?? null,
      })),
    };
  }

  return {
    id: "new-project",
    slug: "",
    title: "",
    year: String(new Date().getFullYear()),
    category: "",
    summary: "",
    role: "",
    services: [],
    technologies: [],
    challenge: "",
    approach: "",
    outcome: "",
    liveUrl: "",
    sourceUrl: "",
    seoTitle: "",
    seoDescription: "",
    isFeatured: false,
    status: PublishStatus.Draft,
    sortOrder: nextSortOrder,
    updatedAt: new Date(0).toISOString(),
    coverImageId: "",
    gallery: [],
  };
}

export function ProjectForm({
  project,
  media,
  nextSortOrder,
}: ProjectFormProps) {
  const router = useRouter();
  const initialValues = useMemo(
    () => createFormValues(project, nextSortOrder),
    [nextSortOrder, project],
  );
  const [values, setValues] = useState<ProjectFormValues>(initialValues);
  const [baseline, setBaseline] = useState(initialValues);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [savedRevision, setSavedRevision] = useState(0);

  const isDirty = JSON.stringify(values) !== JSON.stringify(baseline);

  const updateValue = <Key extends keyof ProjectFormValues>(
    key: Key,
    value: ProjectFormValues[Key],
  ) => {
    setValues((currentValues) => ({ ...currentValues, [key]: value }));
  };

  const coverImage = media.find(
    (mediaItem) => mediaItem.id === values.coverImageId,
  );

  const previewChange = useMemo<PreviewChange | null>(() => {
    if (!coverImage) {
      return null;
    }

    const fallbackGalleryImage = coverImage;

    return {
      kind: "project",
      values: {
        id: values.id,
        slug: values.slug,
        title: values.title || "Untitled project",
        year: values.year,
        category: values.category,
        summary: values.summary,
        role: values.role,
        services: values.services,
        technologies: values.technologies,
        coverImage: {
          id: coverImage.id,
          url: coverImage.publicUrl,
          alt: coverImage.altText,
          width: coverImage.width,
          height: coverImage.height,
        },
        gallery: values.gallery.flatMap((galleryImage) => {
          const selectedMedia =
            media.find(
              (mediaItem) => mediaItem.id === galleryImage.mediaAssetId,
            ) ?? fallbackGalleryImage;

          return [
            {
              ...toPreviewImage(selectedMedia),
              alt: galleryImage.altText ?? selectedMedia.altText,
              galleryId: galleryImage.mediaAssetId,
            },
          ];
        }),
        challenge: values.challenge,
        approach: values.approach,
        outcome: values.outcome,
        liveUrl: values.liveUrl || undefined,
        sourceUrl: values.sourceUrl || undefined,
        seoTitle: values.seoTitle || undefined,
        seoDescription: values.seoDescription || undefined,
        isFeatured: values.isFeatured,
        status: values.status,
        sortOrder: values.sortOrder,
      },
    };
  }, [coverImage, media, values]);

  const handleSave = async () => {
    setIsSaving(true);
    setErrorMessage(null);

    try {
      const input = {
        slug: values.slug,
        title: values.title,
        year: Number(values.year),
        category: values.category,
        summary: values.summary,
        role: values.role,
        services: values.services,
        technologies: values.technologies,
        coverImageId: values.coverImageId,
        gallery: values.gallery.map((galleryImage) => ({
          mediaAssetId: galleryImage.mediaAssetId,
          altText: galleryImage.altText ?? null,
        })),
        challenge: values.challenge,
        approach: values.approach,
        outcome: values.outcome,
        liveUrl: values.liveUrl || null,
        sourceUrl: values.sourceUrl || null,
        seoTitle: values.seoTitle || null,
        seoDescription: values.seoDescription || null,
        isFeatured: values.isFeatured,
      };

      if (project) {
        const savedProject = await saveProject({
          id: project.id,
          expectedUpdatedAt: values.updatedAt,
          ...input,
        });
        const savedValues = createFormValues(savedProject, values.sortOrder);
        setValues(savedValues);
        setBaseline(savedValues);
      } else {
        const savedProject = await createProject(input);
        const savedValues = createFormValues(savedProject, values.sortOrder);
        setValues(savedValues);
        setBaseline(savedValues);
        router.replace(`/projects/${savedProject.id}`);
      }

      setSavedRevision((revision) => revision + 1);
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Project could not be saved.",
      );
      throw error;
    } finally {
      setIsSaving(false);
    }
  };

  const handleTogglePublished = async () => {
    if (!project) {
      return;
    }

    const savedProject = await setProjectPublished(
      project.id,
      values.status !== "PUBLISHED",
    );
    const savedValues = createFormValues(savedProject, values.sortOrder);
    setValues(savedValues);
    setBaseline(savedValues);
    setSavedRevision((revision) => revision + 1);
    router.refresh();
  };

  const handleDelete = async () => {
    if (!project) {
      return;
    }

    await removeProject(project.id);
    router.push("/projects");
    router.refresh();
  };

  return (
    <EditorShell
      backHref="/projects"
      backLabel="All projects"
      eyebrow="Selected work / Case study"
      title={values.title || "New project"}
      description="Shape the narrative, imagery, and publishing state of this case study."
      status={values.status}
      content={
        <div className="grid gap-5 xl:grid-cols-[1fr_0.38fr]">
          <div className="space-y-5">
            <FormSection
              title="Core story"
              description="The information that anchors the case study and its listing card."
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Title" className="sm:col-span-2">
                  <Input
                    value={values.title}
                    onChange={(event) =>
                      updateValue("title", event.target.value)
                    }
                    placeholder="Forma Architects"
                  />
                </Field>
                <Field
                  label="Slug"
                  description="Immutable after first publication."
                >
                  <Input
                    value={values.slug}
                    onChange={(event) =>
                      updateValue("slug", event.target.value)
                    }
                    placeholder="forma-architects"
                  />
                </Field>
                <Field label="Year">
                  <Input
                    type="number"
                    min={2000}
                    max={2100}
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
                    placeholder="Digital flagship"
                  />
                </Field>
                <Field label="Role">
                  <Input
                    value={values.role}
                    onChange={(event) => updateValue("role", event.target.value)}
                    placeholder="Design & Development"
                  />
                </Field>
                <Field label="Summary" className="sm:col-span-2">
                  <Textarea
                    value={values.summary}
                    onChange={(event) =>
                      updateValue("summary", event.target.value)
                    }
                    rows={3}
                  />
                </Field>
              </div>
            </FormSection>

            <FormSection
              title="Case study narrative"
              description="The three-part story shown on the public project page."
            >
              <div className="space-y-5">
                <Field label="Challenge">
                  <Textarea
                    value={values.challenge}
                    onChange={(event) =>
                      updateValue("challenge", event.target.value)
                    }
                    rows={5}
                  />
                </Field>
                <Field label="Approach">
                  <Textarea
                    value={values.approach}
                    onChange={(event) =>
                      updateValue("approach", event.target.value)
                    }
                    rows={5}
                  />
                </Field>
                <Field label="Outcome">
                  <Textarea
                    value={values.outcome}
                    onChange={(event) =>
                      updateValue("outcome", event.target.value)
                    }
                    rows={5}
                  />
                </Field>
              </div>
            </FormSection>
          </div>

          <div className="space-y-5">
            <FormSection
              title="Taxonomy"
              description="One entry per line. Keep the first four technologies concise for cards."
            >
              <div className="space-y-5">
                <StringArrayField
                  label="Services"
                  values={values.services}
                  onChange={(nextValues) => updateValue("services", nextValues)}
                />
                <StringArrayField
                  label="Technologies"
                  values={values.technologies}
                  onChange={(nextValues) =>
                    updateValue("technologies", nextValues)
                  }
                />
                <Checkbox
                  label="Feature this project"
                  description="Featured projects appear on the homepage selected-work list."
                  checked={values.isFeatured}
                  onChange={(event) =>
                    updateValue("isFeatured", event.target.checked)
                  }
                />
              </div>
            </FormSection>
          </div>
        </div>
      }
      settings={
        <div className="grid gap-5 xl:grid-cols-[1fr_0.55fr]">
          <div className="space-y-5">
            <FormSection
              title="Cover and gallery"
              description="Images are served from object storage and optimized by the public app."
            >
              <div className="space-y-7">
                <MediaField
                  label="Cover image"
                  media={media}
                  value={values.coverImageId}
                  onChange={(mediaAssetId) =>
                    updateValue("coverImageId", mediaAssetId)
                  }
                />
                <GalleryField
                  label="Gallery"
                  media={media}
                  values={values.gallery}
                  onChange={(gallery) =>
                    updateValue(
                      "gallery",
                      gallery.map((galleryImage) => ({
                        mediaAssetId: galleryImage.mediaAssetId,
                        altText: galleryImage.altText ?? null,
                      })),
                    )
                  }
                />
              </div>
            </FormSection>
            <FormSection
              title="Links and search"
              description="Optional destinations and project-specific metadata."
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Live site URL">
                  <Input
                    type="url"
                    value={values.liveUrl}
                    onChange={(event) =>
                      updateValue("liveUrl", event.target.value)
                    }
                    placeholder="https://…"
                  />
                </Field>
                <Field label="Source URL">
                  <Input
                    type="url"
                    value={values.sourceUrl}
                    onChange={(event) =>
                      updateValue("sourceUrl", event.target.value)
                    }
                    placeholder="https://…"
                  />
                </Field>
                <Field
                  label="SEO title"
                  description="Defaults to the project title."
                  className="sm:col-span-2"
                >
                  <Input
                    value={values.seoTitle}
                    onChange={(event) =>
                      updateValue("seoTitle", event.target.value)
                    }
                  />
                </Field>
                <Field label="SEO description" className="sm:col-span-2">
                  <Textarea
                    value={values.seoDescription}
                    onChange={(event) =>
                      updateValue("seoDescription", event.target.value)
                    }
                    rows={3}
                  />
                </Field>
              </div>
            </FormSection>
          </div>

          <FormSection
            title="Publication"
            description="Drafts remain private. Publishing makes this project available to the public site and sitemap."
          >
            <div className="rounded-2xl border border-line bg-base-200/60 p-4">
              <p className="text-xs font-bold">
                {values.status === "PUBLISHED"
                  ? "This project is public"
                  : "This project is a private draft"}
              </p>
              <p className="mt-1.5 text-[0.72rem] leading-5 text-muted">
                {values.status === "PUBLISHED"
                  ? "Edits saved while published go live after cache revalidation."
                  : "Publish from the header after saving the required content."}
              </p>
            </div>
            {values.gallery.length > 0 ? (
              <div className="mt-5 space-y-2">
                <p className="studio-eyebrow">Gallery order</p>
                {values.gallery.map((galleryImage, galleryIndex) => {
                  const selectedMedia = media.find(
                    (mediaItem) =>
                      mediaItem.id === galleryImage.mediaAssetId,
                  );
                  return (
                    <p
                      key={`${galleryImage.mediaAssetId}-${galleryIndex}`}
                      className="truncate text-[0.7rem] text-muted"
                    >
                      {String(galleryIndex + 1).padStart(2, "0")} ·{" "}
                      {selectedMedia?.altText ?? "Image"}
                    </p>
                  );
                })}
              </div>
            ) : null}
          </FormSection>
        </div>
      }
      isDirty={isDirty}
      isSaving={isSaving}
      errorMessage={errorMessage}
      lastSavedAt={values.updatedAt}
      onSave={handleSave}
      previewChange={previewChange}
      previewTarget={{ kind: "project", slug: values.slug || "project" }}
      savedRevision={savedRevision}
      projectId={project?.id}
      savedSlug={project?.slug}
      onTogglePublished={project ? handleTogglePublished : undefined}
      onDelete={project ? handleDelete : undefined}
    />
  );
}
