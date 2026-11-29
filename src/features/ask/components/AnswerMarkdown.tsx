import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { linkCitations } from "../lib/messages";

const components: Components = {
  a: ({ href, children }) =>
    href?.startsWith("#src-") ? (
      <a
        href={href}
        className="mx-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded bg-brand-100 px-1 align-text-top text-[11px] font-semibold text-brand-700 no-underline hover:bg-brand-600 hover:text-white"
      >
        {children}
      </a>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" className="text-brand-600 underline">
        {children}
      </a>
    ),
};

export function AnswerMarkdown({ text, messageId }: { text: string; messageId: string }) {
  return (
    <div className="answer text-[15px] leading-relaxed text-slate-700">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {linkCitations(text, messageId)}
      </ReactMarkdown>
    </div>
  );
}
