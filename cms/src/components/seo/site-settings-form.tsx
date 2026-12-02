"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { saveSiteSettings } from "@/actions/content";
import { EditorShell } from "@/components/editor/editor-shell";
import { FormSection } from "@/components/editor/form-section";
import { SocialPreview } from "@/components/preview/social-preview";
import { Field, Input, Textarea } from "@/coreui/field";
import type { SiteFieldsFragment } from "@/graphql/generated/graphql";
import { toSitePreview } from "@/lib/preview-mappers";

interface SiteSettingsFormProps {
  site: SiteFieldsFragment;
}

export function SiteSettingsForm({ site }: SiteSettingsFormProps) {
  const router = useRouter();
  const [values, setValues] = useState(site);
  const [baseline, setBaseline] = useState(site);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [savedRevision, setSavedRevision] = useState(0);

  const isDirty = JSON.stringify(values) !== JSON.stringify(baseline);
  const updateValue = <Key extends keyof SiteFieldsFragment>(
    key: Key,
    value: SiteFieldsFragment[Key],
  ) => setValues((currentValues) => ({ ...currentValues, [key]: value }));

  const previewChange = useMemo(
    () => ({ kind: "site" as const, values: toSitePreview(values) }),
    [values],
  );

  const save = async () => {
    setIsSaving(true);
    setErrorMessage(null);

    try {
      const saved = await saveSiteSettings({
        defaultTitle: values.defaultTitle,
        titleTemplate: values.titleTemplate,
        description: values.description,
        siteName: values.siteName,
        openGraphTitle: values.openGraphTitle,
        openGraphDescription: values.openGraphDescription,
        twitterTitle: values.twitterTitle,
        twitterDescription: values.twitterDescription,
      });
      setValues(saved);
      setBaseline(saved);
      setSavedRevision((revision) => revision + 1);
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Site settings could not be saved.",
      );
      throw error;
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <EditorShell
      backHref="/"
      backLabel="Overview"
      eyebrow="Site / Search and sharing"
      title="Metadata with a point of view."
      description="Titles, descriptions, and sharing copy used by search engines, social cards, and the browser."
      content={
        <div className="space-y-5">
          <FormSection title="Search metadata">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Default title" className="sm:col-span-2">
                <Input
                  value={values.defaultTitle}
                  onChange={(event) =>
                    updateValue("defaultTitle", event.target.value)
                  }
                />
              </Field>
              <Field label="Page title template">
                <Input
                  value={values.titleTemplate}
                  onChange={(event) =>
                    updateValue("titleTemplate", event.target.value)
                  }
                />
              </Field>
              <Field label="Site name">
                <Input
                  value={values.siteName}
                  onChange={(event) =>
                    updateValue("siteName", event.target.value)
                  }
                />
              </Field>
              <Field label="Site description" className="sm:col-span-2">
                <Textarea
                  value={values.description}
                  onChange={(event) =>
                    updateValue("description", event.target.value)
                  }
                  rows={4}
                />
              </Field>
            </div>
          </FormSection>

          <FormSection title="Open Graph">
            <div className="grid gap-5">
              <Field label="Open Graph title">
                <Input
                  value={values.openGraphTitle}
                  onChange={(event) =>
                    updateValue("openGraphTitle", event.target.value)
                  }
                />
              </Field>
              <Field label="Open Graph description">
                <Textarea
                  value={values.openGraphDescription}
                  onChange={(event) =>
                    updateValue("openGraphDescription", event.target.value)
                  }
                  rows={3}
                />
              </Field>
            </div>
          </FormSection>

          <FormSection title="Twitter / X">
            <div className="grid gap-5">
              <Field label="Twitter title">
                <Input
                  value={values.twitterTitle}
                  onChange={(event) =>
                    updateValue("twitterTitle", event.target.value)
                  }
                />
              </Field>
              <Field label="Twitter description">
                <Textarea
                  value={values.twitterDescription}
                  onChange={(event) =>
                    updateValue("twitterDescription", event.target.value)
                  }
                  rows={3}
                />
              </Field>
            </div>
          </FormSection>
        </div>
      }
      settings={
        <div className="grid gap-5 xl:grid-cols-[1fr_0.8fr]">
          <FormSection
            title="Sharing preview"
            description="A quick check of the current Open Graph copy."
          >
            <SocialPreview
              title={values.openGraphTitle}
              description={values.openGraphDescription}
              siteName={values.siteName}
            />
          </FormSection>
          <FormSection title="Character guidance">
            <ul className="space-y-3 text-sm leading-6 text-muted">
              <li>Titles work best at 50–60 characters.</li>
              <li>Descriptions work best at 140–160 characters.</li>
              <li>Avoid repeating the name in both site and page fields.</li>
              <li>Use specific language rather than broad agency claims.</li>
            </ul>
          </FormSection>
        </div>
      }
      isDirty={isDirty}
      isSaving={isSaving}
      errorMessage={errorMessage}
      lastSavedAt={values.updatedAt}
      onSave={save}
      previewChange={previewChange}
      previewTarget={{ kind: "home", sectionKey: "top" }}
      savedRevision={savedRevision}
    />
  );
}
