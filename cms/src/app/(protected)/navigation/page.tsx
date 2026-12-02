import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Monitor, Smartphone } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/coreui/card";
import { Icon } from "@/coreui/icon";
import { loadStudioData } from "@/lib/admin-data";

export const metadata: Metadata = { title: "Navigation" };

const pathByKey: Record<string, string> = {
  TOP: "top",
  ABOUT: "about",
  WORK: "work",
  EXPERTISE: "expertise",
  LAB: "lab",
  LIFE: "life",
  CONTACT: "contact",
};

export default async function NavigationPage() {
  const { portfolio } = await loadStudioData();

  return (
    <>
      <PageHeader
        eyebrow="Navigation"
        title="An index with"
        accentTitle="a clear rhythm."
        description="Desktop primary navigation follows selected sections. The mobile navigation always lists all seven chapters in page order."
      />

      <div className="grid gap-5 xl:grid-cols-2">
        <Card className="p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Icon icon={Monitor} size={16} />
            </span>
            <div>
              <p className="studio-eyebrow">Desktop</p>
              <h2 className="text-lg font-semibold tracking-[-0.03em]">
                Primary navigation
              </h2>
            </div>
          </div>
          <div className="mt-5 space-y-2">
            {portfolio.navigation.map((navigationItem, navigationIndex) => (
              <Link
                key={navigationItem.sectionKey}
                href={`/sections/${pathByKey[navigationItem.sectionKey]}`}
                className="group flex items-center gap-3 rounded-xl border border-line bg-base-100/55 px-3 py-3"
              >
                <span className="text-[0.6rem] font-extrabold text-muted">
                  {String(navigationIndex + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-sm font-bold">
                  {navigationItem.label}
                </span>
                <span className="text-[0.64rem] text-muted">
                  {navigationItem.href}
                </span>
                <Icon
                  icon={ArrowUpRight}
                  size={14}
                  className="text-muted group-hover:text-primary"
                />
              </Link>
            ))}
          </div>
        </Card>

        <Card className="p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary/10 text-secondary">
              <Icon icon={Smartphone} size={16} />
            </span>
            <div>
              <p className="studio-eyebrow">Mobile</p>
              <h2 className="text-lg font-semibold tracking-[-0.03em]">
                Full chapter index
              </h2>
            </div>
          </div>
          <div className="mt-5 space-y-2">
            {portfolio.sectionNavigation.map((navigationItem) => (
              <Link
                key={navigationItem.sectionKey}
                href={`/sections/${pathByKey[navigationItem.sectionKey]}`}
                className="group flex items-start gap-3 rounded-xl border border-line bg-base-100/55 px-3 py-3"
              >
                <span className="text-[0.6rem] font-extrabold text-primary">
                  {navigationItem.chapter}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold">
                    {navigationItem.label}
                  </span>
                  <span className="mt-0.5 block truncate text-[0.66rem] text-muted">
                    {navigationItem.description}
                  </span>
                </span>
                <Icon
                  icon={ArrowUpRight}
                  size={14}
                  className="mt-1 text-muted group-hover:text-primary"
                />
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
