"use client";

import { useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud } from "lucide-react";
import { beginMediaUpload, completeMediaUpload } from "@/actions/media";
import { Button } from "@/coreui/button";
import { Field, Input } from "@/coreui/field";
import { Icon } from "@/coreui/icon";

const acceptedImageTypes = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const maximumUploadBytes = 15 * 1024 * 1024;

export function MediaUploader() {
  const router = useRouter();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [altText, setAltText] = useState("");
  const [creator, setCreator] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [license, setLicense] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setSelectedFile(file);
    setErrorMessage(null);

    if (file && !acceptedImageTypes.includes(file.type)) {
      setErrorMessage("Use a JPEG, PNG, WebP, or AVIF image.");
      setSelectedFile(null);
    }

    if (file && file.size > maximumUploadBytes) {
      setErrorMessage("Images must be 15 MB or smaller.");
      setSelectedFile(null);
    }
  };

  const uploadMedia = async () => {
    if (!selectedFile || !altText.trim()) {
      setErrorMessage("Choose an image and add alt text before uploading.");
      return;
    }

    setIsUploading(true);
    setErrorMessage(null);

    try {
      const ticket = await beginMediaUpload({
        fileName: selectedFile.name,
        mimeType: selectedFile.type,
        sizeBytes: selectedFile.size,
      });
      const uploadResponse = await fetch(ticket.uploadUrl, {
        method: "PUT",
        headers: ticket.headers.reduce<Record<string, string>>(
          (headers, header) => {
            headers[header.name] = header.value;
            return headers;
          },
          {},
        ),
        body: selectedFile,
      });

      if (!uploadResponse.ok) {
        throw new Error(
          `Object storage rejected the upload (${uploadResponse.status}).`,
        );
      }

      await completeMediaUpload({
        id: ticket.mediaAssetId,
        altText,
        creator: creator || null,
        sourceUrl: sourceUrl || null,
        license: license || null,
      });

      setSelectedFile(null);
      setAltText("");
      setCreator("");
      setSourceUrl("");
      setLicense("");
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "The image could not be uploaded.",
      );
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <section className="studio-panel p-5 sm:p-6">
      <div className="flex items-start gap-4">
        <span className="spectrum-orb flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink">
          <Icon icon={UploadCloud} size={19} />
        </span>
        <div>
          <h2 className="text-lg font-semibold tracking-[-0.03em]">
            Add an image
          </h2>
          <p className="mt-1 text-[0.76rem] leading-5 text-muted">
            Images are validated, resized, stripped of metadata, and converted to
            WebP before entering the library.
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <label className="block cursor-pointer rounded-2xl border border-dashed border-line bg-base-200/45 p-6 text-center transition-colors hover:border-primary/40 hover:bg-primary/5">
          <input
            type="file"
            accept={acceptedImageTypes.join(",")}
            className="sr-only"
            onChange={handleFileChange}
          />
          <span className="block text-sm font-bold">
            {selectedFile ? selectedFile.name : "Choose an image"}
          </span>
          <span className="mt-1 block text-[0.7rem] text-muted">
            JPEG, PNG, WebP, or AVIF · up to 15 MB
          </span>
        </label>

        <Field label="Alt text" hint="Required">
          <Input
            value={altText}
            onChange={(event) => setAltText(event.target.value)}
            placeholder="Describe what the image communicates"
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Creator">
            <Input
              value={creator}
              onChange={(event) => setCreator(event.target.value)}
              placeholder="Photographer or source"
            />
          </Field>
          <Field label="License">
            <Input
              value={license}
              onChange={(event) => setLicense(event.target.value)}
              placeholder="License or usage note"
            />
          </Field>
          <Field label="Source URL" className="sm:col-span-2">
            <Input
              type="url"
              value={sourceUrl}
              onChange={(event) => setSourceUrl(event.target.value)}
              placeholder="https://…"
            />
          </Field>
        </div>

        {errorMessage ? (
          <p role="alert" className="text-[0.72rem] font-semibold text-error">
            {errorMessage}
          </p>
        ) : null}

        <Button
          onClick={uploadMedia}
          disabled={isUploading || !selectedFile}
          className="w-full"
        >
          <Icon icon={UploadCloud} size={15} />
          {isUploading ? "Uploading and processing…" : "Upload image"}
        </Button>
      </div>
    </section>
  );
}
