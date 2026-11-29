import type { UIMessage } from "ai";
import { agentById } from "@/shared/agents/agents";
import { AgentAvatar } from "@/shared/ui/AgentAvatar";
import { CopyButton } from "@/shared/ui/CopyButton";
import { citedIds, textOf } from "../lib/messages";
import { AnswerMarkdown } from "./AnswerMarkdown";
import { SourceList } from "./SourceList";

function UserBubble({ text }: { text: string }) {
  return (
    <div className="msg-in flex justify-end">
      <div className="max-w-[85%] rounded-2xl rounded-br-md bg-brand-900 px-4 py-2.5 leading-relaxed text-white">{text}</div>
    </div>
  );
}

function AssistantMessage({ message, text }: { message: UIMessage; text: string }) {
  const ada = agentById("ask");
  return (
    <div className="msg-in flex gap-3">
      <span className="flex h-12 w-11 shrink-0 justify-center overflow-hidden rounded-2xl" style={{ background: ada.tint }}>
        <AgentAvatar {...ada.look} size={44} animate={false} />
      </span>
      <div className="min-w-0 flex-1 rounded-2xl rounded-tl-md border border-slate-200 bg-white px-5 py-4 shadow-[0_12px_28px_-22px_rgba(11,42,68,0.4)]">
        <AnswerMarkdown text={text} messageId={message.id} />
        <SourceList message={message} cited={citedIds(text)} />
        {text && (
          <div className="mt-3 flex justify-end">
            <CopyButton text={text} label="Copy answer" variant="link" />
          </div>
        )}
      </div>
    </div>
  );
}

export function ChatMessage({ message }: { message: UIMessage }) {
  const text = textOf(message);
  return message.role === "user" ? <UserBubble text={text} /> : <AssistantMessage message={message} text={text} />;
}
