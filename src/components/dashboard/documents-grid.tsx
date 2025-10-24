"use client";

import { format } from "date-fns";
import { FileText, ShieldBan } from "lucide-react";

import { DocumentRecord } from "@/lib/types";
import { cn } from "@/lib/utils";

type DocumentsGridProps = {
  documents: DocumentRecord[];
};

export function DocumentsGrid({ documents }: DocumentsGridProps) {
  if (!documents.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-12 text-center text-sm text-slate-500">
        No documents yet. Upload licenses, certifications, or contracts to see
        them here.
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {documents.map((doc) => (
        <article
          key={doc.id}
          className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg"
        >
          <header className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                {doc.title}
              </h3>
              <p className="text-xs uppercase tracking-wide text-slate-400">
                {doc.category}
              </p>
            </div>
            <span
              className={cn(
                "inline-flex items-center rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wide",
                getStatusStyles(doc.status)
              )}
            >
              {doc.status}
            </span>
          </header>
          <div className="mt-4 space-y-3 text-xs text-slate-500">
            <p className="flex items-center gap-2">
              <FileText className="h-3 w-3 opacity-50" />
              {doc.issuingBody ?? "Issuing body pending OCR"}
            </p>
            <p className="flex items-center gap-2">
              <ShieldBan className="h-3 w-3 opacity-50" />
              {doc.expiresOn
                ? `Expires ${format(new Date(doc.expiresOn), "MMM d, yyyy")}`
                : "No expiration on file"}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

const getStatusStyles = (status: DocumentRecord["status"]) => {
  if (status === "active")
    return "bg-emerald-50 text-emerald-600 ring-1 ring-inset ring-emerald-100";
  if (status === "expiring")
    return "bg-amber-50 text-amber-600 ring-1 ring-inset ring-amber-100";
  return "bg-rose-50 text-rose-600 ring-1 ring-inset ring-rose-100";
};
