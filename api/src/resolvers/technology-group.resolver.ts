import { requireAdmin, revalidateContent } from "../helpers/auth.js";
import type { AppContext } from "../context.js";
import type {
  CreateTechnologyGroupInput,
  UpdateTechnologyGroupInput,
} from "../model/generated/graphql.js";
import {
  createTechnologyGroup,
  deleteTechnologyGroup,
  publishTechnologyGroup,
  reorderTechnologyGroups,
  unpublishTechnologyGroup,
  updateTechnologyGroup,
} from "../model/technology-group.model.js";

export const technologyGroupResolvers = {
  Mutation: {
    createTechnologyGroup: async (
      _parent: unknown,
      { input }: { input: CreateTechnologyGroupInput },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const group = await createTechnologyGroup(context.prisma, input);
      await revalidateContent("technology-group-created");
      return group;
    },
    updateTechnologyGroup: async (
      _parent: unknown,
      { input }: { input: UpdateTechnologyGroupInput },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const group = await updateTechnologyGroup(context.prisma, input);
      await revalidateContent("technology-group-updated");
      return group;
    },
    publishTechnologyGroup: async (
      _parent: unknown,
      { id }: { id: string },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const group = await publishTechnologyGroup(context.prisma, id);
      await revalidateContent("technology-group-published");
      return group;
    },
    unpublishTechnologyGroup: async (
      _parent: unknown,
      { id }: { id: string },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const group = await unpublishTechnologyGroup(context.prisma, id);
      await revalidateContent("technology-group-unpublished");
      return group;
    },
    deleteTechnologyGroup: async (
      _parent: unknown,
      { id }: { id: string },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const result = await deleteTechnologyGroup(context.prisma, id);
      await revalidateContent("technology-group-deleted");
      return result;
    },
    reorderTechnologyGroups: async (
      _parent: unknown,
      { groupIds }: { groupIds: string[] },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const groups = await reorderTechnologyGroups(context.prisma, groupIds);
      await revalidateContent("technology-groups-reordered");
      return groups;
    },
  },
};
