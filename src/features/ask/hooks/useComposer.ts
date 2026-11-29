"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";

export function useComposer(busy: boolean, onSend: (text: string) => void) {
  const [input, setInput] = useState("");

  function send() {
    if (!input.trim() || busy) return;
    onSend(input);
    setInput("");
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    send();
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey) return;
    event.preventDefault();
    send();
  }

  return { input, setInput, onSubmit, onKeyDown, canSend: Boolean(input.trim()) };
}
