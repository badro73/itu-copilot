import type { UIMessage } from "ai";
import { countLinks, groupSources, type DocumentSources } from "../lib/sources";

function DocumentCard({ group, messageId }: { group: DocumentSources; messageId: string }) {
  return (
    <div className="rounded-lg border border-slate-200 p-3 text-sm">
      <p className="font-medium text-slate-800">{group.title}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {group.links.map((link) => (
          <a
            key={link.id}
            id={`src-${messageId}-${link.id}`}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md bg-brand-50 px-2 py-0.5 text-xs text-brand-700 ring-1 ring-brand-100 hover:bg-brand-600 hover:text-white"
          >
            <span className="font-semibold">[{link.id}]</span>
            {link.page ? `page ${link.page}` : "open"}
          </a>
        ))}
      </div>
    </div>
  );
}

function DocumentCards({ groups, messageId }: { groups: DocumentSources[]; messageId: string }) {
  return (
    <div className="grid gap-2">
      {groups.map((group) => (
        <DocumentCard key={group.title} group={group} messageId={messageId} />
      ))}
    </div>
  );
}

export function SourceList({ message, cited }: { message: UIMessage; cited: Set<string> }) {
  const used = groupSources(message, (id) => cited.has(id));
  const unused = groupSources(message, (id) => !cited.has(id));
  if (used.length === 0 && unused.length === 0) return null;

  return (
    <div className="mt-4 border-t border-slate-100 pt-3">
      {used.length > 0 && (
        <>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Sources cited ({used.length} {used.length > 1 ? "documents" : "document"})
          </p>
          <DocumentCards groups={used} messageId={message.id} />
        </>
      )}
      {unused.length > 0 && (
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer text-xs text-slate-500 hover:text-slate-700">
            Other passages found but not used ({countLinks(unused)})
          </summary>
          <div className="mt-2 opacity-80">
            <DocumentCards groups={unused} messageId={message.id} />
          </div>
        </details>
      )}
    </div>
  );
}
