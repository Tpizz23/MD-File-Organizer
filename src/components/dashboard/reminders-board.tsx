"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { CalendarClock, Mail, Smartphone } from "lucide-react";

import { listDocuments } from "@/lib/api/documents";
import { listReminders } from "@/lib/api/reminders";
import { ReminderCard } from "@/components/dashboard/reminder-card";

const USER_ID = "demo-user";

export function RemindersBoard() {
  const { data: reminders = [] } = useQuery({
    queryKey: ["reminders"],
    queryFn: () => listReminders(USER_ID)
  });
  const { data: documents = [] } = useQuery({
    queryKey: ["documents"],
    queryFn: () => listDocuments(USER_ID)
  });

  const grouped = useMemo(() => {
    const upcoming = reminders.filter(
      (reminder) => new Date(reminder.remindOn) >= new Date()
    );
    const sent = reminders.filter((reminder) => reminder.status === "sent");
    return { upcoming, sent };
  }, [reminders]);

  return (
    <div className="space-y-6">
      <header className="rounded-3xl border border-slate-200 bg-white p-10 shadow-lg">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">
              Renewal reminders
            </h1>
            <p className="text-sm text-slate-500">
              Configure reminder cadences per document. Email and in-app alerts
              trigger automatically.
            </p>
          </div>
          <div className="flex gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-brand-700">
              <Mail className="h-3 w-3" />
              Email
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-brand-700">
              <Smartphone className="h-3 w-3" />
              In-app
            </span>
          </div>
        </div>
      </header>

      <section className="grid gap-6 lg:grid-cols-[1.3fr,0.7fr]">
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Upcoming reminders
            </h2>
            <CalendarClock className="h-4 w-4 text-brand-600" />
          </div>
          {grouped.upcoming.length === 0 ? (
            <p className="rounded-2xl bg-slate-50 p-6 text-sm text-slate-500">
              No upcoming reminders. They will appear here after OCR identifies
              expiration dates.
            </p>
          ) : (
            <div className="space-y-4">
              {grouped.upcoming.map((reminder) => (
                <ReminderCard
                  key={reminder.id}
                  reminder={reminder}
                  document={documents.find(
                    (doc) => doc.id === reminder.documentId
                  )}
                />
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
          <h2 className="text-lg font-semibold text-slate-900">
            Sent reminders
          </h2>
          {grouped.sent.length === 0 ? (
            <p className="rounded-2xl bg-slate-50 p-6 text-sm text-slate-500">
              Sent reminders will be archived here for compliance reference.
            </p>
          ) : (
            <div className="space-y-4">
              {grouped.sent.map((reminder) => (
                <ReminderCard
                  key={reminder.id}
                  reminder={reminder}
                  document={documents.find(
                    (doc) => doc.id === reminder.documentId
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
