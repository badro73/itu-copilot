"use client";

import { experimental_useObject as useObject } from "@ai-sdk/react";
import { useRef, useState } from "react";
import { meetingSchema, type MeetingNotes } from "@/shared/meetings/meeting-schema";
import { useSavedConversation } from "@/features/history/hooks/useSavedConversation";
import { notesStatus } from "../lib/notes-status";

type MeetingHistory = { notes: string; result: MeetingNotes };

export function useMeetingAnalysis() {
  const [notes, setNotes] = useState("");
  const [editing, setEditing] = useState(true);
  const [saved, setSaved] = useState<MeetingNotes | null>(null);
  const analysedNotes = useRef("");

  const analysis = useObject({
    api: "/api/meeting",
    schema: meetingSchema,
    onFinish: ({ object }) => object && history.save(object.title, { notes: analysedNotes.current, result: object }),
  });

  const history = useSavedConversation<MeetingHistory>("meetings", ({ data }) => {
    analysis.clear();
    setNotes(data.notes);
    setSaved(data.result);
    setEditing(false);
  });

  function analyse() {
    if (!notesStatus(notes).valid || analysis.isLoading) return;
    analysedNotes.current = notes;
    setSaved(null);
    setEditing(false);
    analysis.submit({ notes });
  }

  function startOver() {
    analysis.stop();
    analysis.clear();
    setSaved(null);
    setNotes("");
    setEditing(true);
    history.reset();
  }

  const result = analysis.object ?? saved ?? undefined;
  return { notes, setNotes, status: notesStatus(notes), editing, edit: () => setEditing(true), result, analysis, analyse, startOver };
}
