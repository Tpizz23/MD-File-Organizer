"use client";

import { format } from "date-fns";
import { AlarmClock } from "lucide-react";

import { ReminderRecord, DocumentRecord } from "@/lib/types";

type ReminderCardProps = {
  reminder: ReminderRecord;
  document?: DocumentRecord;
};

export function ReminderCard({ reminder, document }: ReminderCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <span className="rounded-full bg-brand-100 p-2 text-brand-600">
          <AlarmClock className="h-4 w-4" />
        </span>
        <div className="flex-1 text-sm text-slate-600">
          <h3 className="font-semibold text-slate-900">
            {document?.title ?? "Document pending OCR"}
          </h3>
          <p className="mt-1 text-xs">
            Reminder scheduled for{" "}
            {format(new Date(reminder.remindOn), "MMMM d, yyyy")}
          </p>
          {document?.expiresOn ? (
            <p className="mt-1 text-xs text-slate-500">
              Expires on{" "}
              {format(new Date(document.expiresOn), "MMMM d, yyyy")}
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
