import type { SectionKey } from "@prisma/client";
import { requireAdmin, revalidateContent } from "../helpers/auth.js";
import type { AppContext } from "../context.js";
import { updateSection } from "../model/section.model.js";
import type { UpdateSectionInput } from "../model/generated/graphql.js";

export const sectionResolvers = {
  Mutation: {
    updateSection: async (
      _parent: unknown,
      { key, input }: { key: SectionKey; input: UpdateSectionInput },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const section = await updateSection(context.prisma, key, input);
      await revalidateContent(`section-${key.toLowerCase()}-updated`);
      return section;
    },
  },
};
