import type { Metadata } from "next";
import { SiteSettingsForm } from "@/components/seo/site-settings-form";
import { loadStudioData } from "@/lib/admin-data";

export const metadata: Metadata = { title: "Site and SEO" };

export default async function SeoPage() {
  const { portfolio } = await loadStudioData();
  return (
    <SiteSettingsForm
      site={{
        ...portfolio.site,
        updatedAt: portfolio.site.updatedAt,
      }}
    />
  );
}
