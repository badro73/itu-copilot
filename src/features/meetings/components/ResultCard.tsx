import type { ReactNode } from "react";

type Props = { title: string; children: ReactNode; action?: ReactNode };

export function ResultCard({ title, children, action }: Props) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}
