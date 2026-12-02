import { requireAdmin } from "../helpers/auth.js";
import type { AppContext } from "../context.js";
import {
  getPortfolio,
  getSiteShell,
} from "../model/portfolio.model.js";

export const portfolioResolvers = {
  Query: {
    portfolio: (_parent: unknown, _args: unknown, context: AppContext) =>
      getPortfolio(context.prisma, "PUBLIC"),
    siteShell: (_parent: unknown, _args: unknown, context: AppContext) =>
      getSiteShell(context.prisma),
    adminPortfolio: (_parent: unknown, _args: unknown, context: AppContext) => {
      requireAdmin(context.admin);
      return getPortfolio(context.prisma, "ADMIN");
    },
  },
};
