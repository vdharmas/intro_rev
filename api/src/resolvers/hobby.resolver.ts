import { requireAdmin, revalidateContent } from "../helpers/auth.js";
import { toImageAsset } from "../helpers/media.js";
import type { AppContext } from "../context.js";
import type {
  CreateHobbyInput,
  UpdateHobbyInput,
} from "../model/generated/graphql.js";
import {
  createHobby,
  deleteHobby,
  publishHobby,
  reorderHobbies,
  unpublishHobby,
  updateHobby,
} from "../model/hobby.model.js";

export const hobbyResolvers = {
  Hobby: {
    image: (hobby: { image: Parameters<typeof toImageAsset>[0] }) =>
      toImageAsset(hobby.image),
  },
  Mutation: {
    createHobby: async (
      _parent: unknown,
      { input }: { input: CreateHobbyInput },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const hobby = await createHobby(context.prisma, input);
      await revalidateContent("hobby-created");
      return hobby;
    },
    updateHobby: async (
      _parent: unknown,
      { input }: { input: UpdateHobbyInput },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const hobby = await updateHobby(context.prisma, input);
      await revalidateContent("hobby-updated");
      return hobby;
    },
    publishHobby: async (
      _parent: unknown,
      { id }: { id: string },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const hobby = await publishHobby(context.prisma, id);
      await revalidateContent("hobby-published");
      return hobby;
    },
    unpublishHobby: async (
      _parent: unknown,
      { id }: { id: string },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const hobby = await unpublishHobby(context.prisma, id);
      await revalidateContent("hobby-unpublished");
      return hobby;
    },
    deleteHobby: async (
      _parent: unknown,
      { id }: { id: string },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const result = await deleteHobby(context.prisma, id);
      await revalidateContent("hobby-deleted");
      return result;
    },
    reorderHobbies: async (
      _parent: unknown,
      { hobbyIds }: { hobbyIds: string[] },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const hobbies = await reorderHobbies(context.prisma, hobbyIds);
      await revalidateContent("hobbies-reordered");
      return hobbies;
    },
  },
};
