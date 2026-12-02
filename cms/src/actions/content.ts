"use server";

import { revalidatePath } from "next/cache";
import type {
  CreateExperimentInput,
  CreateHobbyInput,
  CreateProjectInput,
  CreateTechnologyGroupInput,
  UpdateExperimentInput,
  UpdateHobbyInput,
  UpdateProfileInput,
  UpdateProjectInput,
  UpdateSectionInput,
  UpdateSiteSettingsInput,
} from "@/graphql/generated/graphql";
import type { SectionKey } from "@/graphql/generated/graphql";
import { createAdminSdk } from "@/lib/graphql-server";

function refreshAdmin() {
  revalidatePath("/", "layout");
}

export async function saveProfile(input: UpdateProfileInput) {
  const sdk = await createAdminSdk();
  const result = await sdk.UpdateProfile({ input });
  refreshAdmin();
  return result.updateProfile;
}

export async function saveSiteSettings(input: UpdateSiteSettingsInput) {
  const sdk = await createAdminSdk();
  const result = await sdk.UpdateSiteSettings({ input });
  refreshAdmin();
  return result.updateSiteSettings;
}

export async function saveSection(key: SectionKey, input: UpdateSectionInput) {
  const sdk = await createAdminSdk();
  const result = await sdk.UpdateSection({ key, input });
  refreshAdmin();
  return result.updateSection;
}

export async function createProject(input: CreateProjectInput) {
  const sdk = await createAdminSdk();
  const result = await sdk.CreateProject({ input });
  refreshAdmin();
  return result.createProject;
}

export async function saveProject(input: UpdateProjectInput) {
  const sdk = await createAdminSdk();
  const result = await sdk.UpdateProject({ input });
  refreshAdmin();
  return result.updateProject;
}

export async function setProjectPublished(id: string, isPublished: boolean) {
  const sdk = await createAdminSdk();
  refreshAdmin();

  if (isPublished) {
    const result = await sdk.PublishProject({ id });
    return result.publishProject;
  }

  const result = await sdk.UnpublishProject({ id });
  return result.unpublishProject;
}

export async function removeProject(id: string) {
  const sdk = await createAdminSdk();
  const result = await sdk.DeleteProject({ id });
  refreshAdmin();
  return result.deleteProject;
}

export async function createExperiment(input: CreateExperimentInput) {
  const sdk = await createAdminSdk();
  const result = await sdk.CreateExperiment({ input });
  refreshAdmin();
  return result.createExperiment;
}

export async function saveExperiment(input: UpdateExperimentInput) {
  const sdk = await createAdminSdk();
  const result = await sdk.UpdateExperiment({ input });
  refreshAdmin();
  return result.updateExperiment;
}

export async function setExperimentPublished(
  id: string,
  isPublished: boolean,
) {
  const sdk = await createAdminSdk();
  refreshAdmin();

  if (isPublished) {
    const result = await sdk.PublishExperiment({ id });
    return result.publishExperiment;
  }

  const result = await sdk.UnpublishExperiment({ id });
  return result.unpublishExperiment;
}

export async function removeExperiment(id: string) {
  const sdk = await createAdminSdk();
  const result = await sdk.DeleteExperiment({ id });
  refreshAdmin();
  return result.deleteExperiment;
}

export async function createTechnologyGroup(
  input: CreateTechnologyGroupInput,
) {
  const sdk = await createAdminSdk();
  const result = await sdk.CreateTechnologyGroup({ input });
  refreshAdmin();
  return result.createTechnologyGroup;
}

export async function saveTechnologyGroup(
  input: import("@/graphql/generated/graphql").UpdateTechnologyGroupInput,
) {
  const sdk = await createAdminSdk();
  const result = await sdk.UpdateTechnologyGroup({ input });
  refreshAdmin();
  return result.updateTechnologyGroup;
}

export async function setTechnologyGroupPublished(
  id: string,
  isPublished: boolean,
) {
  const sdk = await createAdminSdk();
  refreshAdmin();

  if (isPublished) {
    const result = await sdk.PublishTechnologyGroup({ id });
    return result.publishTechnologyGroup;
  }

  const result = await sdk.UnpublishTechnologyGroup({ id });
  return result.unpublishTechnologyGroup;
}

export async function removeTechnologyGroup(id: string) {
  const sdk = await createAdminSdk();
  const result = await sdk.DeleteTechnologyGroup({ id });
  refreshAdmin();
  return result.deleteTechnologyGroup;
}

export async function createHobby(input: CreateHobbyInput) {
  const sdk = await createAdminSdk();
  const result = await sdk.CreateHobby({ input });
  refreshAdmin();
  return result.createHobby;
}

export async function saveHobby(input: UpdateHobbyInput) {
  const sdk = await createAdminSdk();
  const result = await sdk.UpdateHobby({ input });
  refreshAdmin();
  return result.updateHobby;
}

export async function setHobbyPublished(id: string, isPublished: boolean) {
  const sdk = await createAdminSdk();
  refreshAdmin();

  if (isPublished) {
    const result = await sdk.PublishHobby({ id });
    return result.publishHobby;
  }

  const result = await sdk.UnpublishHobby({ id });
  return result.unpublishHobby;
}

export async function removeHobby(id: string) {
  const sdk = await createAdminSdk();
  const result = await sdk.DeleteHobby({ id });
  refreshAdmin();
  return result.deleteHobby;
}
