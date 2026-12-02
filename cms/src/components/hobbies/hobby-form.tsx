"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  createHobby,
  removeHobby,
  saveHobby,
  setHobbyPublished,
} from "@/actions/content";
import { EditorShell } from "@/components/editor/editor-shell";
import { FormSection } from "@/components/editor/form-section";
import { MediaField } from "@/components/fields/media-field";
import { Field, Input, Textarea } from "@/coreui/field";
import {
  PublishStatus,
  type HobbyFieldsFragment,
} from "@/graphql/generated/graphql";
import type { MediaRecord } from "@/lib/graphql-server";
import { toPreviewImage } from "@/lib/preview-mappers";

interface HobbyFormProps {
  hobby: HobbyFieldsFragment | null;
  media: MediaRecord[];
  nextSortOrder: number;
}

interface HobbyValues {
  id: string;
  slug: string;
  title: string;
  description: string;
  imageId: string;
  status: PublishStatus;
  sortOrder: number;
  updatedAt: string;
}

function createValues(
  hobby: HobbyFieldsFragment | null,
  nextSortOrder: number,
): HobbyValues {
  return hobby
    ? {
        id: hobby.id,
        slug: hobby.slug,
        title: hobby.title,
        description: hobby.description,
        imageId: hobby.image.id,
        status: hobby.status,
        sortOrder: hobby.sortOrder,
        updatedAt: hobby.updatedAt,
      }
    : {
        id: "new-hobby",
        slug: "",
        title: "",
        description: "",
        imageId: "",
        status: PublishStatus.Draft,
        sortOrder: nextSortOrder,
        updatedAt: new Date(0).toISOString(),
      };
}

export function HobbyForm({ hobby, media, nextSortOrder }: HobbyFormProps) {
  const router = useRouter();
  const initialValues = useMemo(
    () => createValues(hobby, nextSortOrder),
    [hobby, nextSortOrder],
  );
  const [values, setValues] = useState(initialValues);
  const [baseline, setBaseline] = useState(initialValues);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [savedRevision, setSavedRevision] = useState(0);

  const isDirty = JSON.stringify(values) !== JSON.stringify(baseline);
  const selectedImage = media.find((mediaItem) => mediaItem.id === values.imageId);

  const updateValue = <Key extends keyof HobbyValues>(
    key: Key,
    value: HobbyValues[Key],
  ) => setValues((currentValues) => ({ ...currentValues, [key]: value }));

  const save = async () => {
    setIsSaving(true);
    setErrorMessage(null);

    try {
      const input = {
        slug: values.slug,
        title: values.title,
        description: values.description,
        imageId: values.imageId,
      };
      const saved = hobby
        ? await saveHobby({
            id: hobby.id,
            expectedUpdatedAt: values.updatedAt,
            ...input,
          })
        : await createHobby(input);
      const savedValues = createValues(saved, values.sortOrder);
      setValues(savedValues);
      setBaseline(savedValues);
      setSavedRevision((revision) => revision + 1);

      if (!hobby) {
        router.replace(`/hobbies/${saved.id}`);
      }

      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Hobby could not be saved.",
      );
      throw error;
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <EditorShell
      backHref="/hobbies"
      backLabel="Beyond the screen"
      eyebrow="Beyond the screen / Field note"
      title={values.title || "New field note"}
      description="A personal interest with a short story and one strong image."
      status={values.status}
      content={
        <FormSection title="Field note">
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
              />
            </Field>
            <Field label="Description" className="sm:col-span-2">
              <Textarea
                value={values.description}
                onChange={(event) =>
                  updateValue("description", event.target.value)
                }
                rows={5}
              />
            </Field>
          </div>
        </FormSection>
      }
      settings={
        <FormSection title="Image and publication">
          <div className="space-y-6">
            <MediaField
              label="Field note image"
              media={media}
              value={values.imageId}
              onChange={(mediaAssetId) => updateValue("imageId", mediaAssetId)}
            />
            <p className="text-sm leading-6 text-muted">
              {values.status === "PUBLISHED"
                ? "This field note is live. The public homepage shows the image in its monochrome treatment."
                : "This field note remains private until published."}
            </p>
          </div>
        </FormSection>
      }
      isDirty={isDirty}
      isSaving={isSaving}
      errorMessage={errorMessage}
      lastSavedAt={values.updatedAt}
      onSave={save}
      previewChange={
        selectedImage
          ? {
              kind: "hobby",
              values: {
                id: values.id,
                slug: values.slug,
                title: values.title || "Untitled field note",
                description: values.description,
                image: toPreviewImage(selectedImage),
                status: values.status,
                sortOrder: values.sortOrder,
              },
            }
          : null
      }
      previewTarget={{ kind: "home", sectionKey: "life" }}
      savedRevision={savedRevision}
      onTogglePublished={
        hobby
          ? async () => {
              const saved = await setHobbyPublished(
                hobby.id,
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
        hobby
          ? async () => {
              await removeHobby(hobby.id);
              router.push("/hobbies");
              router.refresh();
            }
          : undefined
      }
    />
  );
}
