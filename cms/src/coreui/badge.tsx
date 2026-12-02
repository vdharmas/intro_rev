import type { HTMLAttributes, ReactNode } from "react";
import { joinClassNames } from "@/lib/styles";

type BadgeTone = "neutral" | "draft" | "published" | "warning" | "danger";

const toneClassNames: Record<BadgeTone, string> = {
  neutral: "border-line bg-base-200 text-muted",
  draft: "border-warning/20 bg-warning/10 text-warning",
  published: "border-secondary/20 bg-secondary/10 text-secondary",
  warning: "border-accent/40 bg-accent/20 text-ink",
  danger: "border-error/20 bg-error/10 text-error",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  tone?: BadgeTone;
}

export function Badge({
  children,
  className,
  tone = "neutral",
  ...restProps
}: BadgeProps) {
  return (
    <span
      className={joinClassNames(
        "badge h-auto rounded-full border px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.09em]",
        toneClassNames[tone],
        className,
      )}
      {...restProps}
    >
      {children}
    </span>
  );
}
