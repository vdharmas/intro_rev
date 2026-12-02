import type { MediaAsset } from "@prisma/client";

export function toImageAsset(media: MediaAsset) {
  return {
    id: media.id,
    url: media.publicUrl,
    alt: media.altText,
    width: media.width,
    height: media.height,
  };
}
