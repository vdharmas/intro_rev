import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { MediaCard } from "@/components/media/media-card";
import { MediaUploader } from "@/components/media/media-uploader";
import { EmptyState } from "@/coreui/empty-state";
import { getAdminMedia } from "@/lib/graphql-server";

export const metadata: Metadata = { title: "Media" };

export default async function MediaPage() {
  const mediaResult = await getAdminMedia();
  const mediaAssets = mediaResult.adminMediaAssets.items;

  return (
    <>
      <PageHeader
        eyebrow="Media library"
        title="Images with"
        accentTitle="proper care."
        description="Upload, describe, attribute, and reuse images across the portfolio. Alt text is required and every image is normalized before delivery."
      />

      <div className="grid gap-5 xl:grid-cols-[0.72fr_1.28fr]">
        <MediaUploader />

        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="studio-eyebrow">
              {mediaResult.adminMediaAssets.totalCount} assets
            </p>
            <p className="text-[0.68rem] text-muted">
              Serving from configured object storage
            </p>
          </div>
          {mediaAssets.length === 0 ? (
            <EmptyState
              title="The library is empty"
              description="Upload the first image to begin adding media to the portfolio."
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {mediaAssets.map((mediaAsset) => (
                <MediaCard key={mediaAsset.id} media={mediaAsset} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
