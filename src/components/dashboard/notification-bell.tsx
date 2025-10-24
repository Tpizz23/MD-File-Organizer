"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Bell, CheckCheck } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  listNotifications,
  markNotificationRead
} from "@/lib/api/notifications";
import { cn } from "@/lib/utils";

const USER_ID = "demo-user";

export function NotificationBell() {
  const queryClient = useQueryClient();
  const { data: notifications = [] } = useQuery({
    queryKey: ["notifications"],
    queryFn: () => listNotifications(USER_ID),
    refetchInterval: 1000 * 60 * 5
  });

  const unread = notifications.filter((notif) => !notif.read);

  const mutation = useMutation({
    mutationFn: (id: string) => markNotificationRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    }
  });

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button className="relative rounded-full border border-slate-200 bg-white p-2 text-slate-600 shadow-sm transition hover:border-brand-200 hover:text-brand-700">
          <Bell className="h-4 w-4" />
          {unread.length > 0 ? (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] font-semibold text-white">
              {unread.length}
            </span>
          ) : null}
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content
        align="end"
        className="z-50 mt-2 w-80 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl"
      >
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-sm font-semibold text-slate-900">
            Notifications
          </span>
          <span className="text-xs text-slate-500">{unread.length} unread</span>
        </div>
        <div className="max-h-80 space-y-1 overflow-y-auto">
          {notifications.length === 0 ? (
            <p className="px-3 py-6 text-center text-xs text-slate-500">
              All clear! No notifications yet.
            </p>
          ) : (
            notifications.map((notification) => (
              <button
                key={notification.id}
                className={cn(
                  "w-full rounded-xl px-3 py-3 text-left text-sm transition hover:bg-slate-50",
                  notification.read ? "text-slate-500" : "text-slate-700"
                )}
                onClick={() => mutation.mutate(notification.id)}
              >
                <div className="flex items-start justify-between gap-2">
                  <p>{notification.message}</p>
                  {notification.read ? (
                    <CheckCheck className="h-3 w-3 text-green-500" />
                  ) : null}
                </div>
                <span className="mt-1 block text-xs text-slate-400">
                  {new Date(notification.createdAt).toLocaleString()}
                </span>
              </button>
            ))
          )}
        </div>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
