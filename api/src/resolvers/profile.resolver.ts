import type { Profile } from "@prisma/client";
import { requireAdmin, revalidateContent } from "../helpers/auth.js";
import { toImageAsset } from "../helpers/media.js";
import type { AppContext } from "../context.js";
import { updateProfile } from "../model/profile.model.js";
import type { UpdateProfileInput } from "../model/generated/graphql.js";

export const profileResolvers = {
  Profile: {
    heroImage: (profile: Profile & { heroImage: Parameters<typeof toImageAsset>[0] }) =>
      toImageAsset(profile.heroImage),
  },
  Mutation: {
    updateProfile: async (
      _parent: unknown,
      { input }: { input: UpdateProfileInput },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const profile = await updateProfile(context.prisma, input);
      await revalidateContent("profile-updated");
      return profile;
    },
  },
};
