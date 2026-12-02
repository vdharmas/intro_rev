"use client";

import { useEffect, useRef, useState } from "react";
import {
  ExternalLink,
  Laptop,
  RefreshCw,
  Smartphone,
} from "lucide-react";
import type {
  PreviewChange,
  PreviewMessage,
  PreviewTarget,
} from "@portfolio/preview-contract";
import { isPreviewMessage } from "@portfolio/preview-contract";
import { createPreviewGrant } from "@/actions/media";
import { PreviewScope } from "@/graphql/generated/graphql";
import { Badge } from "@/coreui/badge";
import { Button } from "@/coreui/button";
import { Icon } from "@/coreui/icon";
import { joinClassNames } from "@/lib/styles";

interface PreviewPanelProps {
  change: PreviewChange | null;
  target: PreviewTarget;
  savedRevision: number;
  projectId?: string;
  savedSlug?: string;
}

type PreviewMode = "modified" | "saved";
type PreviewViewport = "desktop" | "mobile";

function buildPreviewUrl(
  appUrl: string,
  token: string,
  target: PreviewTarget,
  savedSlug?: string,
): string {
  const previewUrl = new URL("/preview", appUrl);
  previewUrl.searchParams.set("token", token);

  if (target.kind === "project") {
    previewUrl.searchParams.set("target", "project");
    previewUrl.searchParams.set("slug", savedSlug ?? target.slug);
  } else {
    previewUrl.searchParams.set("target", "home");

    if (target.sectionKey) {
      previewUrl.searchParams.set("section", target.sectionKey);
    }
  }

  return previewUrl.toString();
}

