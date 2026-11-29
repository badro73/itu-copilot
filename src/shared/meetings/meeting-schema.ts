import { z } from "zod";

export const NOT_STATED = "Not stated";
export const MAX_NOTES_CHARS = 30_000;
export const MIN_NOTES_CHARS = 20;

const notStatedHint = `Write "${NOT_STATED}" if the notes do not say it.`;

export const meetingSchema = z.object({
  title: z.string().describe("Short title of the meeting, taken from the notes."),
  summary: z.string().describe("3 to 5 sentences: what the meeting was about and its main outcome."),
  decisions: z.array(z.string()).describe("Decisions that were clearly taken. Empty if none."),
  actions: z
    .array(
      z.object({
        task: z.string().describe("What has to be done, starting with a verb."),
        owner: z.string().describe(`Who will do it, as written in the notes. ${notStatedHint}`),
        due: z.string().describe(`Deadline, as written in the notes. ${notStatedHint}`),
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

export const meetingRequestSchema = z.object({
  notes: z
    .string()
    .trim()
    .min(MIN_NOTES_CHARS, "Please paste the meeting notes first.")
    .max(MAX_NOTES_CHARS, `The notes are too long (max ${MAX_NOTES_CHARS} characters).`),
});
