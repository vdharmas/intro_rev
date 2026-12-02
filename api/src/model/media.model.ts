import type { PrismaClient } from "@prisma/client";
import { badUserInput, conflict, notFound } from "../helpers/errors.js";
import {
  createUploadTicket,
  deleteStoredObject,
  getPublicMediaUrl,
  processUploadedMedia,
  validateMediaInput,
} from "../helpers/media-storage.js";
import { optionalHttpUrl, optionalText, requiredText } from "../helpers/validation.js";
import type {
  CompleteMediaUploadInput,
  CreateMediaUploadInput,
  UpdateMediaAssetInput,
} from "./generated/graphql.js";

export async function getMediaAssets(
  database: PrismaClient,
  search: string | undefined,
  first: number,
  offset: number,
) {
  const take = Math.min(Math.max(first, 1), 100);
  const skip = Math.max(offset, 0);
  const where = search?.trim()
    ? {
        OR: [
          { altText: { contains: search.trim(), mode: "insensitive" as const } },
          {
            originalFileName: {
              contains: search.trim(),
              mode: "insensitive" as const,
            },
          },
          { creator: { contains: search.trim(), mode: "insensitive" as const } },
        ],
      }
    : undefined;

  const [items, totalCount] = await database.$transaction([
    database.mediaAsset.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take,
      skip,
    }),
    database.mediaAsset.count({ where }),
  ]);

  return { items, totalCount };
}

export async function beginMediaUpload(
  database: PrismaClient,
  input: CreateMediaUploadInput,
) {
  validateMediaInput(input.mimeType, input.sizeBytes);
  const ticket = await createUploadTicket(input.mimeType);

  const media = await database.mediaAsset.create({
    data: {
      storageKey: ticket.storageKey,
      publicUrl: ticket.publicUrl,
      originalFileName:
        optionalText(input.fileName)?.slice(0, 240) ?? "upload.webp",
      mimeType: input.mimeType,
      sizeBytes: input.sizeBytes,
      width: 0,
      height: 0,
      altText: "",
      status: "PENDING",
    },
  });

  return {
    mediaAssetId: media.id,
    uploadUrl: ticket.uploadUrl,
    publicUrl: ticket.publicUrl,
    headers: ticket.headers,
    expiresAt: ticket.expiresAt,
  };
}

export async function completeMediaUpload(
  database: PrismaClient,
  input: CompleteMediaUploadInput,
) {
  const media = await database.mediaAsset.findUnique({
    where: { id: input.id },
  });

  if (!media) {
    notFound("Media upload not found.");
  }

  if (media.status !== "PENDING") {
    badUserInput("This upload has already been completed.");
  }

  const processedMedia = await processUploadedMedia(
    media.storageKey,
    media.sizeBytes,
  );

  return database.mediaAsset.update({
    where: { id: media.id },
    data: {
      ...processedMedia,
      publicUrl: getPublicMediaUrl(media.storageKey),
      altText: requiredText(input.altText, "Alt text", 500),
      creator: optionalText(input.creator),
      sourceUrl: optionalHttpUrl(input.sourceUrl, "Source URL"),
      license: optionalText(input.license),
      status: "READY",
    },
  });
}

export async function updateMediaAsset(
  database: PrismaClient,
  input: UpdateMediaAssetInput,
) {
  const media = await database.mediaAsset.findUnique({
    where: { id: input.id },
  });

  if (!media || media.status !== "READY") {
    notFound("Media asset not found.");
  }

  return database.mediaAsset.update({
    where: { id: input.id },
    data: {
      altText: requiredText(input.altText, "Alt text", 500),
      creator: optionalText(input.creator),
      sourceUrl: optionalHttpUrl(input.sourceUrl, "Source URL"),
      license: optionalText(input.license),
    },
  });
}

export async function deleteMediaAsset(database: PrismaClient, id: string) {
  const media = await database.mediaAsset.findUnique({ where: { id } });

  if (!media) {
    notFound("Media asset not found.");
  }

  const [profileUsage, projectCoverUsage, experimentUsage, hobbyUsage, galleryUsage] =
    await database.$transaction([
      database.profile.count({ where: { heroImageId: id } }),
      database.project.count({ where: { coverImageId: id } }),
      database.creativeExperiment.count({ where: { imageId: id } }),
      database.hobby.count({ where: { imageId: id } }),
      database.projectGalleryImage.count({ where: { mediaAssetId: id } }),
    ]);

  if (
    profileUsage + projectCoverUsage + experimentUsage + hobbyUsage + galleryUsage >
    0
  ) {
    conflict("Remove this image from all content before deleting it.");
  }

  await database.mediaAsset.update({
    where: { id },
    data: { status: "DELETING" },
  });

  try {
    await deleteStoredObject(media.storageKey);
    await database.mediaAsset.delete({ where: { id } });
  } catch (error) {
    console.error("Could not finish media deletion.", error);
    conflict("The image could not be deleted from storage. Try again.");
  }

  return true;
}
