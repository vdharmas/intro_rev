import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, EyeOff, Navigation } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/coreui/badge";
import { Card } from "@/coreui/card";
import { Icon } from "@/coreui/icon";
import { loadStudioData } from "@/lib/admin-data";

export const metadata: Metadata = { title: "Pages and sections" };

const sectionKeyPaths: Record<string, string> = {
  TOP: "top",
  ABOUT: "about",
  WORK: "work",
  EXPERTISE: "expertise",
  LAB: "lab",
  LIFE: "life",
  CONTACT: "contact",
};

export default async function SectionsPage() {
  const { portfolio } = await loadStudioData();

  return (
    <>
      <PageHeader
        eyebrow="Pages & sections"
        title="One page, seven"
        accentTitle="considered chapters."
        description="The page structure stays fixed so navigation and accessibility remain reliable. Every heading, description, label, and section action is editable."
      />

      <div className="grid gap-3">
        {portfolio.sections.map((section) => (
          <Link
            key={section.key}
            href={`/sections/${sectionKeyPaths[section.key]}`}
            className="group grid gap-4 rounded-[1.4rem] border border-line bg-white/72 p-4 transition-all hover:-translate-y-0.5 hover:border-primary/25 hover:bg-white sm:grid-cols-[auto_1fr_auto] sm:items-center"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-[1.1rem] bg-base-200 text-lg font-semibold tracking-[-0.04em] text-primary">
              {section.chapter}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold tracking-[-0.03em]">
                  {section.navigationLabel}
                </h2>
                <Badge tone={section.showInPrimaryNav ? "published" : "neutral"}>
                  {section.showInPrimaryNav ? "Desktop nav" : "Mobile only"}
                </Badge>
              </div>
              <p className="mt-1 text-[0.78rem] leading-5 text-muted">
                {section.title || "No heading yet"}{" "}
                {section.accentTitle ? (
                  <span className="editorial-serif">{section.accentTitle}</span>
                ) : null}
              </p>
              <p className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-muted/70">
                {section.navigationDescription}
              </p>
            </div>
            <div className="flex items-center gap-2 justify-self-end">
              {section.showInPrimaryNav ? (
                <Icon icon={Navigation} size={14} className="text-secondary" />
              ) : (
                <Icon icon={EyeOff} size={14} className="text-muted" />
              )}
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                <Icon icon={ArrowUpRight} size={15} />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <Card className="mt-5 p-5">
        <p className="text-sm leading-6 text-muted">
          Section keys and page order are structural. Adding an eighth section
          requires a frontend change so the design, anchor navigation, and
          accessibility rules can be updated together.
        </p>
      </Card>
    </>
  );
}
