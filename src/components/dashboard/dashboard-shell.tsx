"use client";

import Link from "next/link";
import { ReactNode, useCallback, useMemo, useState } from "react";

import { Logo } from "@/components/ui/logo";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { ChatbotLauncher } from "@/components/chat/chatbot-launcher";
import { NotificationBell } from "@/components/dashboard/notification-bell";
import { UploadDialog } from "@/components/dashboard/upload-dialog";
import { UploadDialogProvider } from "@/components/dashboard/upload-context";
import { PrimaryButton } from "@/components/ui/primary-button";

type DashboardShellProps = {
  children: ReactNode;
};

export function DashboardShell({ children }: DashboardShellProps) {
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const openUploadDialog = useCallback(() => setIsUploadOpen(true), []);
  const closeUploadDialog = useCallback(() => setIsUploadOpen(false), []);

  const contextValue = useMemo(
    () => ({
      openUploadDialog,
      closeUploadDialog
    }),
    [openUploadDialog, closeUploadDialog]
  );

  return (
    <UploadDialogProvider value={contextValue}>
      <div className="flex min-h-screen bg-slate-50">
        <DashboardSidebar />
        <main className="flex w-full flex-1 flex-col">
          <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-8 backdrop-blur">
            <Logo />
            <div className="flex items-center gap-4">
              <PrimaryButton type="button" onClick={openUploadDialog}>
                Upload document
              </PrimaryButton>
              <NotificationBell />
              <Link
                href="/dashboard/settings"
                className="text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                Settings
              </Link>
              <ChatbotLauncher />
            </div>
          </header>
          <section className="flex-1 px-8 py-10">{children}</section>
        </main>
      </div>
      <UploadDialog open={isUploadOpen} onOpenChange={setIsUploadOpen} />
    </UploadDialogProvider>
  );
}
