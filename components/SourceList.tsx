import type { UIMessage } from "ai";

/** The documents used for an answer, numbered like the citations [1], [2]... */
export function SourceList({ message }: { message: UIMessage }) {
  const sources = message.parts.filter((part) => part.type === "source-url");
  if (sources.length === 0) return null;

  return (
    <div className="mt-3 border-t border-zinc-200 pt-2 text-sm">
      <p className="font-medium text-zinc-600">Sources</p>
      <ol className="mt-1 space-y-1">
        {sources.map((source) => (
          <li key={source.sourceId}>
            <span className="text-zinc-500">[{source.sourceId}] </span>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-700 underline hover:text-sky-900"
            >
              {source.title ?? source.url}
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
