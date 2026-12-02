"use client";

import Image from "next/image";
import type { MediaRecord } from "@/lib/graphql-server";
import { Field, Select } from "@/coreui/field";
import { joinClassNames } from "@/lib/styles";

interface MediaFieldProps {
  label: string;
  description?: string;
  media: MediaRecord[];
  value: string;
  onChange: (mediaAssetId: string) => void;
  className?: string;
}

export function MediaField({
  label,
  description,
  media,
  value,
  onChange,
  className,
}: MediaFieldProps) {
  const selectedMedia = media.find((mediaItem) => mediaItem.id === value);

  return (
    <div className={className}>
      <Field
        label={label}
        description={
          description ??
          "Choose a ready image from the media library. Add images from the Media page first."
        }
        hint={`${media.length} available`}
      >
        <Select value={value} onChange={(event) => onChange(event.target.value)}>
          <option value="">Choose an image</option>
          {media.map((mediaItem) => (
            <option key={mediaItem.id} value={mediaItem.id}>
              {mediaItem.altText || mediaItem.originalFileName}
            </option>
          ))}
        </Select>
      </Field>

      {selectedMedia ? (
        <div className="mt-3 flex items-center gap-3 rounded-2xl border border-line bg-base-200/50 p-2.5">
          <Image
            src={selectedMedia.publicUrl}
            alt=""
            width={64}
            height={64}
            className={joinClassNames(
              "h-16 w-16 rounded-xl object-cover",
              selectedMedia.status !== "READY" && "opacity-40",
            )}
          />
          <div className="min-w-0">
            <p className="truncate text-xs font-bold">
              {selectedMedia.originalFileName}
            </p>
            <p className="mt-0.5 text-[0.65rem] text-muted">
              {selectedMedia.width} × {selectedMedia.height} ·{" "}
              {selectedMedia.status.toLowerCase()}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

interface GalleryFieldProps {
  label: string;
  media: MediaRecord[];
  values: Array<{ mediaAssetId: string; altText?: string | null }>;
  onChange: (
    values: Array<{ mediaAssetId: string; altText?: string | null }>,
  ) => void;
}

export function GalleryField({
  label,
  media,
  values,
  onChange,
}: GalleryFieldProps) {
  const availableMedia = media.filter(
    (mediaItem) =>
      mediaItem.status === "READY" &&
      !values.some((value) => value.mediaAssetId === mediaItem.id),
  );

  const addGalleryImage = (mediaAssetId: string) => {
    if (!mediaAssetId) {
      return;
    }

    onChange([...values, { mediaAssetId, altText: null }]);
  };

  const moveGalleryImage = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= values.length) {
      return;
    }

    const nextValues = [...values];
    const [movedValue] = nextValues.splice(fromIndex, 1);

    if (movedValue) {
      nextValues.splice(toIndex, 0, movedValue);
      onChange(nextValues);
    }
  };

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[0.74rem] font-bold">{label}</p>
          <p className="mt-1 text-[0.7rem] text-muted">
            Ordered gallery images. The first image appears first in the case
            study.
          </p>
        </div>
        <select
          aria-label="Add gallery image"
          className="select select-bordered h-9 min-h-9 max-w-52 rounded-full text-xs"
          value=""
          onChange={(event) => addGalleryImage(event.target.value)}
        >
          <option value="">Add image…</option>
          {availableMedia.map((mediaItem) => (
            <option key={mediaItem.id} value={mediaItem.id}>
              {mediaItem.altText || mediaItem.originalFileName}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4 space-y-2">
        {values.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line px-4 py-5 text-center text-xs text-muted">
            No gallery images yet.
          </p>
        ) : (
          values.map((value, valueIndex) => {
            const mediaItem = media.find(
              (candidate) => candidate.id === value.mediaAssetId,
            );

            return (
              <div
                key={`${value.mediaAssetId}-${valueIndex}`}
                className="flex items-center gap-3 rounded-xl border border-line bg-white/70 p-2"
              >
                {mediaItem ? (
                  <Image
                    src={mediaItem.publicUrl}
                    alt=""
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-lg object-cover"
                  />
                ) : null}
                <span className="min-w-0 flex-1 truncate text-xs font-semibold">
                  {mediaItem?.altText ?? value.mediaAssetId}
                </span>
                <button
                  type="button"
                  className="btn btn-ghost btn-xs rounded-full"
                  onClick={() => moveGalleryImage(valueIndex, valueIndex - 1)}
                  disabled={valueIndex === 0}
                  aria-label="Move image earlier"
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-xs rounded-full"
                  onClick={() => moveGalleryImage(valueIndex, valueIndex + 1)}
                  disabled={valueIndex === values.length - 1}
                  aria-label="Move image later"
                >
                  ↓
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-xs rounded-full text-error"
                  onClick={() =>
                    onChange(
                      values.filter(
                        (_candidate, candidateIndex) =>
                          candidateIndex !== valueIndex,
                      ),
                    )
                  }
                  aria-label="Remove gallery image"
                >
                  ×
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
