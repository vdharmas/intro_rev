import { requireAdmin, revalidateContent } from "../helpers/auth.js";
import { toImageAsset } from "../helpers/media.js";
import type { AppContext } from "../context.js";
import type {
  CreateProjectInput,
  UpdateProjectInput,
} from "../model/generated/graphql.js";
import {
  createProject,
  deleteProject,
  getProjectPage,
  getProjectRoutes,
  getProjects,
  type ProjectWithRelations,
  publishProject,
  reorderProjects,
  unpublishProject,
  updateProject,
} from "../model/project.model.js";

export const projectResolvers = {
  Project: {
    coverImage: (project: ProjectWithRelations) =>
      toImageAsset(project.coverImage),
    gallery: (project: ProjectWithRelations) =>
      project.gallery.map((galleryImage) => ({
        id: galleryImage.id,
        media: toImageAsset(galleryImage.mediaAsset),
        altText: galleryImage.altText,
        sortOrder: galleryImage.sortOrder,
      })),
  },
  Query: {
    projectPage: (_parent: unknown, { slug }: { slug: string }, context: AppContext) =>
      getProjectPage(context.prisma, slug, "PUBLISHED"),
    projectRoutes: (_parent: unknown, _args: unknown, context: AppContext) =>
      getProjectRoutes(context.prisma),
  },
  Mutation: {
    createProject: async (
      _parent: unknown,
      { input }: { input: CreateProjectInput },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const project = await createProject(context.prisma, input);
      await revalidateContent("project-created");
      return project;
    },
    updateProject: async (
      _parent: unknown,
      { input }: { input: UpdateProjectInput },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const project = await updateProject(context.prisma, input);
      await revalidateContent("project-updated");
      return project;
    },
    publishProject: async (
      _parent: unknown,
      { id }: { id: string },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const project = await publishProject(context.prisma, id);
      await revalidateContent("project-published");
      return project;
    },
    unpublishProject: async (
      _parent: unknown,
      { id }: { id: string },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const project = await unpublishProject(context.prisma, id);
      await revalidateContent("project-unpublished");
      return project;
    },
    deleteProject: async (
      _parent: unknown,
      { id }: { id: string },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const result = await deleteProject(context.prisma, id);
      await revalidateContent("project-deleted");
      return result;
    },
    reorderProjects: async (
      _parent: unknown,
      { projectIds }: { projectIds: string[] },
      context: AppContext,
    ) => {
      requireAdmin(context.admin);
      const projects = await reorderProjects(context.prisma, projectIds);
      await revalidateContent("projects-reordered");
      return projects;
    },
  },
};

export const projectAdminQuery = {
  adminProjects: (_parent: unknown, _args: unknown, context: AppContext) => {
    requireAdmin(context.admin);
    return getProjects(context.prisma, "ALL");
  },
};
