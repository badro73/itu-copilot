import { z } from "zod";

const NOT_STATED = 'Write "Not stated" if the notes do not say it.';

/** What the Meeting Assistant extracts from meeting notes. Shared by the API and the page. */
export const meetingSchema = z.object({
  title: z.string().describe("Short title of the meeting, taken from the notes."),
  summary: z.string().describe("3 to 5 sentences: what the meeting was about and its main outcome."),
  decisions: z.array(z.string()).describe("Decisions that were clearly taken. Empty if none."),
  actions: z
    .array(
      z.object({
        task: z.string().describe("What has to be done, starting with a verb."),
        owner: z.string().describe(`Who will do it, as written in the notes. ${NOT_STATED}`),
        due: z.string().describe(`Deadline, as written in the notes. ${NOT_STATED}`),
      }),
    )
    .describe("Action items. Only tasks somebody agreed or was asked to do."),
  openQuestions: z.array(z.string()).describe("Points left open or to be discussed again. Empty if none."),
  followUpEmail: z.object({
    subject: z.string(),
    body: z.string().describe("Short, polite follow-up email to the participants, plain text, no signature name."),
  }),
});

export type MeetingNotes = z.infer<typeof meetingSchema>;

/** Longest notes we accept, to keep cost and response time reasonable. */
export const MAX_NOTES_CHARS = 30_000;
