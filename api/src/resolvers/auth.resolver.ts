import type { LoginAdminInput } from "../model/generated/graphql.js";
import { loginAdmin } from "../helpers/auth.js";
import { requireAdmin } from "../helpers/auth.js";
import type { AppContext } from "../context.js";

export const authResolvers = {
  Query: {
    me: (_parent: unknown, _args: unknown, context: AppContext) =>
      requireAdmin(context.admin),
  },
  Mutation: {
    loginAdmin: async (
      _parent: unknown,
      { input }: { input: LoginAdminInput },
      context: AppContext,
    ) => {
      const result = await loginAdmin(context.prisma, input.email, input.password);
      return {
        token: result.token,
        expiresAt: result.expiresAt,
        user: result.user,
      };
    },
    logoutAdmin: async (
      _parent: unknown,
      _args: unknown,
      context: AppContext,
    ) => {
      requireAdmin(context.admin);

      if (context.sessionTokenHash) {
        await context.prisma.adminSession.deleteMany({
          where: { tokenHash: context.sessionTokenHash },
        });
      }

      return true;
    },
  },
};