export function PreviewPanel({
  change,
  target,
  savedRevision,
  projectId,
  savedSlug,
}: PreviewPanelProps) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const [previewToken, setPreviewToken] = useState<string | null>(null);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mode, setMode] = useState<PreviewMode>("modified");
  const [viewport, setViewport] = useState<PreviewViewport>("desktop");
  const [isFrameReady, setIsFrameReady] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    let isCurrentRequest = true;

    createPreviewGrant({
      scope: PreviewScope.Portfolio,
    })
      .then((grant) => {
        if (isCurrentRequest) {
          setPreviewToken(grant.token);
        }
      })
      .catch((error) => {
        if (isCurrentRequest) {
          setPreviewError(
            error instanceof Error
              ? error.message
              : "The saved preview could not be prepared.",
          );
          setIsLoading(false);
        }
      });

    return () => {
      isCurrentRequest = false;
    };
  }, [projectId, savedRevision]);

  useEffect(() => {
    const handlePreviewMessage = (event: MessageEvent<unknown>) => {
      if (
        event.origin !== new URL(appUrl).origin ||
        event.source !== iframeRef.current?.contentWindow ||
        !isPreviewMessage(event.data)
      ) {
        return;
      }

      if (event.data.type === "ready") {
        setIsFrameReady(true);
        setIsLoading(false);
      }
    };

    window.addEventListener("message", handlePreviewMessage);

    return () => {
      window.removeEventListener("message", handlePreviewMessage);
    };
  }, [appUrl]);

  useEffect(() => {
    if (!isFrameReady || !iframeRef.current?.contentWindow) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      const message: PreviewMessage =
        mode === "modified" && change
          ? {
              channel: "portfolio-preview",
              version: 1,
              type: "update",
              change,
            }
          : {
              channel: "portfolio-preview",
              version: 1,
              type: "reset",
            };

      iframeRef.current?.contentWindow?.postMessage(message, appUrl);
    }, mode === "modified" ? 180 : 0);

    return () => window.clearTimeout(timeoutId);
  }, [appUrl, change, isFrameReady, mode]);

  const refreshPreview = () => {
    setIsFrameReady(false);
    setIsLoading(true);
    setPreviewToken(null);
    createPreviewGrant({
      scope: PreviewScope.Portfolio,
    })
      .then((grant) => setPreviewToken(grant.token))
      .catch((error) =>
        setPreviewError(
          error instanceof Error ? error.message : "Preview refresh failed.",
        ),
      );
  };

  return (
    <section aria-label="Live preview" className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-white/72 p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label="Preview version"
            className="flex rounded-full border border-line bg-base-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "modified"}
              onClick={() => setMode("modified")}
              className={joinClassNames(
                "rounded-full px-3 py-1.5 text-[0.66rem] font-bold transition-colors",
                mode === "modified"
                  ? "bg-primary text-white"
                  : "text-muted hover:text-ink",
              )}
            >
              Modified
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "saved"}
              onClick={() => setMode("saved")}
              className={joinClassNames(
                "rounded-full px-3 py-1.5 text-[0.66rem] font-bold transition-colors",
                mode === "saved"
                  ? "bg-ink text-canvas"
                  : "text-muted hover:text-ink",
              )}
            >
              Saved
            </button>
          </div>
          <Badge tone={mode === "modified" ? "warning" : "neutral"}>
            {mode === "modified" ? "Unsaved view" : "Last saved"}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-line bg-base-100 p-1">
            <button
              type="button"
              aria-label="Desktop preview"
              aria-pressed={viewport === "desktop"}
              onClick={() => setViewport("desktop")}
              className={joinClassNames(
                "flex h-7 w-8 items-center justify-center rounded-full",
                viewport === "desktop"
                  ? "bg-white text-primary shadow-sm"
                  : "text-muted",
              )}
            >
              <Icon icon={Laptop} size={14} />
            </button>
            <button
              type="button"
              aria-label="Mobile preview"
              aria-pressed={viewport === "mobile"}
              onClick={() => setViewport("mobile")}
              className={joinClassNames(
                "flex h-7 w-8 items-center justify-center rounded-full",
                viewport === "mobile"
                  ? "bg-white text-primary shadow-sm"
                  : "text-muted",
              )}
            >
              <Icon icon={Smartphone} size={14} />
            </button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={refreshPreview}
            aria-label="Refresh preview"
          >
            <Icon icon={RefreshCw} size={14} />
          </Button>
          <a
            href={appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted hover:text-primary"
            aria-label="Open public site in a new tab"
          >
            <Icon icon={ExternalLink} size={14} />
          </a>
        </div>
      </div>

      <div className="preview-frame p-2 sm:p-3">
        <div className="mb-2 flex h-5 items-center gap-1.5 px-2" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#f4d35e]" />
          <span className="h-2 w-2 rounded-full bg-[#68c988]" />
          <span className="h-2 w-2 rounded-full bg-[#4a7dff]" />
          <span className="ml-auto text-[0.56rem] font-bold uppercase tracking-[0.13em] text-muted">
            {mode === "modified"
              ? "Previewing current edits"
              : "Previewing last saved version"}
          </span>
        </div>

        <div
          className={joinClassNames(
            "mx-auto overflow-hidden rounded-[1.25rem] border border-line bg-white transition-[width] duration-300",
            viewport === "desktop" ? "w-full" : "w-[390px] max-w-full",
          )}
        >
          {previewError ? (
            <div className="flex min-h-[28rem] flex-col items-center justify-center px-6 text-center">
              <p className="text-sm font-semibold text-error">{previewError}</p>
              <Button
                variant="secondary"
                size="small"
                className="mt-4"
                onClick={refreshPreview}
              >
                Try again
              </Button>
            </div>
          ) : !previewToken ? (
            <div className="flex min-h-[28rem] items-center justify-center">
              <span className="loading loading-spinner loading-md text-primary" />
            </div>
          ) : (
            <div className="relative">
              {isLoading ? (
                <div className="absolute inset-x-0 top-0 z-10 flex h-1 overflow-hidden bg-base-200">
                  <span className="spectrum-fill h-full w-1/2 animate-pulse" />
                </div>
              ) : null}
              <iframe
                ref={iframeRef}
                key={`${previewToken}-${savedRevision}`}
                src={buildPreviewUrl(appUrl, previewToken, target, savedSlug)}
                title="Portfolio live preview"
                className="h-[36rem] w-full bg-white sm:h-[44rem] xl:h-[52rem]"
                sandbox="allow-scripts allow-same-origin"
                onLoad={() => setIsLoading(false)}
              />
            </div>
          )}
        </div>
      </div>

      <p className="px-2 text-[0.68rem] leading-5 text-muted">
        Modified renders current form values without saving them. Saved renders
        the last stored draft or published version. Preview links expire after 15
        minutes.
      </p>
    </section>
  );
}
