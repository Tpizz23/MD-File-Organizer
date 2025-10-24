import { addDays, formatISO } from "date-fns";
import { v4 as uuid } from "uuid";

import { mockDocuments } from "@/lib/mock-data";
import { DocumentCategory, DocumentRecord } from "@/lib/types";

let documents = [...mockDocuments];

export async function listDocuments(userId: string): Promise<DocumentRecord[]> {
  await delay();
  return documents.filter((doc) => doc.userId === userId);
}

type UploadPayload = {
  title: string;
  category: DocumentCategory;
  filePath: string;
  expiresOn?: string | null;
  licenseNumber?: string | null;
  issuingBody?: string | null;
};

export async function uploadDocument(
  userId: string,
  payload: UploadPayload
): Promise<DocumentRecord> {
  await delay();

  const now = new Date();
  const record: DocumentRecord = {
    id: uuid(),
    userId,
    title: payload.title,
    category: payload.category,
    filePath: payload.filePath,
    expiresOn: payload.expiresOn ?? null,
    licenseNumber: payload.licenseNumber ?? null,
    issuingBody: payload.issuingBody ?? null,
    status: deriveStatus(payload.expiresOn ?? null),
    metadata: {},
    createdAt: formatISO(now),
    updatedAt: formatISO(now),
    thumbnailUrl: null
  };

  documents = [record, ...documents];
  return record;
}

export async function markDocumentStatus(
  documentId: string,
  status: DocumentRecord["status"]
) {
  await delay();
  documents = documents.map((doc) =>
    doc.id === documentId
      ? {
          ...doc,
          status,
          updatedAt: formatISO(new Date())
        }
      : doc
  );
}

const delay = (ms = 300) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const deriveStatus = (expiresOn: string | null) => {
  if (!expiresOn) return "active";
  const diff = new Date(expiresOn).getTime() - Date.now();
  const days = diff / (1000 * 60 * 60 * 24);

  if (days < 0) return "expired";
  if (days < 30) return "expiring";
  return "active";
};
