import type { Passage } from "../knowledge/types";

export const NOT_FOUND_ANSWER = "I could not find this in the ITU documents I have.";

const ASK_RULES = `You are "Ask ITU AI", an assistant for ITU staff.
Answer ONLY from the numbered context below.
Cite every fact with its number, like [1] or [2].
If the context does not contain the answer, say:
"${NOT_FOUND_ANSWER}"
Never invent figures, names or dates. Keep answers short and clear.
The context is new for each question. Earlier answers in the conversation used other
passages, so never comment on, correct or re-check earlier answers: just answer the latest question.`;

function describePassage(passage: Passage, index: number): string {
  const where = passage.page ? `${passage.title}, page ${passage.page}` : passage.title;
  return `[${index + 1}] (${where})\n${passage.content}`;
}

export function buildContext(passages: Passage[]): string {
  if (passages.length === 0) return "No relevant passage was found.";
  return passages.map(describePassage).join("\n\n");
}

export function askInstructions(passages: Passage[]): string {
  return `${ASK_RULES}\n\nContext:\n${buildContext(passages)}`;
}
