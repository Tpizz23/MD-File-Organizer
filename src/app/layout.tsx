import type { Metadata } from "next";
import { Toaster } from "sonner";

import "./globals.css";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: "DocuPulse | Physician Document & License Manager",
  description:
    "DocuPulse helps healthcare professionals manage credentials with automated OCR, reminders, and AI-assisted search."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans">
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
