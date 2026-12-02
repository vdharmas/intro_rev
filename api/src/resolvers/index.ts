import { mergeResolvers } from "@graphql-tools/merge";
import { GraphQLDateTime } from "graphql-scalars";
import { authResolvers } from "./auth.resolver.js";
import { siteResolvers } from "./site.resolver.js";
import { profileResolvers } from "./profile.resolver.js";
import { sectionResolvers } from "./section.resolver.js";
import { projectResolvers } from "./project.resolver.js";
import { experimentResolvers } from "./experiment.resolver.js";
import { technologyGroupResolvers } from "./technology-group.resolver.js";
import { hobbyResolvers } from "./hobby.resolver.js";
import { mediaResolvers } from "./media.resolver.js";
import { previewResolvers } from "./preview.resolver.js";
import { portfolioResolvers } from "./portfolio.resolver.js";

export const resolvers = mergeResolvers([
  { DateTime: GraphQLDateTime },
  authResolvers,
  siteResolvers,
  profileResolvers,
  sectionResolvers,
  projectResolvers,
  experimentResolvers,
  technologyGroupResolvers,
  hobbyResolvers,
  mediaResolvers,
  previewResolvers,
  portfolioResolvers,
]);
