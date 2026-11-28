import { anthropic } from "@ai-sdk/anthropic";
import { generateText } from "ai";

/**
 * Ask the model for a few keyword searches, the way a person would try several
 * search terms. Example: "What are the functions of the ITU Council?" can become
 * "Council functions", "Article 10 The Council", "Council shall consider".
 * If anything fails, we simply search with the original question.
 */
export async function expandQuestion(question: string): Promise<string[]> {
  try {
    const { text } = await generateText({
      model: anthropic(process.env.ANTHROPIC_MODEL ?? "claude-sonnet-5-5"),
      system:
        "You write search queries for a keyword search engine over official ITU documents " +
        "(Constitution, Convention, resolutions, ITU-T Recommendations, Council reports, UN AI reports). " +
        "Return exactly 3 short queries (2 to 6 words each), one per line, no numbering, no quotes. " +
        "Use the vocabulary of those documents (for example 'Article', 'shall', official names).",
      prompt: question,
      maxOutputTokens: 100,
    });
    const queries = text
      .split("\n")
      .map((line) => line.replace(/^[-*\d.\s"]+|"$/g, "").trim())
      .filter((line) => line.length > 1)
      .slice(0, 3);
    return [question, ...queries];
  } catch {
    return [question];
  }
}
