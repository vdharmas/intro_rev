"use server";

import { revalidatePath } from "next/cache";
import type {
  CompleteMediaUploadInput,
  CreateMediaUploadInput,
  CreatePreviewGrantInput,
  UpdateMediaAssetInput,
} from "@/graphql/generated/graphql";
import { createAdminSdk } from "@/lib/graphql-server";

export async function beginMediaUpload(input: CreateMediaUploadInput) {
  const sdk = await createAdminSdk();
  const result = await sdk.CreateMediaUpload({ input });
  return result.createMediaUpload;
}

export async function completeMediaUpload(input: CompleteMediaUploadInput) {
  const sdk = await createAdminSdk();
  const result = await sdk.CompleteMediaUpload({ input });
  revalidatePath("/media");
  return result.completeMediaUpload;
}

export async function saveMediaAsset(input: UpdateMediaAssetInput) {
  const sdk = await createAdminSdk();
  const result = await sdk.UpdateMediaAsset({ input });
  revalidatePath("/media");
  return result.updateMediaAsset;
}

export async function removeMediaAsset(id: string) {
  const sdk = await createAdminSdk();
  const result = await sdk.DeleteMediaAsset({ id });
  revalidatePath("/media");
  return result.deleteMediaAsset;
}

export async function createPreviewGrant(input: CreatePreviewGrantInput) {
  const sdk = await createAdminSdk();
  const result = await sdk.CreatePreviewGrant({ input });
  return result.createPreviewGrant;
}
