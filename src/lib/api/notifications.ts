import { formatISO } from "date-fns";
import { v4 as uuid } from "uuid";

import { mockNotifications } from "@/lib/mock-data";
import { NotificationRecord } from "@/lib/types";

let notifications = [...mockNotifications];

export async function listNotifications(
  userId: string
): Promise<NotificationRecord[]> {
  await delay();
  return notifications.filter((notification) => notification.userId === userId);
}

export async function markNotificationRead(id: string) {
  await delay();
  notifications = notifications.map((notif) =>
    notif.id === id ? { ...notif, read: true } : notif
  );
}

export async function pushNotification(
  userId: string,
  message: string,
  type: NotificationRecord["type"] = "info"
) {
  await delay();
  notifications = [
    {
      id: uuid(),
      userId,
      message,
      type,
      read: false,
      createdAt: formatISO(new Date())
    },
    ...notifications
  ];
}

const delay = (ms = 180) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
