import { randomUUID } from "node:crypto";
import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import sharp from "sharp";
import { getEnvironment } from "../config/environment.js";
import { badUserInput, notFound } from "./errors.js";

const maximumUploadBytes = 15 * 1024 * 1024;
const maximumImageDimension = 2400;

const allowedImageTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

let storageClient: S3Client | null = null;

function getStorageClient(): S3Client {
  if (!storageClient) {
    const environment = getEnvironment();
    storageClient = new S3Client({
      endpoint: environment.S3_ENDPOINT,
      region: environment.S3_REGION,
      forcePathStyle: true,
      credentials: {
        accessKeyId: environment.S3_ACCESS_KEY_ID,
        secretAccessKey: environment.S3_SECRET_ACCESS_KEY,
      },
    });
  }

  return storageClient;
}

export function getPublicMediaUrl(storageKey: string): string {
  const environment = getEnvironment();
  return `${environment.S3_PUBLIC_BASE_URL.replace(/\/$/, "")}/${storageKey}`;
}

export function validateMediaInput(
  mimeType: string,
  sizeBytes: number,
): void {
  if (!allowedImageTypes.has(mimeType)) {
    badUserInput("Use a JPEG, PNG, WebP, or AVIF image.");
  }

  if (sizeBytes <= 0 || sizeBytes > maximumUploadBytes) {
    badUserInput("Images must be between 1 byte and 15 MB.");
  }
}

export async function createUploadTicket(
  mimeType: string,
): Promise<{
  storageKey: string;
  uploadUrl: string;
  publicUrl: string;
  headers: Array<{ name: string; value: string }>;
  expiresAt: Date;
}> {
  validateMediaInput(mimeType, 1);
  const environment = getEnvironment();
  const storageKey = `${randomUUID()}.webp`;
  const expiresInSeconds = 600;
  const uploadUrl = await getSignedUrl(
    getStorageClient(),
    new PutObjectCommand({
      Bucket: environment.S3_BUCKET,
      Key: storageKey,
      ContentType: mimeType,
    }),
    { expiresIn: expiresInSeconds },
  );

  return {
    storageKey,
    uploadUrl,
    publicUrl: getPublicMediaUrl(storageKey),
    headers: [{ name: "Content-Type", value: mimeType }],
    expiresAt: new Date(Date.now() + expiresInSeconds * 1000),
  };
}

export async function processUploadedMedia(
  storageKey: string,
  expectedSizeBytes: number,
): Promise<{
  mimeType: string;
  sizeBytes: number;
  width: number;
  height: number;
}> {
  const environment = getEnvironment();
  const client = getStorageClient();
  const head = await client.send(
    new HeadObjectCommand({
      Bucket: environment.S3_BUCKET,
      Key: storageKey,
    }),
  );

  const uploadedSize = head.ContentLength ?? 0;

  if (
    uploadedSize <= 0 ||
    uploadedSize > maximumUploadBytes ||
    uploadedSize > expectedSizeBytes + 1024
  ) {
    badUserInput("The uploaded file size did not match the request.");
  }

  const upload = await client.send(
    new GetObjectCommand({
      Bucket: environment.S3_BUCKET,
      Key: storageKey,
    }),
  );

  if (!upload.Body) {
    notFound("The uploaded image could not be read.");
  }

  const sourceBuffer = Buffer.from(await upload.Body.transformToByteArray());
  const sourceMetadata = await sharp(sourceBuffer).metadata();

  if (sourceMetadata.pages && sourceMetadata.pages > 1) {
    badUserInput("Animated images are not supported.");
  }

  const processedImage = await sharp(sourceBuffer)
    .rotate()
    .resize({
      width: maximumImageDimension,
      height: maximumImageDimension,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 84, effort: 5 })
    .toBuffer({ resolveWithObject: true });

  await client.send(
    new PutObjectCommand({
      Bucket: environment.S3_BUCKET,
      Key: storageKey,
      Body: processedImage.data,
      ContentType: "image/webp",
      CacheControl: "public, max-age=31536000, immutable",
    }),
  );

  return {
    mimeType: "image/webp",
    sizeBytes: processedImage.info.size,
    width: processedImage.info.width,
    height: processedImage.info.height,
  };
}

export async function storeSeedImage(
  sourceBuffer: Buffer,
  width: number,
  height: number,
  storageKey = `seed/${randomUUID()}.webp`,
): Promise<{
  storageKey: string;
  publicUrl: string;
  mimeType: string;
  sizeBytes: number;
  width: number;
  height: number;
}> {
  const environment = getEnvironment();
  const processedImage = await sharp(sourceBuffer)
    .rotate()
    .resize(width, height, { fit: "cover", position: "centre" })
    .webp({ quality: 84, effort: 5 })
    .toBuffer({ resolveWithObject: true });

  await getStorageClient().send(
    new PutObjectCommand({
      Bucket: environment.S3_BUCKET,
      Key: storageKey,
      Body: processedImage.data,
      ContentType: "image/webp",
      CacheControl: "public, max-age=31536000, immutable",
    }),
  );

  return {
    storageKey,
    publicUrl: getPublicMediaUrl(storageKey),
    mimeType: "image/webp",
    sizeBytes: processedImage.info.size,
    width: processedImage.info.width,
    height: processedImage.info.height,
  };
}

export async function deleteStoredObject(storageKey: string): Promise<void> {
  const environment = getEnvironment();
  await getStorageClient().send(
    new DeleteObjectCommand({
      Bucket: environment.S3_BUCKET,
      Key: storageKey,
    }),
  );
}
