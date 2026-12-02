import type { LucideIcon } from "lucide-react";
import { joinClassNames } from "@/lib/styles";

interface IconProps {
  icon: LucideIcon;
  className?: string;
  size?: number;
  strokeWidth?: number;
  label?: string;
}

export function Icon({
  icon: IconComponent,
  className,
  size = 18,
  strokeWidth = 1.8,
  label,
}: IconProps) {
  return (
    <IconComponent
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={joinClassNames("shrink-0", className)}
      size={size}
      strokeWidth={strokeWidth}
    />
  );
}
