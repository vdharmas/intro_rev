import {
  getAdminMedia,
  getCachedAdminPortfolio,
} from "@/lib/graphql-server";

export async function loadStudioData() {
  const [{ adminPortfolio }, mediaResult] = await Promise.all([
    getCachedAdminPortfolio(),
    getAdminMedia(),
  ]);

  return {
    portfolio: adminPortfolio,
    media: mediaResult.adminMediaAssets.items,
  };
}
