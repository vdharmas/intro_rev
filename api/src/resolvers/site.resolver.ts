import { requireAdmin, revalidateContent } from "../helpers/auth.js";
import type { AppContext } from "../context.js";
import { updateSiteSettings } from "../model/site.model.js";
import type { UpdateSiteSettingsInput } from "../model/generated/graphql.js";

export const siteResolvers = {
  Mutation: {
    updateSiteSettings: async (
      _parent: unknown,
      { input }: { input: UpdateSiteSettingsInput },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const settings = await updateSiteSettings(context.prisma, input);
      await revalidateContent("site-settings-updated");
      return settings;
    },
  },
};
