import { MAX_NOTES_CHARS, MIN_NOTES_CHARS } from "@/shared/meetings/meeting-schema";

export type NotesStatus = { length: number; tooLong: boolean; valid: boolean };

export function notesStatus(notes: string): NotesStatus {
  const length = notes.length;
  const tooLong = length > MAX_NOTES_CHARS;
  return { length, tooLong, valid: notes.trim().length >= MIN_NOTES_CHARS && !tooLong };
}

export function isNotStated(value: string): boolean {
  return value.trim().toLowerCase() === "not stated";
}
