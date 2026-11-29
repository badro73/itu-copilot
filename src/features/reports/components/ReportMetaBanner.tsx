import type { ReportMeta } from "@/shared/reports/report-options";

function coverage(meta: ReportMeta): string {
  if (meta.pages === "-") return "Based on the whole file.";
  return `Based on pages ${meta.pages.replace("-", "–")} of ${meta.totalPages}.`;
}

export function ReportMetaBanner({ meta }: { meta: ReportMeta }) {
  const tone = meta.truncated ? "bg-amber-50 text-amber-900 ring-1 ring-amber-200" : "bg-brand-50 text-brand-900";
  return (
    <div className={`rounded-lg px-4 py-2.5 text-xs ${tone}`}>
      {coverage(meta)} {meta.truncated && "The document is long: the end was not read, so the draft may miss information."}{" "}
      {meta.url && "Page references open the PDF at the right page."}
    </div>
  );
}
