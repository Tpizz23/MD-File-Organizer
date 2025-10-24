"use client";

import { useCallback, useState } from "react";
import { useDropzone, FileRejection } from "react-dropzone";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Upload, Wand2 } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { addDays, formatISO } from "date-fns";
import { uploadDocument } from "@/lib/api/documents";
import { scheduleDefaultReminder } from "@/lib/api/reminders";
import { pushNotification } from "@/lib/api/notifications";
import { DocumentRecord } from "@/lib/types";

const metadataSchema = z.object({
  title: z.string().min(3),
  category: z.enum(["license", "certification", "contract", "insurance", "other"]),
  expiresOn: z.string().nullable().optional(),
  issuingBody: z.string().nullable().optional(),
  licenseNumber: z.string().nullable().optional()
});

const USER_ID = "demo-user";

type DocumentUploaderProps = {
  onUploadComplete?: (document: DocumentRecord) => void;
};

export function DocumentUploader({ onUploadComplete }: DocumentUploaderProps) {
  const queryClient = useQueryClient();
  const [isProcessing, setIsProcessing] = useState(false);

  const mutation = useMutation<DocumentRecord, Error, File>({
    mutationFn: (file: File) => handleFileUpload(file),
    onSuccess: async (document) => {
      toast.success(`OCR complete for ${document.title}`);
      await queryClient.invalidateQueries({ queryKey: ["documents"] });
      await queryClient.invalidateQueries({ queryKey: ["reminders"] });
      onUploadComplete?.(document);
    }
  });

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const [file] = acceptedFiles;
      if (!file) return;
      mutation.mutate(file);
    },
    [mutation]
  );

  const onDropRejected = useCallback((rejections: FileRejection[]) => {
    rejections.forEach(({ errors }) => {
      errors.forEach((error) => {
        toast.error(error.message);
      });
    });
  }, []);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    onDropRejected,
    multiple: false,
    disabled: isProcessing || mutation.isPending,
    accept: {
      "application/pdf": [".pdf"],
      "image/png": [".png"],
      "image/jpeg": [".jpg", ".jpeg"]
    }
  });

  const handleBrowseClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    open();
  };

  return (
    <div
      {...getRootProps()}
      className="group cursor-pointer rounded-3xl border-2 border-dashed border-white/40 bg-white/10 p-8 text-white transition hover:border-white/60"
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-3 text-center">
        {isProcessing || mutation.isPending ? (
          <Loader2 className="h-8 w-8 animate-spin text-white" />
        ) : (
          <Upload className="h-8 w-8 text-white" />
        )}
        <div>
          <p className="text-lg font-semibold">
            {isDragActive
              ? "Drop to start OCR analysis"
              : "Drag & drop a license or browse files"}
          </p>
          <p className="mt-1 text-xs text-brand-100">
            PDF, PNG, or JPG up to 25 MB. Automatic OCR and classification
            included.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1 text-xs font-medium text-white">
          <Wand2 className="h-3.5 w-3.5" />
          OCR & metadata extraction kicks in instantly
        </span>
        <button
          type="button"
          onClick={handleBrowseClick}
          className="mt-4 rounded-full border border-white/50 px-4 py-2 text-xs font-semibold text-white transition hover:border-white hover:bg-white/10"
        >
          Browse files
        </button>
      </div>
    </div>
  );

  async function handleFileUpload(file: File) {
    setIsProcessing(true);
    try {
      const fakeMetadata = await simulateOcr(file);
      const payload = metadataSchema.parse(fakeMetadata);

      const stored = await uploadDocument(USER_ID, {
        title: payload.title,
        category: payload.category,
        filePath: `uploads/${file.name}`,
        expiresOn: payload.expiresOn ?? null,
        issuingBody: payload.issuingBody ?? undefined,
        licenseNumber: payload.licenseNumber ?? undefined
      });

      await scheduleDefaultReminder(USER_ID, stored.id, stored.expiresOn);
      await pushNotification(
        USER_ID,
        `OCR complete for ${stored.title}. Metadata extracted.`,
        "success"
      );

      return stored;
    } catch (error) {
      console.error(error);
      toast.error("Unable to process document. Please try again.");
      throw error;
    } finally {
      setIsProcessing(false);
    }
  }
}

async function simulateOcr(file: File) {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  const baseTitle = file.name.replace(/\.[^/.]+$/, "");
  const category = inferCategory(baseTitle);

  const expiresOn =
    category === "license" || category === "certification"
      ? formatISO(addDays(new Date(), randomBetween(45, 200)))
      : null;

  return {
    title: prettifyTitle(baseTitle),
    category,
    expiresOn,
    issuingBody: inferIssuingBody(category),
    licenseNumber: category === "license" ? generateLicenseNumber() : null
  };
}

const inferCategory = (input: string) => {
  const normalized = input.toLowerCase();
  if (normalized.includes("license")) return "license";
  if (normalized.includes("cert")) return "certification";
  if (normalized.includes("contract")) return "contract";
  if (normalized.includes("insurance")) return "insurance";
  return "other";
};

const inferIssuingBody = (
  category: z.infer<typeof metadataSchema>["category"]
) => {
  if (category === "license") return "State Medical Board";
  if (category === "certification") return "American Heart Association";
  if (category === "contract") return "Hospital Administration";
  if (category === "insurance") return "Provider Credentialing Office";
  return null;
};

const randomBetween = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const generateLicenseNumber = () =>
  `LIC-${Math.floor(100000 + Math.random() * 900000)}`;

const prettifyTitle = (input: string) =>
  input
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
