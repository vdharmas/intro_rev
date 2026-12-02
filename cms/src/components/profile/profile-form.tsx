"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import { saveProfile } from "@/actions/content";
import { EditorShell } from "@/components/editor/editor-shell";
import { FormSection } from "@/components/editor/form-section";
import { MediaField } from "@/components/fields/media-field";
import { StringArrayField } from "@/components/fields/string-array-field";
import { Button } from "@/coreui/button";
import { Field, Input, Textarea } from "@/coreui/field";
import { Icon } from "@/coreui/icon";
import type { ProfileFieldsFragment } from "@/graphql/generated/graphql";
import type { MediaRecord } from "@/lib/graphql-server";
import { toProfilePreview } from "@/lib/preview-mappers";

interface ProfileFormProps {
  profile: ProfileFieldsFragment;
  media: MediaRecord[];
}

export function ProfileForm({ profile, media }: ProfileFormProps) {
  const router = useRouter();
  const [values, setValues] = useState(profile);
  const [baseline, setBaseline] = useState(profile);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [savedRevision, setSavedRevision] = useState(0);

  const isDirty = JSON.stringify(values) !== JSON.stringify(baseline);
  const heroImage = media.find((mediaItem) => mediaItem.id === values.heroImage.id);

  const updateValue = <Key extends keyof ProfileFieldsFragment>(
    key: Key,
    value: ProfileFieldsFragment[Key],
  ) => setValues((currentValues) => ({ ...currentValues, [key]: value }));

  const previewChange = useMemo(
    () => ({
      kind: "profile" as const,
      values: toProfilePreview({
        ...values,
        heroImage: heroImage
          ? {
              id: heroImage.id,
              url: heroImage.publicUrl,
              alt: heroImage.altText,
              width: heroImage.width,
              height: heroImage.height,
            }
          : values.heroImage,
      }),
    }),
    [heroImage, values],
  );

  const save = async () => {
    setIsSaving(true);
    setErrorMessage(null);

    try {
      const saved = await saveProfile({
        displayName: values.displayName,
        wordmark: values.wordmark,
        title: values.title,
        location: values.location,
        availability: values.availability,
        email: values.email,
        practiceYear: values.practiceYear,
        heroFirstLine: values.heroFirstLine,
        heroSecondLine: values.heroSecondLine,
        heroAccentLine: values.heroAccentLine,
        heroIntroduction: values.heroIntroduction,
        biography: values.biography,
        disciplines: values.disciplines,
        heroImageId: values.heroImage.id,
        socialLinks: values.socialLinks.map((socialLink) => ({
          label: socialLink.label,
          href: socialLink.href,
        })),
      });
      setValues(saved);
      setBaseline(saved);
      setSavedRevision((revision) => revision + 1);
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Profile could not be saved.",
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
      eyebrow="Profile / Identity"
      title={values.displayName || "Profile"}
      description="The identity, hero introduction, and availability shown throughout the public site."
      content={
        <div className="space-y-5">
          <FormSection title="Identity">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Display name">
                <Input
                  value={values.displayName}
                  onChange={(event) =>
                    updateValue("displayName", event.target.value)
                  }
                />
              </Field>
              <Field label="Wordmark">
                <Input
                  value={values.wordmark}
                  onChange={(event) =>
                    updateValue("wordmark", event.target.value)
                  }
                />
              </Field>
              <Field label="Professional title" className="sm:col-span-2">
                <Input
                  value={values.title}
                  onChange={(event) => updateValue("title", event.target.value)}
                />
              </Field>
              <Field label="Location">
                <Input
                  value={values.location}
                  onChange={(event) =>
                    updateValue("location", event.target.value)
                  }
                />
              </Field>
              <Field label="Availability">
                <Input
                  value={values.availability}
                  onChange={(event) =>
                    updateValue("availability", event.target.value)
                  }
                />
              </Field>
              <Field label="Contact email">
                <Input
                  type="email"
                  value={values.email}
                  onChange={(event) => updateValue("email", event.target.value)}
                />
              </Field>
              <Field label="Practice year">
                <Input
                  type="number"
                  value={values.practiceYear}
                  onChange={(event) =>
                    updateValue("practiceYear", Number(event.target.value))
                  }
                />
              </Field>
            </div>
          </FormSection>

          <FormSection title="Hero">
            <div className="grid gap-5 sm:grid-cols-3">
              <Field label="First line">
                <Input
                  value={values.heroFirstLine}
                  onChange={(event) =>
                    updateValue("heroFirstLine", event.target.value)
                  }
                />
              </Field>
              <Field label="Second line">
                <Input
                  value={values.heroSecondLine}
                  onChange={(event) =>
                    updateValue("heroSecondLine", event.target.value)
                  }
                />
              </Field>
              <Field label="Accent line">
                <Input
                  value={values.heroAccentLine}
                  onChange={(event) =>
                    updateValue("heroAccentLine", event.target.value)
                  }
                />
              </Field>
              <Field label="Introduction" className="sm:col-span-3">
                <Textarea
                  value={values.heroIntroduction}
                  onChange={(event) =>
                    updateValue("heroIntroduction", event.target.value)
                  }
                  rows={4}
                />
              </Field>
              <Field label="Biography" className="sm:col-span-3">
                <Textarea
                  value={values.biography}
                  onChange={(event) =>
                    updateValue("biography", event.target.value)
                  }
                  rows={5}
                />
              </Field>
            </div>
          </FormSection>

          <FormSection title="Disciplines">
            <StringArrayField
              label="What the studio brings"
              values={values.disciplines}
              onChange={(nextValues) => updateValue("disciplines", nextValues)}
            />
          </FormSection>
        </div>
      }
      settings={
        <div className="space-y-5">
          <FormSection title="Hero image">
            <MediaField
              label="Hero artwork"
              media={media}
              value={values.heroImage.id}
              onChange={(mediaAssetId) => {
                const selected = media.find(
                  (mediaItem) => mediaItem.id === mediaAssetId,
                );
                if (selected) {
                  updateValue("heroImage", {
                    id: selected.id,
                    url: selected.publicUrl,
                    alt: selected.altText,
                    width: selected.width,
                    height: selected.height,
                  });
                }
              }}
            />
          </FormSection>

          <FormSection
            title="Social links"
            description="Only add links that work. Leave the list empty when no destination exists."
            actions={
              <Button
                variant="secondary"
                size="small"
                onClick={() =>
                  updateValue("socialLinks", [
                    ...values.socialLinks,
                    {
                      id: `new-${Date.now()}`,
                      label: "",
                      href: "",
                      sortOrder: values.socialLinks.length,
                    },
                  ])
                }
              >
                <Icon icon={Plus} size={14} />
                Add link
              </Button>
            }
          >
            <div className="space-y-3">
              {values.socialLinks.length === 0 ? (
                <p className="rounded-xl border border-dashed border-line px-4 py-5 text-center text-xs text-muted">
                  No social links.
                </p>
              ) : (
                values.socialLinks.map((socialLink, socialLinkIndex) => (
                  <div
                    key={socialLink.id}
                    className="grid gap-3 rounded-xl border border-line bg-base-100/60 p-3 sm:grid-cols-[0.65fr_1fr_auto]"
                  >
                    <Input
                      aria-label="Social link label"
                      value={socialLink.label}
                      placeholder="Label"
                      onChange={(event) => {
                        const nextLinks = [...values.socialLinks];
                        nextLinks[socialLinkIndex] = {
                          ...socialLink,
                          label: event.target.value,
                        };
                        updateValue("socialLinks", nextLinks);
                      }}
                    />
                    <Input
                      aria-label="Social link URL"
                      type="url"
                      value={socialLink.href}
                      placeholder="https://…"
                      onChange={(event) => {
                        const nextLinks = [...values.socialLinks];
                        nextLinks[socialLinkIndex] = {
                          ...socialLink,
                          href: event.target.value,
                        };
                        updateValue("socialLinks", nextLinks);
                      }}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-error"
                      aria-label="Remove social link"
                      onClick={() =>
                        updateValue(
                          "socialLinks",
                          values.socialLinks.filter(
                            (_candidate, candidateIndex) =>
                              candidateIndex !== socialLinkIndex,
                          ),
                        )
                      }
                    >
                      <Icon icon={Trash2} size={14} />
                    </Button>
                  </div>
                ))
              )}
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
      previewTarget={{ kind: "home", sectionKey: "top" }}
      savedRevision={savedRevision}
    />
  );
}
