import type { Metadata } from "next";
import { ProfileForm } from "@/components/profile/profile-form";
import { loadStudioData } from "@/lib/admin-data";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage() {
  const { portfolio, media } = await loadStudioData();
  return <ProfileForm profile={portfolio.profile} media={media} />;
}
