import "server-only";
import { createAnthropic } from "@ai-sdk/anthropic";
import { aiConfig } from "../config/env";

export function chatModel() {
  const { ANTHROPIC_API_KEY, ANTHROPIC_MODEL } = aiConfig();
  return createAnthropic({ apiKey: ANTHROPIC_API_KEY })(ANTHROPIC_MODEL);
}
