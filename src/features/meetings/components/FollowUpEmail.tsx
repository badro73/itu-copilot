import type { DeepPartial } from "ai";
import type { MeetingNotes } from "@/shared/meetings/meeting-schema";
import { CopyButton } from "@/shared/ui/CopyButton";
import { ResultCard } from "./ResultCard";

type Props = { email?: DeepPartial<MeetingNotes["followUpEmail"]>; done: boolean };

export function FollowUpEmail({ email, done }: Props) {
  const copy = done && email?.body ? <CopyButton text={`Subject: ${email.subject ?? ""}\n\n${email.body}`} label="Copy email" /> : undefined;
  return (
    <ResultCard title="Follow-up email (draft)" action={copy}>
      <p className="text-sm font-medium text-slate-800">{email?.subject ?? <span className="text-slate-300">…</span>}</p>
      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{email?.body}</p>
      <p className="mt-3 text-xs text-slate-500">Review before sending: it is a draft, nothing is sent automatically.</p>
    </ResultCard>
  );
}
