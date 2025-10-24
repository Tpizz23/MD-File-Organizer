"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Layers, Bell, Settings, Upload } from "lucide-react";

import { cn } from "@/lib/utils";
import { useUploadDialog } from "@/components/dashboard/upload-context";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: Layers },
  { href: "/dashboard/documents", label: "Documents", icon: FileText },
  { href: "/dashboard/reminders", label: "Reminders", icon: Bell },
  { href: "/dashboard/settings", label: "Settings", icon: Settings }
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const { openUploadDialog } = useUploadDialog();

  return (
    <aside className="hidden w-72 flex-col border-r border-slate-200 bg-white/90 p-6 backdrop-blur md:flex">
      <button
        type="button"
        onClick={openUploadDialog}
        className="flex items-center gap-2 rounded-full border border-dashed border-brand-200 bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700 transition hover:border-brand-300 hover:bg-brand-100"
      >
        <Upload className="h-4 w-4" />
        New upload
      </button>
      <nav className="mt-8 space-y-2">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-brand-50 hover:text-brand-700",
              pathname === href || pathname?.startsWith(`${href}/`)
                ? "bg-brand-50 text-brand-700"
                : ""
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
