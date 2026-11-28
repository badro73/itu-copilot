# ITU Copilot

A small demo of internal AI assistants for ITU staff:

- **Ask ITU AI** answers questions **only from public ITU documents** and **cites its sources**, so every answer can be checked.
- **Meeting Assistant** turns meeting notes or a transcript into a summary, decisions, action items (owner, deadline) and a draft follow-up email.

Built by Badreddine BOUKHALFA as a portfolio project for ITU's internal AI and automation work.

## How Ask ITU AI works

1. **Ingestion** – public ITU documents (PDF, .txt, .md) are split into overlapping passages of about 500 words (short pages are merged) and stored in PostgreSQL.
2. **Query expansion** – the model rewrites the question into a few keyword searches, like a person trying several search terms.
3. **Retrieval** – PostgreSQL full-text search scores passages, giving more weight to rare words (TF-IDF style), and keeps the 8 best.
4. **Grounded answer** – the passages are numbered `[1]…[8]` and sent to the model with strict instructions: answer only from them, cite every fact, and say so when the answer is not there.
5. **Sources in the UI** – sources are grouped by document; each link opens the PDF at the cited page.

## How Meeting Assistant works

1. The user pastes notes (or opens a .txt / Teams .vtt transcript), or loads a fictional example.
2. The model returns **structured output** validated by a Zod schema (`lib/meeting-schema.ts`): title, summary, decisions, action items, open questions, follow-up email.
3. The result is **streamed** and the page fills in as it arrives (`useObject`).
4. Missing owners or deadlines are marked **"Not stated"** instead of being guessed. Nothing is sent automatically: the email is a draft to review. The result can be copied as Markdown.

## Responsible AI choices

- Answers are grounded in the documents and always cite their sources.
- The assistant says "I could not find this…" instead of inventing.
- Only public documents are used. No personal data is stored. A disclaimer is shown in the UI.
- Meeting notes are treated as data, not instructions, and are not stored. Users are told not to paste confidential information.

## Run it locally

Requirements: Node.js 20+, Docker, an Anthropic API key, `make`.

```bash
make setup     # install, create .env.local and corpus/sources.json, start PostgreSQL, create the table
# 1. add your ANTHROPIC_API_KEY in .env.local
# 2. put public ITU documents in corpus/files/ and list them in corpus/sources.json
make ingest    # load the documents
make dev       # open http://localhost:3000 (Meeting Assistant: /meetings)
```

Run `make` to see all commands (database console, reset, passage count, lint, build...).

## Tech stack

Next.js (App Router) · TypeScript · Vercel AI SDK · Anthropic Claude · PostgreSQL full-text search · Tailwind CSS · Docker

## Roadmap

- **Report Drafter** – summarise long documents and draft a first version of a report.
- Semantic search with **pgvector** embeddings, combined with full-text search.
- Deployment on Vercel.
