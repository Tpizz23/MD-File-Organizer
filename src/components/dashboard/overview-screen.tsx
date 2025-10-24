"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo, useEffect, useState } from "react";
import { User } from "@supabase/supabase-js";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle,
  Clock
} from "lucide-react";

import { createSupabaseBrowserClient } from "@/lib/supabase-browser";
import { listDocuments } from "@/lib/api/documents";
import { listReminders } from "@/lib/api/reminders";
import { DocumentRecord } from "@/lib/types";
import { DocumentUploader } from "@/components/dashboard/uploader";
import { DocumentsGrid } from "@/components/dashboard/documents-grid";
import { ReminderCard } from "@/components/dashboard/reminder-card";
import { StatCard } from "@/components/dashboard/stat-card";

export function OverviewScreen() {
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
  
  // Get user profile data
  const { data: profile } = useQuery({
    queryKey: ["profile", user?.id],
    queryFn: async () => {
      if (!user) return null;
      const supabase = createSupabaseBrowserClient();
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();
      return data;
    },
    enabled: !!user
  });

  const { data: documents = [] } = useQuery({
    queryKey: ["documents", user?.id],
    queryFn: () => listDocuments(user?.id || ""),
    enabled: !!user
  });

  const { data: reminders = [] } = useQuery({
    queryKey: ["reminders", user?.id],
    queryFn: () => listReminders(user?.id || ""),
    enabled: !!user
  });

  const stats = useMemo(() => computeStats(documents), [documents]);

  const upcomingReminders = reminders
    .slice()
    .sort(
      (a, b) =>
        new Date(a.remindOn).getTime() - new Date(b.remindOn).getTime()
    )
    .slice(0, 3);

  // Get the user's display name
  const displayName = profile?.full_name || user?.email?.split('@')[0] || 'User';
  const greeting = `Morning, ${displayName}. Ready for a quick compliance check?`;

  // Show loading state while user is being fetched
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-slate-500">Loading...</div>
      </div>
    );
  }

  // Redirect to login if no user
  if (!user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-slate-500">Please sign in to access the dashboard.</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section className="grid gap-6 md:grid-cols-[1.2fr,1fr]">
        <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 p-10 text-white shadow-xl">
          <h1 className="text-3xl font-semibold">
            {greeting}
          </h1>
          <p className="mt-3 text-sm text-brand-100">
            Upload new credential documents, monitor expirations, and let
            DocuPulse handle reminders automatically.
          </p>
          <div className="mt-8">
            <DocumentUploader />
          </div>
        </div>
        <div className="h-full rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
          <h2 className="text-lg font-semibold text-slate-900">
            Renewal Snapshot
          </h2>
          <div className="mt-6 grid gap-4">
            <StatCard
              title="Expiring this month"
              value={stats.expiringSoon}
              icon={<AlertTriangle className="h-4 w-4 text-amber-500" />}
            />
            <StatCard
              title="Active credentials"
              value={stats.active}
              icon={<CheckCircle className="h-4 w-4 text-emerald-500" />}
            />
            <StatCard
              title="Expired"
              value={stats.expired}
              icon={<Clock className="h-4 w-4 text-rose-500" />}
            />
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr,0.6fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
          <header className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Document vault
              </h2>
              <p className="text-xs text-slate-500">
                OCR metadata, classification, and renewal status at a glance.
              </p>
            </div>
            <button className="hidden items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-brand-200 hover:text-brand-700 lg:flex">
              View all
              <ArrowRight className="h-4 w-4" />
            </button>
          </header>
          <div className="mt-6">
            <DocumentsGrid documents={documents.slice(0, 6)} />
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
          <header className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Upcoming reminders
            </h2>
            <Calendar className="h-4 w-4 text-brand-500" />
          </header>
          <div className="mt-6 space-y-4">
            {upcomingReminders.length === 0 ? (
              <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
                You&apos;re all caught up. Set reminder windows from the document
                details pane.
              </p>
            ) : (
              upcomingReminders.map((reminder) => {
                const document = documents.find(
                  (doc) => doc.id === reminder.documentId
                );
                return (
                  <ReminderCard
                    key={reminder.id}
                    reminder={reminder}
                    document={document}
                  />
                );
              })
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

const computeStats = (documents: DocumentRecord[]) => {
  const expiringSoon = documents.filter((doc) => doc.status === "expiring");
  const expired = documents.filter((doc) => doc.status === "expired");
  const active = documents.filter((doc) => doc.status === "active");

  return {
    expiringSoon: expiringSoon.length,
    expired: expired.length,
    active: active.length
  };
};