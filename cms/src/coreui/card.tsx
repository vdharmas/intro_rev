import type { HTMLAttributes, ReactNode } from "react";
import { joinClassNames } from "@/lib/styles";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Card({ children, className, ...restProps }: CardProps) {
  return (
    <div className={joinClassNames("studio-panel", className)} {...restProps}>
      {children}
    </div>
  );
}
