import type { UIMessage } from "ai";

/** The documents used for an answer, numbered like the citations [1], [2]... */
export function SourceList({ message }: { message: UIMessage }) {
  const sources = message.parts.filter((part) => part.type === "source-url");
  if (sources.length === 0) return null;

  return (
    <div className="mt-4 border-t border-slate-100 pt-3">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
        Sources ({sources.length})
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        {sources.map((source) => (
          <a
            key={source.sourceId}
            id={`src-${message.id}-${source.sourceId}`}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex gap-2 rounded-lg border border-slate-200 p-2.5 text-sm hover:border-brand-600 hover:bg-brand-50"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-brand-100 text-[11px] font-semibold text-brand-700">
              {source.sourceId}
            </span>
            <span className="line-clamp-2 text-slate-700 group-hover:text-brand-900">
              {source.title ?? source.url}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
