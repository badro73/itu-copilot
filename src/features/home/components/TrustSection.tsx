import { TRUST_POINTS } from "../lib/trust";

export function TrustSection() {
  return (
    <section id="trust" className="mx-auto max-w-6xl px-6 pb-16 pt-10">
      <div className="flex flex-wrap gap-5">
        {TRUST_POINTS.map((point) => (
          <div key={point.title} className="flex flex-[1_1_260px] gap-3.5 rounded-2xl border border-slate-200 bg-white p-5">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0b6aa8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0">
              <path d={point.icon} />
            </svg>
            <div>
              <h3 className="font-semibold text-brand-900">{point.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{point.text}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-10 text-center text-[13px] text-slate-500">
        Demo built by Badreddine BOUKHALFA on public ITU documents. Not an official ITU product.
      </p>
    </section>
  );
}
