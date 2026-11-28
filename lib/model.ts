import { anthropic } from "@ai-sdk/anthropic";

/** The Claude model used by every agent (set ANTHROPIC_MODEL in .env.local to change it). */
export function chatModel() {
  return anthropic(process.env.ANTHROPIC_MODEL ?? "claude-sonnet-5-5");
}
