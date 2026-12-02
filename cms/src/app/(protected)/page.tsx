import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  CircleDashed,
  ImageIcon,
  Layers3,
  Sparkles,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/coreui/badge";
import { Card } from "@/coreui/card";
import { Icon } from "@/coreui/icon";
import { getCachedAdminPortfolio } from "@/lib/graphql-server";

function formatUpdatedDate(updatedAt: string): string {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(updatedAt));
}

export default async function DashboardPage() {
  const { adminPortfolio } = await getCachedAdminPortfolio();
  const publishedProjects = adminPortfolio.projects.filter(
    (project) => project.status === "PUBLISHED",
  );
  const draftProjects = adminPortfolio.projects.filter(
    (project) => project.status === "DRAFT",
  );
  const publishedExperiments = adminPortfolio.experiments.filter(
    (experiment) => experiment.status === "PUBLISHED",
  );

  const recentContent = [
    ...adminPortfolio.projects.map((project) => ({
      id: project.id,
      title: project.title,
      type: "Project",
      href: `/projects/${project.id}`,
      updatedAt: project.updatedAt,
      status: project.status,
    })),
    ...adminPortfolio.experiments.map((experiment) => ({
      id: experiment.id,
      title: experiment.title,
      type: "Creative Lab",
      href: `/experiments/${experiment.id}`,
      updatedAt: experiment.updatedAt,
      status: experiment.status,
    })),
    ...adminPortfolio.hobbies.map((hobby) => ({
      id: hobby.id,
      title: hobby.title,
      type: "Beyond the screen",
      href: `/hobbies/${hobby.id}`,
      updatedAt: hobby.updatedAt,
      status: hobby.status,
    })),
  ]
    .sort(
      (firstItem, secondItem) =>
        new Date(secondItem.updatedAt).getTime() -
        new Date(firstItem.updatedAt).getTime(),
    )
    .slice(0, 5);

  return (
    <>
      <PageHeader
        eyebrow="Portfolio overview"
        title="Everything considered,"
        accentTitle="in one room."
        description="The studio is ready. Review what is live, finish a draft, or shape the next chapter of the portfolio."
        actions={
          <Link
            href="/projects/new"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-[0.7rem] font-bold text-white transition-transform hover:-translate-y-0.5"
          >
            New project
            <Icon icon={ArrowUpRight} size={15} />
          </Link>
        }
      />

      <section
        aria-label="Content summary"
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"
      >
        <Card
          className="relative min-h-44 overflow-hidden border-neutral bg-[#18211c] p-6 text-white md:col-span-2"
          style={{ color: "#f7f8f3" }}
        >
          <div
            aria-hidden="true"
            className="spectrum-fill absolute -bottom-20 -right-12 h-60 w-60 rounded-full opacity-90 blur-[1px]"
          />
          <div className="relative z-10 flex h-full flex-col justify-between gap-10">
            <div className="flex items-start justify-between">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.15em] text-white/65">
                Public collection
              </p>
              <span className="rounded-full border border-white/25 px-3 py-1 text-[0.58rem] font-bold uppercase tracking-[0.1em] text-white">
                Site pulse
              </span>
            </div>
            <div>
              <p className="text-6xl font-medium tracking-[-0.07em] text-white">
                {publishedProjects.length}
              </p>
              <p className="mt-2 max-w-xs text-sm leading-6 text-white/75">
                published projects carrying the current body of work.
              </p>
            </div>
          </div>
        </Card>

        <Card className="flex min-h-44 flex-col justify-between p-6">
          <div className="flex items-start justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Icon icon={CircleDashed} size={18} />
            </span>
            <Badge tone="warning">In progress</Badge>
          </div>
          <div>
            <p className="text-4xl font-semibold tracking-[-0.055em]">
              {draftProjects.length}
            </p>
            <p className="mt-1 text-sm text-muted">project drafts</p>
          </div>
        </Card>

        <Card className="flex min-h-44 flex-col justify-between p-6">
          <div className="flex items-start justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10 text-secondary">
              <Icon icon={CheckCircle2} size={18} />
            </span>
            <span className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-muted">
              Live
            </span>
          </div>
          <div>
            <p className="text-4xl font-semibold tracking-[-0.055em]">
              {publishedExperiments.length}
            </p>
            <p className="mt-1 text-sm text-muted">published experiments</p>
          </div>
        </Card>
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        <Card className="p-5 sm:p-7">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="studio-eyebrow">Recently touched</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em]">
                The latest edits
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-[0.66rem] font-bold text-primary hover:underline"
            >
              Browse content
            </Link>
          </div>

          <div className="mt-6 divide-y divide-line/70">
            {recentContent.map((contentItem, contentIndex) => (
              <Link
                key={`${contentItem.type}-${contentItem.id}`}
                href={contentItem.href}
                className="group flex items-center gap-4 py-4 first:pt-0 last:pb-0"
              >
                <span className="w-6 text-[0.6rem] font-extrabold text-muted/60">
                  {String(contentIndex + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold tracking-[-0.02em] transition-colors group-hover:text-primary">
                    {contentItem.title}
                  </p>
                  <p className="mt-0.5 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-muted">
                    {contentItem.type} · {formatUpdatedDate(contentItem.updatedAt)}
                  </p>
                </div>
                <Badge
                  tone={
                    contentItem.status === "PUBLISHED" ? "published" : "draft"
                  }
                >
                  {contentItem.status === "PUBLISHED" ? "Live" : "Draft"}
                </Badge>
                <Icon
                  icon={ArrowUpRight}
                  size={15}
                  className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                />
              </Link>
            ))}
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-6">
            <p className="studio-eyebrow">Quick edit</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                { href: "/profile", label: "Profile", icon: Sparkles },
                {
                  href: "/sections",
                  label: "Page copy",
                  icon: Layers3,
                },
                {
                  href: "/media",
                  label: "Media",
                  icon: ImageIcon,
                },
                {
                  href: "/projects",
                  label: "Work",
                  icon: BriefcaseBusiness,
                },
              ].map((quickAction) => (
                <Link
                  key={quickAction.href}
                  href={quickAction.href}
                  className="group rounded-[1.15rem] border border-line bg-base-100/65 p-4 transition-colors hover:border-primary/25 hover:bg-white"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-base-200 text-muted transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                    <Icon icon={quickAction.icon} size={15} />
                  </span>
                  <span className="mt-3 block text-xs font-bold">
                    {quickAction.label}
                  </span>
                </Link>
              ))}
            </div>
          </Card>

          <Card className="overflow-hidden p-0">
            <div className="spectrum-fill h-2" />
            <div className="p-6">
              <p className="studio-eyebrow">Publishing note</p>
              <p className="mt-3 text-sm leading-6 text-muted">
                Drafts stay private until published. Saving a live entry updates
                the public site after cache revalidation.
              </p>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
