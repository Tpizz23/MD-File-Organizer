"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Upload, Wand2 } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";

import { uploadDocument } from "@/lib/api/documents";
import { scheduleDefaultReminder } from "@/lib/api/reminders";
import { pushNotification } from "@/lib/api/notifications";

const USER_ID = "demo-user";

const metadataSchema = z.object({
  title: z.string().min(3),
  category: z.enum(["license", "certification", "contract", "insurance", "other"])
});

export function DocumentUploader() {
  const queryClient = useQueryClient();
  const [isProcessing, setIsProcessing] = useState(false);

  const mutation = useMutation({
    mutationFn: (file: File) => handleFileUpload(file),
    onSuccess: async (document) => {
      toast.success(`OCR complete for ${document.title}`);
      await queryClient.invalidateQueries({ queryKey: ["documents"] });
      await queryClient.invalidateQueries({ queryKey: ["reminders"] });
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

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: {
      "application/pdf": [".pdf"],
      "image/png": [".png"],
      "image/jpeg": [".jpg", ".jpeg"]
    }
  });

  return (
    <div
      {...getRootProps()}
      className="cursor-pointer rounded-3xl border-2 border-dashed border-white/40 bg-white/10 p-8 text-white transition hover:border-white/60"
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-3 text-center">
        {isProcessing || mutation.isLoading ? (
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
        filePath: `uploads/${file.name}`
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
  return {
    title: baseTitle,
    category: inferCategory(baseTitle)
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
