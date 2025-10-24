"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

import { DocumentUploader } from "@/components/dashboard/uploader";

type UploadDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function UploadDialog({ open, onOpenChange }: UploadDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-slate-900/25 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-0 flex items-center justify-center p-4 sm:p-8">
          <div className="relative w-full max-w-3xl rounded-3xl border border-slate-200 bg-white shadow-2xl">
            <Dialog.Close
              className="absolute right-4 top-4 rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-slate-300 hover:text-slate-700"
              aria-label="Close upload dialog"
            >
              <X className="h-4 w-4" />
            </Dialog.Close>
            <div className="grid gap-8 p-8 md:grid-cols-5">
              <div className="space-y-3 md:col-span-2">
                <Dialog.Title className="text-2xl font-semibold text-slate-900">
                  Upload credentials
                </Dialog.Title>
                <Dialog.Description className="text-sm text-slate-500">
                  Drag and drop PDFs or images, or browse your device. DocuPulse
                  will run OCR, classify the document, and schedule reminders.
                </Dialog.Description>
                <ul className="space-y-2 text-xs text-slate-500">
                  <li>• Automatic OCR and metadata extraction</li>
                  <li>• Reminder scheduled 60 days before expiration</li>
                  <li>• Notifications fire once processing completes</li>
                </ul>
              </div>
              <div className="md:col-span-3">
                <DocumentUploader onUploadComplete={() => onOpenChange(false)} />
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
