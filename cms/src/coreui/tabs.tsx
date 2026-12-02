import type { ReactNode } from "react";
import { joinClassNames } from "@/lib/styles";

export interface TabItem {
  id: string;
  label: string;
  icon?: ReactNode;
}

interface TabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  label: string;
  className?: string;
}

export function Tabs({
  items,
  activeId,
  onChange,
  label,
  className,
}: TabsProps) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className={joinClassNames(
        "inline-flex flex-wrap gap-1 rounded-full border border-line bg-white/75 p-1.5",
        className,
      )}
    >
      {items.map((item) => {
        const isActive = item.id === activeId;

        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className={joinClassNames(
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.7rem] font-bold transition-all duration-200",
              isActive
                ? "bg-neutral text-neutral-content shadow-sm"
                : "text-muted hover:bg-ink/5 hover:text-ink",
            )}
          >
            {item.icon}
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
