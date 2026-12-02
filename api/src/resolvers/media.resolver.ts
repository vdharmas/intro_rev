import { requireAdmin } from "../helpers/auth.js";
import { toImageAsset } from "../helpers/media.js";
import type { AppContext } from "../context.js";
import type {
  CompleteMediaUploadInput,
  CreateMediaUploadInput,
  UpdateMediaAssetInput,
} from "../model/generated/graphql.js";
import {
  beginMediaUpload,
  completeMediaUpload,
  deleteMediaAsset,
  getMediaAssets,
  updateMediaAsset,
} from "../model/media.model.js";

export const mediaResolvers = {
  Query: {
    adminMediaAssets: async (
      _parent: unknown,
      {
        search,
        first,
        offset,
      }: { search?: string; first: number; offset: number },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      return getMediaAssets(context.prisma, search, first, offset);
    },
  },
  Mutation: {
    createMediaUpload: async (
      _parent: unknown,
      { input }: { input: CreateMediaUploadInput },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      return beginMediaUpload(context.prisma, input);
    },
    completeMediaUpload: async (
      _parent: unknown,
      { input }: { input: CompleteMediaUploadInput },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const media = await completeMediaUpload(context.prisma, input);
      return { ...media, image: toImageAsset(media) };
    },
    updateMediaAsset: async (
      _parent: unknown,
      { input }: { input: UpdateMediaAssetInput },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      return updateMediaAsset(context.prisma, input);
    },
    deleteMediaAsset: async (
      _parent: unknown,
      { id }: { id: string },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      return deleteMediaAsset(context.prisma, id);
    },
  },
};
