export type DocumentCategory =
  | "license"
  | "certification"
  | "contract"
  | "insurance"
  | "other";

export type DocumentRecord = {
  id: string;
  userId: string;
  title: string;
  category: DocumentCategory;
  filePath: string;
  expiresOn: string | null;
  licenseNumber?: string | null;
  issuingBody?: string | null;
  status: "active" | "expiring" | "expired";
  metadata: Record<string, string | number | null>;
  createdAt: string;
  updatedAt: string;
  thumbnailUrl?: string | null;
};

export type ReminderRecord = {
  id: string;
  documentId: string;
  userId: string;
  remindOn: string;
  status: "pending" | "sent";
  createdAt: string;
};

export type NotificationRecord = {
  id: string;
  userId: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  createdAt: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: number;
  documentIds?: string[];
};
