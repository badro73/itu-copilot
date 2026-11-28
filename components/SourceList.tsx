import type { UIMessage } from "ai";

type Passage = { id: string; url: string; page: number | null };
type DocumentGroup = { title: string; passages: Passage[] };

function pageOf(url: string): number | null {
  const match = url.match(/#page=(\d+)$/);
  return match ? Number(match[1]) : null;
}

/** Group the passages by document, keeping the citation numbers [1], [2]... */
function groupByDocument(message: UIMessage, keep: (id: string) => boolean): DocumentGroup[] {
  const groups = new Map<string, DocumentGroup>();
  for (const part of message.parts) {
    if (part.type !== "source-url" || !keep(part.sourceId)) continue;
    const title = part.title ?? part.url;
    const group = groups.get(title) ?? { title, passages: [] };
    group.passages.push({ id: part.sourceId, url: part.url, page: pageOf(part.url) });
    groups.set(title, group);
  }
  return [...groups.values()];
}

function DocumentCard({ group, messageId }: { group: DocumentGroup; messageId: string }) {
  return (
    <div className="rounded-lg border border-slate-200 p-3 text-sm">
      <p className="font-medium text-slate-800">{group.title}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {group.passages.map((passage) => (
          <a
            key={passage.id}
            id={`src-${messageId}-${passage.id}`}
            href={passage.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md bg-brand-50 px-2 py-0.5 text-xs text-brand-700 ring-1 ring-brand-100 hover:bg-brand-600 hover:text-white"
          >
            <span className="font-semibold">[{passage.id}]</span>
            {passage.page ? `page ${passage.page}` : "open"}
          </a>
        ))}
      </div>
    </div>
  );
}

/**
 * Sources of an answer: the documents actually cited first,
 * then the other passages that the search found but the answer did not use.
 */
export function SourceList({ message, citedIds }: { message: UIMessage; citedIds: Set<string> }) {
  const cited = groupByDocument(message, (id) => citedIds.has(id));
  const others = groupByDocument(message, (id) => !citedIds.has(id));
  if (cited.length === 0 && others.length === 0) return null;

  return (
    <div className="mt-4 border-t border-slate-100 pt-3">
      {cited.length > 0 && (
        <>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Sources cited ({cited.length} {cited.length > 1 ? "documents" : "document"})
          </p>
          <div className="grid gap-2">
            {cited.map((group) => (
              <DocumentCard key={group.title} group={group} messageId={message.id} />
            ))}
          </div>
        </>
      )}

      {others.length > 0 && (
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer text-xs text-slate-400 hover:text-slate-600">
            Other passages found but not used ({others.reduce((n, g) => n + g.passages.length, 0)})
          </summary>
          <div className="mt-2 grid gap-2 opacity-80">
            {others.map((group) => (
              <DocumentCard key={group.title} group={group} messageId={message.id} />
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
