"use client";

import {
  createContext,
  ReactNode,
  useContext
} from "react";

type UploadDialogContextValue = {
  openUploadDialog: () => void;
  closeUploadDialog: () => void;
};

const UploadDialogContext = createContext<UploadDialogContextValue | null>(
  null
);

export function UploadDialogProvider({
  value,
  children
}: {
  value: UploadDialogContextValue;
  children: ReactNode;
}) {
  return (
    <UploadDialogContext.Provider value={value}>
      {children}
    </UploadDialogContext.Provider>
  );
}

export function useUploadDialog() {
  const context = useContext(UploadDialogContext);
  if (!context) {
    throw new Error(
      "useUploadDialog must be used within an UploadDialogProvider"
    );
  }
  return context;
}
