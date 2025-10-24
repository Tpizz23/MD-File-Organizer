import Link from "next/link";

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-6 py-12">
      <header>
        <h1 className="text-3xl font-semibold text-slate-900">
          DocuPulse roadmap
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          A living snapshot of what is available in the MVP and what is coming
          next.
        </p>
      </header>

      <section className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg">
        <h2 className="text-lg font-semibold text-slate-900">MVP (v1.0)</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
          <li>Secure email/password authentication via Supabase.</li>
          <li>
            Document upload with simulated OCR classification and metadata
            extraction.
          </li>
          <li>Dashboard card views with expiring licenses highlighted.</li>
          <li>
            Reminder engine with default 60-day notice and in-app notifications.
          </li>
          <li>AI chatbot interface wired for RAG integration.</li>
        </ul>
      </section>

      <section className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg">
        <h2 className="text-lg font-semibold text-slate-900">v1.1</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
          <li>SMS reminders via Twilio or MessageBird.</li>
          <li>Dark mode toggle and theme persistence.</li>
          <li>Google Calendar and iCal event sync.</li>
          <li>AI summary cards and document insights.</li>
        </ul>
      </section>

      <section className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg">
        <h2 className="text-lg font-semibold text-slate-900">v1.2+</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
          <li>Enterprise-grade multi-user workspaces.</li>
          <li>Admin dashboards and compliance analytics.</li>
          <li>Deep cloud drive integration and offline-first support.</li>
        </ul>
      </section>

      <Link
        href="/"
        className="inline-flex items-center text-sm font-semibold text-brand-700"
      >
        ← Back to DocuPulse overview
      </Link>
    </div>
  );
}
