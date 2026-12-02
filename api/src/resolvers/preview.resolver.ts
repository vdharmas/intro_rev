import { requireAdmin } from "../helpers/auth.js";
import type { AppContext } from "../context.js";
import type { CreatePreviewGrantInput } from "../model/generated/graphql.js";
import {
  createPreviewGrant,
  requirePreviewGrant,
} from "../model/preview.model.js";
import { getPortfolio } from "../model/portfolio.model.js";
import { getProjectPage } from "../model/project.model.js";

export const previewResolvers = {
  Query: {
    previewPortfolio: async (
      _parent: unknown,
      { token }: { token: string },
      context: AppContext,
    ) => {
      await requirePreviewGrant(context.prisma, token, "PORTFOLIO");
      return getPortfolio(context.prisma, "ADMIN");
    },
    previewProject: async (
      _parent: unknown,
      { token, slug }: { token: string; slug: string },
      context: AppContext,
    ) => {
      const grant = await requirePreviewGrant(context.prisma, token, "PROJECT");
      const projectPage = await getProjectPage(context.prisma, slug, "ALL");

      if (!projectPage?.project) {
        return null;
      }

      if (grant.contentId && projectPage.project.id !== grant.contentId) {
        return null;
      }

      return projectPage;
    },
  },
  Mutation: {
    createPreviewGrant: async (
      _parent: unknown,
      { input }: { input: CreatePreviewGrantInput },
      context: AppContext,
    ) => {
      const admin = requireAdmin(context.admin);
      return createPreviewGrant(context.prisma, admin.id, input);
    },
  },
};
