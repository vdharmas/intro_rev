import { requireAdmin, revalidateContent } from "../helpers/auth.js";
import { toImageAsset } from "../helpers/media.js";
import type { AppContext } from "../context.js";
import type {
  CreateExperimentInput,
  UpdateExperimentInput,
} from "../model/generated/graphql.js";
import {
  createExperiment,
  deleteExperiment,
  publishExperiment,
  reorderExperiments,
  unpublishExperiment,
  updateExperiment,
} from "../model/experiment.model.js";

export const experimentResolvers = {
  CreativeExperiment: {
    image: (experiment: {
      image: Parameters<typeof toImageAsset>[0];
    }) => toImageAsset(experiment.image),
  },
  Mutation: {
    createExperiment: async (
      _parent: unknown,
      { input }: { input: CreateExperimentInput },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const experiment = await createExperiment(context.prisma, input);
      await revalidateContent("experiment-created");
      return experiment;
    },
    updateExperiment: async (
      _parent: unknown,
      { input }: { input: UpdateExperimentInput },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const experiment = await updateExperiment(context.prisma, input);
      await revalidateContent("experiment-updated");
      return experiment;
    },
    publishExperiment: async (
      _parent: unknown,
      { id }: { id: string },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const experiment = await publishExperiment(context.prisma, id);
      await revalidateContent("experiment-published");
      return experiment;
    },
    unpublishExperiment: async (
      _parent: unknown,
      { id }: { id: string },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const experiment = await unpublishExperiment(context.prisma, id);
      await revalidateContent("experiment-unpublished");
      return experiment;
    },
    deleteExperiment: async (
      _parent: unknown,
      { id }: { id: string },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const result = await deleteExperiment(context.prisma, id);
      await revalidateContent("experiment-deleted");
      return result;
    },
    reorderExperiments: async (
      _parent: unknown,
      { experimentIds }: { experimentIds: string[] },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const experiments = await reorderExperiments(context.prisma, experimentIds);
      await revalidateContent("experiments-reordered");
      return experiments;
    },
  },
};
