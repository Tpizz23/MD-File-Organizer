"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { PrimaryButton } from "@/components/ui/primary-button";

export function SettingsScreen() {
  const [defaultReminderDays, setDefaultReminderDays] = useState(60);
  const [localCacheEnabled, setLocalCacheEnabled] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.success("Settings saved. They will sync with Supabase on deploy.");
  };

  return (
    <form
      onSubmit={handleSave}
      className="space-y-8 rounded-3xl border border-slate-200 bg-white p-10 shadow-lg"
    >
      <header>
        <h1 className="text-2xl font-semibold text-slate-900">
          Workspace settings
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Configure default reminders, storage preferences, and integrations.
        </p>
      </header>

      <section className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Reminder defaults
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Control the default renewal window for newly uploaded documents.
          </p>
          <div className="mt-4">
            <label className="text-sm font-medium text-slate-600">
              Notify me
              <Input
                type="number"
                min={7}
                max={180}
                value={defaultReminderDays}
                onChange={(event) =>
                  setDefaultReminderDays(Number(event.target.value))
                }
                className="mt-2 w-24"
              />
              days before expiration
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Storage & privacy
          </h2>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <label className="flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-sm">
              <div>
                <p className="font-medium text-slate-900">
                  Local encrypted cache
                </p>
                <span className="text-xs text-slate-500">
                  Store sensitive files in IndexedDB with AES encryption.
                </span>
              </div>
              <input
                type="checkbox"
                checked={localCacheEnabled}
                onChange={(event) => setLocalCacheEnabled(event.target.checked)}
              />
            </label>
            <label className="flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-sm">
              <div>
                <p className="font-medium text-slate-900">
                  Email notifications
                </p>
                <span className="text-xs text-slate-500">
                  Receive renewal alerts and upload confirmations.
                </span>
              </div>
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(event) =>
                  setEmailNotifications(event.target.checked)
                }
              />
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/40 p-6 text-sm text-slate-500">
          Google Drive, Dropbox, and Twilio integrations will be configurable
          here in v1.1.
        </div>
      </section>

      <PrimaryButton type="submit">Save settings</PrimaryButton>
    </form>
  );
}
