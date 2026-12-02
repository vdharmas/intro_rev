"use client";

import {
  useEffect,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Eye,
  FileText,
  LoaderCircle,
  Save,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import type { PreviewChange, PreviewTarget } from "@portfolio/preview-contract";
import { PreviewPanel } from "@/components/preview/preview-panel";
import { Badge } from "@/coreui/badge";
import { Button } from "@/coreui/button";
import { Tabs } from "@/coreui/tabs";
import { Icon } from "@/coreui/icon";
import { joinClassNames } from "@/lib/styles";

interface EditorShellProps {
  backHref: string;
  backLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  status?: "DRAFT" | "PUBLISHED";
  content: ReactNode;
  settings: ReactNode;
  isDirty: boolean;
  isSaving: boolean;
  errorMessage: string | null;
  lastSavedAt?: string;
  onSave: () => Promise<void>;
  previewChange: PreviewChange | null;
  previewTarget: PreviewTarget;
  savedRevision: number;
  projectId?: string;
  savedSlug?: string;
  onTogglePublished?: () => Promise<void>;
  onDelete?: () => Promise<void>;
}

type EditorTab = "content" | "settings" | "preview";

export function EditorShell({
  backHref,
  backLabel,
  eyebrow,
  title,
  description,
  status,
  content,
  settings,
  isDirty,
  isSaving,
  errorMessage,
  lastSavedAt,
  onSave,
  previewChange,
  previewTarget,
  savedRevision,
  projectId,
  savedSlug,
  onTogglePublished,
  onDelete,
}: EditorShellProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>("content");
  const [isPublishing, setIsPublishing] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    const warnBeforeLeaving = (event: BeforeUnloadEvent) => {
      if (!isDirty) {
        return;
      }

      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", warnBeforeLeaving);
    return () => window.removeEventListener("beforeunload", warnBeforeLeaving);
  }, [isDirty]);

  const handleSave = async () => {
    setLocalError(null);

    try {
      await onSave();
    } catch (error) {
      setLocalError(
        error instanceof Error ? error.message : "The changes could not be saved.",
      );
    }
  };

  const handleTogglePublished = async () => {
    if (!onTogglePublished) {
      return;
    }

    setIsPublishing(true);
    setLocalError(null);

    try {
      await onTogglePublished();
    } catch (error) {
      setLocalError(
        error instanceof Error
          ? error.message
          : "The publication status could not be changed.",
      );
    } finally {
      setIsPublishing(false);
    }
  };

  const handleDelete = async () => {
    if (
      !onDelete ||
      !window.confirm(
        "Delete this content permanently? This cannot be undone.",
      )
    ) {
      return;
    }

    setLocalError(null);

    try {
      await onDelete();
    } catch (error) {
      setLocalError(
        error instanceof Error ? error.message : "The content could not be deleted.",
      );
    }
  };

  return (
    <div>
      <Link
        href={backHref}
        className="mb-5 inline-flex items-center gap-2 text-[0.68rem] font-bold text-muted transition-colors hover:text-primary"
      >
        <Icon icon={ArrowLeft} size={14} />
        {backLabel}
      </Link>

      <header className="relative mb-6 overflow-hidden rounded-[1.75rem] border border-line/80 bg-white/70 px-5 py-6 sm:px-7">
        <div
          aria-hidden="true"
          className="spectrum-fill absolute -right-16 -top-24 h-52 w-52 rounded-full opacity-20 blur-3xl"
        />
        <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="studio-eyebrow">{eyebrow}</p>
              {status ? (
                <Badge tone={status === "PUBLISHED" ? "published" : "draft"}>
                  {status === "PUBLISHED" ? "Published" : "Draft"}
                </Badge>
              ) : null}
              {isDirty ? <Badge tone="warning">Unsaved changes</Badge> : null}
            </div>
            <h1 className="mt-3 max-w-4xl text-[clamp(2rem,4vw,3.7rem)] font-semibold leading-[0.96] tracking-[-0.055em]">
              {title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onTogglePublished ? (
              <Button
                variant="secondary"
                size="small"
                onClick={handleTogglePublished}
                disabled={isPublishing || isDirty}
                title={
                  isDirty
                    ? "Save changes before changing publication status."
                    : undefined
                }
              >
                {isPublishing ? "Updating…" : status === "PUBLISHED" ? "Unpublish" : "Publish"}
              </Button>
            ) : null}
            {onDelete ? (
              <Button
                variant="ghost"
                size="icon"
                onClick={handleDelete}
                aria-label="Delete content"
                className="text-error hover:bg-error/10 hover:text-error"
              >
                <Icon icon={Trash2} size={15} />
              </Button>
            ) : null}
          </div>
        </div>
      </header>

      <div className="sticky top-2 z-20 mb-5 flex flex-col gap-3 rounded-full border border-line/80 bg-canvas/88 p-2 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
        <Tabs
          label="Editor sections"
          activeId={activeTab}
          onChange={(tabId) => setActiveTab(tabId as EditorTab)}
          items={[
            {
              id: "content",
              label: "Content",
              icon: <Icon icon={FileText} size={13} />,
            },
            {
              id: "settings",
              label: "Settings",
              icon: <Icon icon={SlidersHorizontal} size={13} />,
            },
            {
              id: "preview",
              label: "Preview",
              icon: <Icon icon={Eye} size={13} />,
            },
          ]}
        />

        <div className="flex items-center justify-between gap-3 px-2 sm:justify-end">
          <span
            aria-live="polite"
            className={joinClassNames(
              "text-[0.65rem] font-semibold",
              localError || errorMessage ? "text-error" : "text-muted",
            )}
          >
            {localError ??
              errorMessage ??
              (isDirty
                ? "Changes are not saved"
                : lastSavedAt
                  ? `Saved ${new Date(lastSavedAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}`
                  : "Ready")}
          </span>
          <Button
            onClick={handleSave}
            disabled={isSaving || !isDirty}
            size="small"
          >
            {isSaving ? (
              <LoaderCircle className="animate-spin" size={14} />
            ) : (
              <Icon icon={Save} size={14} />
            )}
            {isSaving ? "Saving…" : "Save changes"}
          </Button>
        </div>
      </div>

      <div
        role="tabpanel"
        id={`editor-panel-${activeTab}`}
        aria-label={`${activeTab} editor panel`}
      >
        {activeTab === "content" ? content : null}
        {activeTab === "settings" ? settings : null}
        {activeTab === "preview" ? (
          <PreviewPanel
            key={`preview-${savedRevision}`}
            change={previewChange}
            target={previewTarget}
            savedRevision={savedRevision}
            projectId={projectId}
            savedSlug={savedSlug}
          />
        ) : null}
      </div>

      <div className="mt-7 flex justify-end">
        <Button onClick={handleSave} disabled={isSaving || !isDirty}>
          {isSaving ? (
            <LoaderCircle className="animate-spin" size={15} />
          ) : (
            <Icon icon={Save} size={15} />
          )}
          {isSaving ? "Saving changes…" : "Save changes"}
        </Button>
      </div>
    </div>
  );
}
