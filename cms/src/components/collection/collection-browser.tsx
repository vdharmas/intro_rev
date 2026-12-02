"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, ArrowUpRight, Search } from "lucide-react";
import {
  moveCollectionItem,
  type ReorderableCollection,
} from "@/actions/reorder";
import { Badge } from "@/coreui/badge";
import { ButtonLink } from "@/coreui/button";
import { EmptyState } from "@/coreui/empty-state";
import { Input } from "@/coreui/field";
import { Icon } from "@/coreui/icon";
import { joinClassNames } from "@/lib/styles";

export interface CollectionBrowserItem {
  id: string;
  title: string;
  description: string;
  meta: string;
  status: "DRAFT" | "PUBLISHED";
  editHref: string;
  imageUrl?: string;
}

interface CollectionBrowserProps {
  items: CollectionBrowserItem[];
  emptyTitle: string;
  emptyDescription: string;
  createHref?: string;
  createLabel?: string;
  searchPlaceholder: string;
  collection?: ReorderableCollection;
}

type CollectionFilter = "ALL" | "PUBLISHED" | "DRAFT";

const filterOptions: Array<{ id: CollectionFilter; label: string }> = [
  { id: "ALL", label: "Everything" },
  { id: "PUBLISHED", label: "Published" },
  { id: "DRAFT", label: "Drafts" },
];

export function CollectionBrowser({
  items,
  emptyTitle,
  emptyDescription,
  createHref,
  createLabel,
  searchPlaceholder,
  collection = "projects",
}: CollectionBrowserProps) {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<CollectionFilter>("ALL");
  const [searchValue, setSearchValue] = useState("");
  const [movingItemId, setMovingItemId] = useState<string | null>(null);

  const moveItem = async (
    itemId: string,
    direction: "up" | "down",
  ) => {
    setMovingItemId(itemId);
    try {
      await moveCollectionItem(collection, itemId, direction);
      router.refresh();
    } finally {
      setMovingItemId(null);
    }
  };

  const filteredItems = useMemo(() => {
    const normalizedSearch = searchValue.trim().toLowerCase();

    return items.filter((item) => {
      const matchesStatus =
        activeFilter === "ALL" || item.status === activeFilter;
      const matchesSearch =
        !normalizedSearch ||
        `${item.title} ${item.description} ${item.meta}`
          .toLowerCase()
          .includes(normalizedSearch);

      return matchesStatus && matchesSearch;
    });
  }, [activeFilter, items, searchValue]);

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter content by publication status"
          className="flex flex-wrap gap-1 rounded-full border border-line bg-white/75 p-1.5"
        >
          {filterOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === option.id}
              onClick={() => setActiveFilter(option.id)}
              className={joinClassNames(
                "rounded-full px-4 py-2 text-[0.68rem] font-bold transition-colors",
                activeFilter === option.id
                  ? "bg-ink text-canvas"
                  : "text-muted hover:bg-ink/5 hover:text-ink",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <label className="relative w-full sm:max-w-xs">
          <span className="sr-only">Search content</span>
          <Icon
            icon={Search}
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          />
          <Input
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder={searchPlaceholder}
            className="h-10 rounded-full bg-white/75 pl-10"
          />
        </label>
      </div>

      {filteredItems.length === 0 ? (
        <EmptyState
          title={items.length === 0 ? emptyTitle : "Nothing matches that view"}
          description={
            items.length === 0
              ? emptyDescription
              : "Try another search or publication filter."
          }
          action={
            createHref && createLabel ? (
              <ButtonLink href={createHref}>{createLabel}</ButtonLink>
            ) : undefined
          }
        />
      ) : (
        <div className="space-y-3">
          {filteredItems.map((item, itemIndex) => (
            <div
              key={item.id}
              className="group relative grid items-center gap-4 rounded-[1.4rem] border border-line/80 bg-white/72 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:bg-white hover:shadow-[0_12px_35px_rgba(39,58,46,0.06)] sm:grid-cols-[auto_1fr_auto] sm:p-4"
            >
              <div className="flex items-center gap-3">
                <span className="w-5 text-center text-[0.6rem] font-extrabold text-muted/60">
                  {String(itemIndex + 1).padStart(2, "0")}
                </span>
                {item.imageUrl ? (
                  <Image
                    src={item.imageUrl}
                    alt=""
                    width={72}
                    height={72}
                    className="h-16 w-16 rounded-[1.1rem] object-cover sm:h-[4.5rem] sm:w-[4.5rem]"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-16 w-16 items-center justify-center rounded-[1.1rem] bg-base-200 text-sm font-extrabold text-primary sm:h-[4.5rem] sm:w-[4.5rem]"
                  >
                    {item.title.slice(0, 2).toUpperCase()}
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={item.editHref}
                    className="truncate text-[1.02rem] font-semibold tracking-[-0.025em] after:absolute after:inset-0 after:rounded-[1.4rem] after:content-['']"
                  >
                    {item.title}
                  </Link>
                  <Badge tone={item.status === "PUBLISHED" ? "published" : "draft"}>
                    {item.status === "PUBLISHED" ? "Published" : "Draft"}
                  </Badge>
                </div>
                <p className="line-clamp-2 mt-1 max-w-3xl text-[0.78rem] leading-5 text-muted">
                  {item.description}
                </p>
                <p className="mt-1.5 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-muted/75">
                  {item.meta}
                </p>
              </div>

              <div className="pointer-events-none relative z-10 flex items-center justify-self-end gap-2">
                <div className="pointer-events-auto flex items-center gap-1">
                  <button
                    type="button"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-line bg-white text-muted hover:border-primary hover:text-primary disabled:opacity-30"
                    aria-label={`Move ${item.title} up`}
                    disabled={itemIndex === 0 || movingItemId === item.id}
                    onClick={() => moveItem(item.id, "up")}
                  >
                    <Icon icon={ArrowUp} size={12} />
                  </button>
                  <button
                    type="button"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-line bg-white text-muted hover:border-primary hover:text-primary disabled:opacity-30"
                    aria-label={`Move ${item.title} down`}
                    disabled={
                      itemIndex === filteredItems.length - 1 ||
                      movingItemId === item.id
                    }
                    onClick={() => moveItem(item.id, "down")}
                  >
                    <Icon icon={ArrowDown} size={12} />
                  </button>
                </div>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white"
                >
                  <Icon icon={ArrowUpRight} size={15} />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
