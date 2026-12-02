import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { joinClassNames } from "@/lib/styles";

interface MediaFrameProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  aspectRatio?: CSSProperties["aspectRatio"];
}

export function MediaFrame({
  children,
  aspectRatio = "4 / 3",
  className,
  style,
  ...restProps
}: MediaFrameProps) {
  return (
    <div
      className={joinClassNames("relative overflow-hidden bg-base-200", className)}
      style={{ aspectRatio, ...style }}
      {...restProps}
    >
      {children}
    </div>
  );
}
