import { z } from "zod";

const databaseSchema = z.object({
  DATABASE_URL: z.string().min(1, "DATABASE_URL is missing in .env.local"),
});

const aiSchema = z.object({
  ANTHROPIC_API_KEY: z.string().min(1, "ANTHROPIC_API_KEY is missing in .env.local"),
  ANTHROPIC_MODEL: z.string().min(1).default("claude-sonnet-5-5"),
});

export function databaseConfig() {
  return databaseSchema.parse(process.env);
}

export function aiConfig() {
  return aiSchema.parse(process.env);
}
