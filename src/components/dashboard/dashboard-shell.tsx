import Link from "next/link";
import { ReactNode } from "react";

import { Logo } from "@/components/ui/logo";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { ChatbotLauncher } from "@/components/chat/chatbot-launcher";
import { NotificationBell } from "@/components/dashboard/notification-bell";

type DashboardShellProps = {
  children: ReactNode;
};

export function DashboardShell({ children }: DashboardShellProps) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <DashboardSidebar />
      <main className="flex w-full flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-8 backdrop-blur">
          <Logo />
          <div className="flex items-center gap-4">
            <NotificationBell />
            <Link
              href="/settings"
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
  );
}
