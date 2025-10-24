import { addDays, formatISO } from "date-fns";
import { v4 as uuid } from "uuid";

import {
  ChatMessage,
  DocumentRecord,
  NotificationRecord,
  ReminderRecord
} from "@/lib/types";

const now = new Date();

export const mockDocuments: DocumentRecord[] = [
  {
    id: uuid(),
    userId: "demo-user",
    title: "NY Medical License",
    category: "license",
    filePath: "licenses/ny-license.pdf",
    expiresOn: formatISO(addDays(now, 45)),
    licenseNumber: "NY-123456",
    issuingBody: "New York State Department of Health",
    status: "expiring",
    metadata: {
      jurisdiction: "New York",
      licenseType: "Physician"
    },
    createdAt: formatISO(addDays(now, -120)),
    updatedAt: formatISO(addDays(now, -2)),
    thumbnailUrl: "/images/license-card.png"
  },
  {
    id: uuid(),
    userId: "demo-user",
    title: "ACLS Certification",
    category: "certification",
    filePath: "certificates/acls.pdf",
    expiresOn: formatISO(addDays(now, 5)),
    licenseNumber: null,
    issuingBody: "American Heart Association",
    status: "expiring",
    metadata: {
      credentialId: "ACLS-564738",
      practice: "Emergency Medicine"
    },
    createdAt: formatISO(addDays(now, -320)),
    updatedAt: formatISO(addDays(now, -14)),
    thumbnailUrl: "/images/certificate-card.png"
  },
  {
    id: uuid(),
    userId: "demo-user",
    title: "Employment Contract",
    category: "contract",
    filePath: "contracts/general-hospital.pdf",
    expiresOn: null,
    licenseNumber: null,
    issuingBody: "General Hospital Group",
    status: "active",
    metadata: {
      location: "New York, NY"
    },
    createdAt: formatISO(addDays(now, -460)),
    updatedAt: formatISO(addDays(now, -30)),
    thumbnailUrl: "/images/contract-card.png"
  }
];

export const mockReminders: ReminderRecord[] = mockDocuments
  .filter((doc) => doc.expiresOn)
  .map((doc) => ({
    id: uuid(),
    documentId: doc.id,
    userId: doc.userId,
    remindOn: formatISO(addDays(new Date(doc.expiresOn ?? now), -60)),
    status: "pending",
    createdAt: formatISO(addDays(now, -10))
  }));

export const mockNotifications: NotificationRecord[] = [
  {
    id: uuid(),
    userId: "demo-user",
    message:
      "OCR complete for NY Medical License. Metadata extracted successfully.",
    type: "success",
    read: false,
    createdAt: formatISO(addDays(now, -1))
  },
  {
    id: uuid(),
    userId: "demo-user",
    message: "Reminder scheduled for ACLS Certification renewal.",
    type: "info",
    read: false,
    createdAt: formatISO(addDays(now, -3))
  },
  {
    id: uuid(),
    userId: "demo-user",
    message:
      "Document upload pending manual verification for Employment Contract.",
    type: "warning",
    read: true,
    createdAt: formatISO(addDays(now, -7))
  }
];

export const mockChatHistory: ChatMessage[] = [
  {
    id: uuid(),
    role: "assistant",
    content:
      "Your ACLS Certification expires in 5 days. Do you want me to create additional reminders?",
    createdAt: now.getTime() - 1000 * 60 * 60 * 2,
    documentIds: [mockDocuments[1]?.id ?? ""]
  }
];
