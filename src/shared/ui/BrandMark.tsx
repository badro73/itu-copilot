import Link from "next/link";

export function BrandMark() {
  return (
    <Link href="/" className="flex items-center gap-3 px-1.5 text-white">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent font-display font-bold text-brand-900">
        IC
      </span>
      <span>
        <span className="block font-display text-[17px] font-bold">ITU Copilot</span>
        <span className="block text-[11px] uppercase tracking-[0.14em] text-slate-400">Internal AI assistants</span>
      </span>
    </Link>
  );
}
