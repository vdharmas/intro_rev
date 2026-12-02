import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  aside?: ReactNode;
  accentTitle?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  aside,
  accentTitle,
}: PageHeaderProps) {
  return (
    <header className="relative mb-8 overflow-hidden rounded-[1.75rem] border border-line/80 bg-white/65 px-5 py-7 sm:px-8 lg:py-9">
      <div
        aria-hidden="true"
        className="spectrum-fill absolute -right-16 -top-24 h-56 w-56 rounded-full opacity-20 blur-3xl"
      />
      <div className="relative flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
        <div>
          <p className="studio-eyebrow">{eyebrow}</p>
          <h1 className="studio-heading mt-3 max-w-4xl">
            {title}{" "}
            {accentTitle ? (
              <span className="editorial-serif text-primary">{accentTitle}</span>
            ) : null}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">
            {description}
          </p>
        </div>
        {(actions || aside) && (
          <div className="flex flex-wrap items-center gap-3">
            {aside}
            {actions}
          </div>
        )}
      </div>
    </header>
  );
}
