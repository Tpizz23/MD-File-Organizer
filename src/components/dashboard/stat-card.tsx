import { ReactNode } from "react";

type StatCardProps = {
  title: string;
  value: number;
  icon?: ReactNode;
};

export function StatCard({ title, value, icon }: StatCardProps) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 shadow-sm">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {title}
        </p>
        <p className="mt-1 text-2xl font-semibold text-slate-900">{value}</p>
      </div>
      <span>{icon}</span>
    </div>
  );
}
