"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { saveMediaAsset } from "@/actions/media";
import { Badge } from "@/coreui/badge";
import { Button } from "@/coreui/button";
import { Field, Input, Textarea } from "@/coreui/field";
import type { MediaFieldsFragment } from "@/graphql/generated/graphql";

interface MediaCardProps {
  media: MediaFieldsFragment;
}

export function MediaCard({ media }: MediaCardProps) {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [altText, setAltText] = useState(media.altText);
  const [creator, setCreator] = useState(media.creator ?? "");
  const [sourceUrl, setSourceUrl] = useState(media.sourceUrl ?? "");
  const [license, setLicense] = useState(media.license ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const save = async () => {
    setIsSaving(true);
    setErrorMessage(null);

    try {
      await saveMediaAsset({
        id: media.id,
        altText,
        creator: creator || null,
        sourceUrl: sourceUrl || null,
        license: license || null,
      });
      setIsEditing(false);
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Media metadata could not be saved.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <article className="overflow-hidden rounded-[1.5rem] border border-line bg-white/75">
      <div className="relative aspect-[4/3] overflow-hidden bg-base-200">
        <Image
          src={media.publicUrl}
          alt={media.altText}
          fill
          sizes="(max-width: 640px) 100vw, 320px"
          className="object-cover"
        />
        <span className="absolute left-3 top-3">
          <Badge tone={media.status === "READY" ? "published" : "warning"}>
            {media.status}
          </Badge>
        </span>
      </div>
      <div className="p-4">
        <p className="truncate text-xs font-bold">{media.originalFileName}</p>
        <p className="mt-1 text-[0.65rem] text-muted">
          {media.width} × {media.height} · {Math.ceil(media.sizeBytes / 1024)} KB
        </p>
        {!isEditing ? (
          <>
            <p className="mt-3 line-clamp-2 text-[0.72rem] leading-5 text-muted">
              {media.altText || "No alt text yet."}
            </p>
            <Button
              size="small"
              variant="ghost"
              className="mt-3 px-0"
              onClick={() => setIsEditing(true)}
            >
              Edit metadata
            </Button>
          </>
        ) : (
          <div className="mt-4 space-y-3">
            <Field label="Alt text">
              <Textarea
                value={altText}
                onChange={(event) => setAltText(event.target.value)}
                rows={3}
              />
            </Field>
            <Field label="Creator">
              <Input
                value={creator}
                onChange={(event) => setCreator(event.target.value)}
              />
            </Field>
            <Field label="Source URL">
              <Input
                type="url"
                value={sourceUrl}
                onChange={(event) => setSourceUrl(event.target.value)}
              />
            </Field>
            <Field label="License">
              <Input
                value={license}
                onChange={(event) => setLicense(event.target.value)}
              />
            </Field>
            {errorMessage ? (
              <p className="text-[0.7rem] font-semibold text-error">
                {errorMessage}
              </p>
            ) : null}
            <div className="flex gap-2">
              <Button size="small" onClick={save} disabled={isSaving}>
                {isSaving ? "Saving…" : "Save metadata"}
              </Button>
              <Button
                size="small"
                variant="ghost"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
