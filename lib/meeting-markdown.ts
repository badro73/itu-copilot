import type { DeepPartial } from "ai";
import type { MeetingNotes } from "./meeting-schema";

/** Turn the (possibly partial) result into Markdown, to paste in an email, Teams or a wiki. */
export function meetingToMarkdown(n: DeepPartial<MeetingNotes>): string {
  const list = (items?: Array<string | undefined>) =>
    items?.length ? items.filter(Boolean).map((item) => `- ${item}`).join("\n") : "- None";

  const actions = n.actions?.length
    ? [
        "| Task | Owner | Due |",
        "| --- | --- | --- |",
        ...n.actions.map((a) => `| ${a?.task ?? ""} | ${a?.owner ?? ""} | ${a?.due ?? ""} |`),
      ].join("\n")
    : "- None";

  return [
    `# ${n.title ?? "Meeting summary"}`,
    "## Summary",
    n.summary ?? "",
    "## Decisions",
    list(n.decisions),
    "## Action items",
    actions,
    "## Open questions",
    list(n.openQuestions),
  ].join("\n\n");
}
