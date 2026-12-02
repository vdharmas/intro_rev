"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { saveSection } from "@/actions/content";
import { EditorShell } from "@/components/editor/editor-shell";
import { FormSection } from "@/components/editor/form-section";
import { Checkbox } from "@/coreui/checkbox";
import { Field, Input, Textarea } from "@/coreui/field";
import type {
  SectionFieldsFragment,
  SectionKey,
} from "@/graphql/generated/graphql";
import { toSectionPreview } from "@/lib/preview-mappers";

interface SectionFormProps {
  section: SectionFieldsFragment;
}

const sectionLabels: Record<SectionKey, string> = {
  TOP: "Home hero",
  ABOUT: "Profile",
  WORK: "Selected work",
  EXPERTISE: "Expertise",
  LAB: "Creative Lab",
  LIFE: "Beyond the screen",
  CONTACT: "Contact",
};

const sectionPreviewKeys: Record<
  SectionKey,
  "top" | "about" | "work" | "expertise" | "lab" | "life" | "contact"
> = {
  TOP: "top",
  ABOUT: "about",
  WORK: "work",
  EXPERTISE: "expertise",
  LAB: "lab",
  LIFE: "life",
  CONTACT: "contact",
};

export function SectionForm({ section }: SectionFormProps) {
  const router = useRouter();
  const [values, setValues] = useState(section);
  const [baseline, setBaseline] = useState(section);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [savedRevision, setSavedRevision] = useState(0);

  const isDirty = JSON.stringify(values) !== JSON.stringify(baseline);
  const updateValue = <Key extends keyof SectionFieldsFragment>(
    key: Key,
    value: SectionFieldsFragment[Key],
  ) => setValues((currentValues) => ({ ...currentValues, [key]: value }));

  const previewChange = useMemo(
    () => ({
      kind: "section" as const,
      key: sectionPreviewKeys[values.key],
      values: toSectionPreview(values),
    }),
    [values],
  );

  const save = async () => {
    setIsSaving(true);
    setErrorMessage(null);

    try {
      const saved = await saveSection(values.key, {
        chapter: values.chapter,
        navigationLabel: values.navigationLabel,
        navigationDescription: values.navigationDescription,
        sectionNavigationLabel: values.sectionNavigationLabel,
        sectionNavigationDescription: values.sectionNavigationDescription,
        showInPrimaryNav: values.showInPrimaryNav,
        primaryNavPosition: values.primaryNavPosition ?? null,
        eyebrow: values.eyebrow,
        title: values.title,
        accentTitle: values.accentTitle,
        description: values.description,
        supportingTitle: values.supportingTitle,
        supportingText: values.supportingText,
        secondaryTitle: values.secondaryTitle,
        secondaryText: values.secondaryText,
        primaryActionLabel: values.primaryActionLabel,
        primaryActionHref: values.primaryActionHref,
        secondaryActionLabel: values.secondaryActionLabel,
        secondaryActionHref: values.secondaryActionHref,
        artworkLabel: values.artworkLabel,
        artworkText: values.artworkText,
        footerText: values.footerText,
      });
      setValues(saved);
      setBaseline(saved);
      setSavedRevision((revision) => revision + 1);
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Section could not be saved.",
      );
      throw error;
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <EditorShell
      backHref="/sections"
      backLabel="Pages and sections"
      eyebrow={`Page copy / Chapter ${values.chapter}`}
      title={sectionLabels[values.key]}
      description="Edit the public section heading, supporting copy, actions, and navigation metadata."
      content={
        <div className="space-y-5">
          <FormSection title="Section heading">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Eyebrow">
                <Input
                  value={values.eyebrow}
                  onChange={(event) =>
                    updateValue("eyebrow", event.target.value)
                  }
                />
              </Field>
              <Field label="Chapter">
                <Input
                  value={values.chapter}
                  onChange={(event) =>
                    updateValue("chapter", event.target.value)
                  }
                />
              </Field>
              <Field label="Title">
                <Input
                  value={values.title}
                  onChange={(event) => updateValue("title", event.target.value)}
                />
              </Field>
              <Field label="Accent title">
                <Input
                  value={values.accentTitle}
                  onChange={(event) =>
                    updateValue("accentTitle", event.target.value)
                  }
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

          <FormSection
            title="Supporting copy"
            description="Optional secondary blocks used by this section. Leave unused fields empty."
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Supporting title">
                <Input
                  value={values.supportingTitle}
                  onChange={(event) =>
                    updateValue("supportingTitle", event.target.value)
                  }
                />
              </Field>
              <Field label="Secondary title">
                <Input
                  value={values.secondaryTitle}
                  onChange={(event) =>
                    updateValue("secondaryTitle", event.target.value)
                  }
                />
              </Field>
              <Field label="Supporting text">
                <Textarea
                  value={values.supportingText}
                  onChange={(event) =>
                    updateValue("supportingText", event.target.value)
                  }
                  rows={3}
                />
              </Field>
              <Field label="Secondary text">
                <Textarea
                  value={values.secondaryText}
                  onChange={(event) =>
                    updateValue("secondaryText", event.target.value)
                  }
                  rows={3}
                />
              </Field>
            </div>
          </FormSection>

          <FormSection
            title="Actions and artwork labels"
            description="Only some sections use these fields. Hidden or empty values are not rendered."
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Primary action label">
                <Input
                  value={values.primaryActionLabel}
                  onChange={(event) =>
                    updateValue("primaryActionLabel", event.target.value)
                  }
                />
              </Field>
              <Field label="Primary action URL">
                <Input
                  value={values.primaryActionHref}
                  onChange={(event) =>
                    updateValue("primaryActionHref", event.target.value)
                  }
                />
              </Field>
              <Field label="Secondary action label">
                <Input
                  value={values.secondaryActionLabel}
                  onChange={(event) =>
                    updateValue("secondaryActionLabel", event.target.value)
                  }
                />
              </Field>
              <Field label="Secondary action URL">
                <Input
                  value={values.secondaryActionHref}
                  onChange={(event) =>
                    updateValue("secondaryActionHref", event.target.value)
                  }
                />
              </Field>
              <Field label="Artwork label">
                <Input
                  value={values.artworkLabel}
                  onChange={(event) =>
                    updateValue("artworkLabel", event.target.value)
                  }
                />
              </Field>
              <Field label="Artwork text">
                <Input
                  value={values.artworkText}
                  onChange={(event) =>
                    updateValue("artworkText", event.target.value)
                  }
                />
              </Field>
              <Field label="Footer text" className="sm:col-span-2">
                <Input
                  value={values.footerText}
                  onChange={(event) =>
                    updateValue("footerText", event.target.value)
                  }
                />
              </Field>
            </div>
          </FormSection>
        </div>
      }
      settings={
        <FormSection
          title="Navigation metadata"
          description="Section keys and page order stay fixed. Labels, descriptions, and desktop navigation visibility are editable."
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Navigation label">
              <Input
                value={values.navigationLabel}
                onChange={(event) =>
                  updateValue("navigationLabel", event.target.value)
                }
              />
            </Field>
            <Field label="Navigation description">
              <Input
                value={values.navigationDescription}
                onChange={(event) =>
                  updateValue("navigationDescription", event.target.value)
                }
              />
            </Field>
            <Field label="Mobile navigation label">
              <Input
                value={values.sectionNavigationLabel}
                onChange={(event) =>
                  updateValue("sectionNavigationLabel", event.target.value)
                }
              />
            </Field>
            <Field label="Mobile navigation description">
              <Input
                value={values.sectionNavigationDescription}
                onChange={(event) =>
                  updateValue(
                    "sectionNavigationDescription",
                    event.target.value,
                  )
                }
              />
            </Field>
            <Checkbox
              label="Show in desktop navigation"
              description="Mobile navigation always includes all seven fixed sections."
              checked={values.showInPrimaryNav}
              onChange={(event) =>
                updateValue("showInPrimaryNav", event.target.checked)
              }
              className="sm:col-span-2"
            />
            <Field label="Desktop navigation position">
              <Input
                type="number"
                min={0}
                value={values.primaryNavPosition ?? ""}
                onChange={(event) =>
                  updateValue(
                    "primaryNavPosition",
                    event.target.value ? Number(event.target.value) : null,
                  )
                }
              />
            </Field>
          </div>
        </FormSection>
      }
      isDirty={isDirty}
      isSaving={isSaving}
      errorMessage={errorMessage}
      lastSavedAt={values.updatedAt}
      onSave={save}
      previewChange={previewChange}
      previewTarget={{
        kind: "home",
        sectionKey: sectionPreviewKeys[values.key],
      }}
      savedRevision={savedRevision}
    />
  );
}
