import { Plus } from "lucide-react";
import {
  CollectionBrowser,
  type CollectionBrowserItem,
} from "@/components/collection/collection-browser";
import { PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/coreui/button";
import { Icon } from "@/coreui/icon";
import type { ReorderableCollection } from "@/actions/reorder";

interface CollectionPageProps {
  eyebrow: string;
  title: string;
  accentTitle: string;
  description: string;
  createHref: string;
  createLabel: string;
  items: CollectionBrowserItem[];
  emptyTitle: string;
  emptyDescription: string;
  searchPlaceholder: string;
  collection: ReorderableCollection;
}

export function CollectionPage({
  eyebrow,
  title,
  accentTitle,
  description,
  createHref,
  createLabel,
  items,
  emptyTitle,
  emptyDescription,
  searchPlaceholder,
  collection,
}: CollectionPageProps) {
  return (
    <>
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        accentTitle={accentTitle}
        description={description}
        actions={
          <ButtonLink href={createHref}>
            <Icon icon={Plus} size={15} />
            {createLabel}
          </ButtonLink>
        }
      />
      <CollectionBrowser
        items={items}
        emptyTitle={emptyTitle}
        emptyDescription={emptyDescription}
        searchPlaceholder={searchPlaceholder}
        collection={collection}
      />
    </>
  );
}
