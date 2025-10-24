"use client";

import { useMemo, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Filter, RefreshCw } from "lucide-react";
import { User } from "@supabase/supabase-js";

import { createSupabaseBrowserClient } from "@/lib/supabase-browser";
import { listDocuments } from "@/lib/api/documents";
import { DocumentCategory, DocumentRecord } from "@/lib/types";
import { DocumentsGrid } from "@/components/dashboard/documents-grid";
import { cn } from "@/lib/utils";
import { useUploadDialog } from "@/components/dashboard/upload-context";
import { PrimaryButton } from "@/components/ui/primary-button";

const categories: Array<{ label: string; value: DocumentCategory | "all" }> = [
  { label: "All", value: "all" },
  { label: "Licenses", value: "license" },
  { label: "Certifications", value: "certification" },
  { label: "Contracts", value: "contract" },
  { label: "Insurance", value: "insurance" },
  { label: "Other", value: "other" }
];

export function DocumentsDirectory() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      setLoading(false);
    };

    getSession();
  }, []);

  const { data: documents = [], isFetching, refetch } = useQuery({
    queryKey: ["documents", user?.id],
    queryFn: () => listDocuments(user?.id || ""),
    enabled: !!user
  });
  const { openUploadDialog } = useUploadDialog();

  const [selectedCategory, setSelectedCategory] = useState<
    DocumentCategory | "all"
  >("all");
  const [statusFilter, setStatusFilter] = useState<
    DocumentRecord["status"] | "all"
  >("all");

  const filtered = useMemo(() => {
    return documents.filter((doc) => {
      const matchesCategory =
        selectedCategory === "all" || doc.category === selectedCategory;
      const matchesStatus = statusFilter === "all" || doc.status === statusFilter;
      return matchesCategory && matchesStatus;
    });
  }, [documents, selectedCategory, statusFilter]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-slate-500">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-slate-500">Please sign in to view documents.</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-lg lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Document library
          </h1>
          <p className="text-sm text-slate-500">
            Search, filter, and review the metadata extracted from your uploads.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <PrimaryButton type="button" onClick={openUploadDialog}>
            New upload
          </PrimaryButton>
          <button
            type="button"
            onClick={() => refetch()}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-brand-200 hover:text-brand-700"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <Filter className="h-3.5 w-3.5" />
          Filters
        </span>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={cn(
                "rounded-full px-4 py-1 text-sm font-medium transition",
                selectedCategory === category.value
                  ? "bg-brand-600 text-white shadow"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {category.label}
            </button>
          ))}
        </div>
        <div className="ml-auto flex gap-2">
          {["all", "active", "expiring", "expired"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status as typeof statusFilter)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide transition",
                statusFilter === status
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              )}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <DocumentsGrid documents={filtered} />

      {isFetching ? (
        <p className="text-center text-xs text-slate-400">Refreshing…</p>
      ) : null}
    </div>
  );
}
