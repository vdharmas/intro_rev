import { cache } from "react";
import { GraphQLClient } from "graphql-request";
import {
  getSdk,
  type AdminPortfolioQuery,
  type MediaFieldsFragment,
} from "@/graphql/generated/graphql";
import { getSessionToken } from "@/lib/session";

const apiUrl = process.env.API_URL ?? "http://localhost:4000/graphql";

export function createGraphqlClient(token?: string) {
  return new GraphQLClient(apiUrl, {
    headers: token ? { authorization: `Bearer ${token}` } : {},
  });
}

export async function createAdminSdk() {
  const token = await getSessionToken();

  if (!token) {
    throw new Error("UNAUTHENTICATED");
  }

  return getSdk(createGraphqlClient(token));
}

export async function getAdminPortfolio(): Promise<AdminPortfolioQuery> {
  const sdk = await createAdminSdk();
  return sdk.AdminPortfolio();
}

export const getCachedAdminPortfolio = cache(getAdminPortfolio);

export async function getAdminMedia(search?: string) {
  const sdk = await createAdminSdk();
  return sdk.AdminMediaAssets({ search, first: 100, offset: 0 });
}

export type MediaRecord = MediaFieldsFragment;
