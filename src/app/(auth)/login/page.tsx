import Link from "next/link";

import { LoginForm } from "@/components/forms/login-form";
import { Logo } from "@/components/ui/logo";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-gradient-to-br from-brand-50 via-white to-slate-100">
      <header className="flex items-center justify-between px-8 py-6">
        <Logo />
        <Link
          href="/"
          className="text-sm font-semibold text-brand-700 hover:text-brand-800"
        >
          Back to overview
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-6">
        <div className="grid w-full max-w-5xl gap-12 rounded-4xl bg-white/80 p-12 shadow-xl backdrop-blur">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">
              Welcome to DocuPulse
            </h1>
            <p className="mt-2 max-w-lg text-sm text-slate-600">
              Track credentials, coordinate renewals, and query your document
              history with intelligent AI search.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              <li>• Secure, HIPAA-friendly architecture</li>
              <li>• OCR-powered metadata extraction</li>
              <li>• Renewal reminders across channels</li>
            </ul>
          </div>
          <LoginForm />
        </div>
      </main>

      <footer className="px-8 py-6 text-xs text-slate-500">
        © {new Date().getFullYear()} DocuPulse. All rights reserved.
      </footer>
    </div>
  );
}
