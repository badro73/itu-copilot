import type { DeepPartial } from "ai";
import type { MeetingNotes } from "@/shared/meetings/meeting-schema";

type Action = DeepPartial<MeetingNotes["actions"][number]> | undefined;

function bulletList(items?: Array<string | undefined>): string {
  const clean = (items ?? []).filter(Boolean);
  return clean.length ? clean.map((item) => `- ${item}`).join("\n") : "- None";
}

function actionTable(actions?: Action[]): string {
  if (!actions?.length) return "- None";
  const rows = actions.map((action) => `| ${action?.task ?? ""} | ${action?.owner ?? ""} | ${action?.due ?? ""} |`);
  return ["| Task | Owner | Due |", "| --- | --- | --- |", ...rows].join("\n");
}

export function meetingToMarkdown(notes: DeepPartial<MeetingNotes>): string {
  return [
    `# ${notes.title ?? "Meeting summary"}`,
    "## Summary",
    notes.summary ?? "",
    "## Decisions",
    bulletList(notes.decisions),
    "## Action items",
    actionTable(notes.actions),
    "## Open questions",
    bulletList(notes.openQuestions),
  ].join("\n\n");
}
