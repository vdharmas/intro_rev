import { redirect } from "next/navigation";
import { AdminShell } from "@/components/layout/admin-shell";
import { createAdminSdk } from "@/lib/graphql-server";

export const dynamic = "force-dynamic";

export default async function ProtectedLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  let email = "Studio administrator";

  try {
    const sdk = await createAdminSdk();
    const result = await sdk.Me();

    if (!result.me) {
      redirect("/login");
    }

    email = result.me.email;
  } catch (error) {
    if (
      error instanceof Error &&
      (error.message === "NEXT_REDIRECT" ||
        error.message.includes("NEXT_REDIRECT"))
    ) {
      throw error;
    }

    redirect("/login");
  }

  return <AdminShell email={email}>{children}</AdminShell>;
}
