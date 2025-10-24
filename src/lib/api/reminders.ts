import { formatISO } from "date-fns";
import { v4 as uuid } from "uuid";

import { mockReminders } from "@/lib/mock-data";
import { ReminderRecord } from "@/lib/types";

let reminders = [...mockReminders];

export async function listReminders(
  userId: string
): Promise<ReminderRecord[]> {
  await delay();
  return reminders.filter((reminder) => reminder.userId === userId);
}

type ReminderPayload = {
  documentId: string;
  remindOn: string;
};

export async function createReminder(
  userId: string,
  payload: ReminderPayload
): Promise<ReminderRecord> {
  await delay();
  const record: ReminderRecord = {
    id: uuid(),
    documentId: payload.documentId,
    userId,
    remindOn: payload.remindOn,
    status: "pending",
    createdAt: formatISO(new Date())
  };

  reminders = [record, ...reminders];
  return record;
}

export async function scheduleDefaultReminder(
  userId: string,
  documentId: string,
  expiresOn: string | null
) {
  if (!expiresOn) return null;

  const reminderDate = formatISO(
    new Date(new Date(expiresOn).getTime() - 1000 * 60 * 60 * 24 * 60)
  );
  return createReminder(userId, {
    documentId,
    remindOn: reminderDate
  });
}

const delay = (ms = 200) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
