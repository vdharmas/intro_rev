"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  createTechnologyGroup,
  removeTechnologyGroup,
  saveTechnologyGroup,
  setTechnologyGroupPublished,
} from "@/actions/content";
import { EditorShell } from "@/components/editor/editor-shell";
import { FormSection } from "@/components/editor/form-section";
import { StringArrayField } from "@/components/fields/string-array-field";
import { Field, Input, Textarea } from "@/coreui/field";
import {
  PublishStatus,
  type TechnologyGroupFieldsFragment,
} from "@/graphql/generated/graphql";

interface TechnologyGroupFormProps {
  group: TechnologyGroupFieldsFragment | null;
  nextSortOrder: number;
}

interface TechnologyGroupValues {
  id: string;
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  status: PublishStatus;
  sortOrder: number;
  updatedAt: string;
}

function createValues(
  group: TechnologyGroupFieldsFragment | null,
  nextSortOrder: number,
): TechnologyGroupValues {
  return group
    ? {
        id: group.id,
        slug: group.slug,
        title: group.title,
        description: group.description,
        technologies: group.technologies,
        status: group.status,
        sortOrder: group.sortOrder,
        updatedAt: group.updatedAt,
      }
    : {
        id: "new-technology-group",
        slug: "",
        title: "",
        description: "",
        technologies: [],
        status: PublishStatus.Draft,
        sortOrder: nextSortOrder,
        updatedAt: new Date(0).toISOString(),
      };
}

export function TechnologyGroupForm({
  group,
  nextSortOrder,
}: TechnologyGroupFormProps) {
  const router = useRouter();
  const initialValues = useMemo(
    () => createValues(group, nextSortOrder),
    [group, nextSortOrder],
  );
  const [values, setValues] = useState(initialValues);
  const [baseline, setBaseline] = useState(initialValues);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [savedRevision, setSavedRevision] = useState(0);

  const isDirty = JSON.stringify(values) !== JSON.stringify(baseline);
  const updateValue = <Key extends keyof TechnologyGroupValues>(
    key: Key,
    value: TechnologyGroupValues[Key],
  ) => setValues((currentValues) => ({ ...currentValues, [key]: value }));

  const save = async () => {
    setIsSaving(true);
    setErrorMessage(null);

    try {
      const input = {
        slug: values.slug,
        title: values.title,
        description: values.description,
        technologies: values.technologies,
      };
      const saved = group
        ? await saveTechnologyGroup({
            id: group.id,
            expectedUpdatedAt: values.updatedAt,
            ...input,
          })
        : await createTechnologyGroup(input);
      const savedValues = createValues(saved, values.sortOrder);
      setValues(savedValues);
      setBaseline(savedValues);
      setSavedRevision((revision) => revision + 1);

      if (!group) {
        router.replace(`/technology-groups/${saved.id}`);
      }

      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Technology group could not be saved.",
      );
      throw error;
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <EditorShell
      backHref="/technology-groups"
      backLabel="Expertise"
      eyebrow="Expertise / Technology group"
      title={values.title || "New technology group"}
      description="Describe how a set of tools supports the work without turning expertise into a percentage."
      status={values.status}
      content={
        <div className="grid gap-5 xl:grid-cols-[1fr_0.45fr]">
          <FormSection title="Group">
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
        <FormSection
          title="Publication"
          description="Technology groups appear in the dark Expertise section on the homepage."
        >
          <p className="text-sm leading-6 text-muted">
            {values.status === "PUBLISHED"
              ? "This group is live. Saved changes revalidate the public homepage."
              : "This group is a private draft until published."}
          </p>
        </FormSection>
      }
      isDirty={isDirty}
      isSaving={isSaving}
      errorMessage={errorMessage}
      lastSavedAt={values.updatedAt}
      onSave={save}
      previewChange={{
        kind: "technology-group",
        values: {
          id: values.id,
          slug: values.slug,
          title: values.title || "Untitled group",
          description: values.description,
          technologies: values.technologies,
          status: values.status,
          sortOrder: values.sortOrder,
        },
      }}
      previewTarget={{ kind: "home", sectionKey: "expertise" }}
      savedRevision={savedRevision}
      onTogglePublished={
        group
          ? async () => {
              const saved = await setTechnologyGroupPublished(
                group.id,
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
        group
          ? async () => {
              await removeTechnologyGroup(group.id);
              router.push("/technology-groups");
              router.refresh();
            }
          : undefined
      }
    />
  );
}
