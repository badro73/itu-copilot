import { BrandMark } from "@/shared/ui/BrandMark";

export function HomeNav() {
  return (
    <nav aria-label="Main" className="flex flex-wrap items-center justify-between gap-4 py-5">
      <BrandMark />
      <div className="flex flex-wrap items-center gap-1 text-sm text-slate-200">
        <a href="#agents" className="rounded-lg px-3 py-2.5 hover:bg-white/5">
          Agents
        </a>
        <a href="#trust" className="rounded-lg px-3 py-2.5 hover:bg-white/5">
          How it works
        </a>
        <span className="ml-1.5 rounded-full border border-orange-300/50 px-3 py-1 text-xs font-semibold text-orange-300">Demo</span>
      </div>
    </nav>
  );
}
