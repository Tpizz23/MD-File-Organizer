"use client";

import Link from "next/link";

import { PrimaryButton } from "@/components/ui/primary-button";
import { FeatureGrid } from "@/components/ui/feature-grid";

const featureHighlights = [
  {
    title: "Automated OCR",
    description:
      "Drop in licenses, certificates, or contracts and DocuPulse extracts key metadata automatically."
  },
  {
    title: "Renewal Intelligence",
    description:
      "Stay ahead with tailored renewal reminders, email alerts, and dashboard visibility."
  },
  {
    title: "Private AI Chatbot",
    description:
      "Ask contextual questions about your stored documents with a secure RAG assistant."
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-slate-100">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 py-16">
        <section className="glass-panel rounded-3xl p-12 shadow-lg">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center rounded-full bg-brand-100 px-4 py-1 text-sm font-medium text-brand-700">
                Purpose-built for healthcare professionals
              </span>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
                Manage every license, reminder, and compliance document in one
                secure workspace.
              </h1>
              <p className="text-lg text-slate-600">
                DocuPulse centralizes document uploads, OCR classification,
                renewal timelines, and AI-assisted recall so you can stay
                focused on patient care.
              </p>
              <div className="flex flex-col items-start gap-4 sm:flex-row">
                <PrimaryButton asChild>
                  <Link href="/login">Sign in to DocuPulse</Link>
                </PrimaryButton>
                <Link
                  href="/docs/roadmap"
                  className="text-sm font-medium text-brand-700 underline underline-offset-4"
                >
                  Review the roadmap
                </Link>
              </div>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-inner">
              <FeatureGrid features={featureHighlights} />
            </div>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-12 shadow-md">
          <h2 className="text-2xl font-semibold text-slate-900">
            How it works
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Upload documents",
                description:
                  "Drag-and-drop or scan credentials. We queue OCR processing instantly."
              },
              {
                step: "02",
                title: "Auto-classify",
                description:
                  "Metadata extraction identifies expiration dates, license numbers, and issuing bodies."
              },
              {
                step: "03",
                title: "Stay compliant",
                description:
                  "Smart reminders and the DocuPulse chatbot keep you ahead of every renewal."
              }
            ].map(({ step, title, description }) => (
              <div
                key={step}
                className="rounded-2xl border border-slate-200 p-6 shadow-sm"
              >
                <span className="text-sm font-semibold text-brand-500">
                  {step}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-slate-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
