import type { Passage } from "./search";

export const ASK_ITU_INSTRUCTIONS = `You are "Ask ITU AI", an assistant for ITU staff.
Answer ONLY from the numbered context below.
Cite every fact with its number, like [1] or [2].
If the context does not contain the answer, say:
"I could not find this in the ITU documents I have."
Never invent figures, names or dates. Keep answers short and clear.
The context is new for each question. Earlier answers in the conversation used other
passages, so never comment on, correct or re-check earlier answers: just answer the latest question.`;

/** Number the passages [1], [2]... so the model can cite them. */
export function buildContext(passages: Passage[]): string {
  if (passages.length === 0) return "No relevant passage was found.";
  return passages
    .map((p, i) => {
      const where = p.page ? `${p.title}, page ${p.page}` : p.title;
      return `[${i + 1}] (${where})\n${p.content}`;
    })
    .join("\n\n");
}
