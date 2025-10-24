import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" aria-label="DocuPulse home">
      <span className="inline-flex items-center gap-2 text-lg font-semibold text-brand-700">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm text-white shadow-lg">
          DP
        </span>
        DocuPulse
      </span>
    </Link>
  );
}
