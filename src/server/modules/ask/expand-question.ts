import { generateText } from "ai";
import { chatModel } from "../../ai/model";
import { EXTRA_QUERIES, parseQueries } from "./parse-queries";

const QUERY_WRITER_RULES =
  "You write search queries for a keyword search engine over official ITU documents " +
  "(Constitution, Convention, resolutions, ITU-T Recommendations, Council reports, UN AI reports). " +
  `Return exactly ${EXTRA_QUERIES} short queries (2 to 6 words each), one per line, no numbering, no quotes. ` +
  "Use the vocabulary of those documents (for example 'Article', 'shall', official names).";

export async function expandQuestion(question: string): Promise<string[]> {
  try {
    const { text } = await generateText({
      model: chatModel(),
      system: QUERY_WRITER_RULES,
      prompt: question,
      maxOutputTokens: 100,
    });
    return [question, ...parseQueries(text)];
  } catch {
    return [question];
  }
}
