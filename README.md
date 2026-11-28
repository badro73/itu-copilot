# ITU Copilot – Ask ITU AI

A small demo of an internal AI assistant for ITU staff.
**Ask ITU AI** answers questions **only from public ITU documents** and **cites its sources**,
so every answer can be checked.

Built by Badreddine BOUKHALFA as a portfolio project for ITU's internal AI and automation work.

## How it works

1. **Ingestion** – public ITU documents (PDF, .txt, .md) are split into overlapping passages of about 800 words and stored in PostgreSQL.
2. **Retrieval** – for each question, PostgreSQL full-text search (`tsvector` + `websearch_to_tsquery`) returns the 5 most relevant passages.
3. **Grounded answer** – the passages are numbered `[1]…[5]` and sent to the model with strict instructions: answer only from them, cite every fact, and say so when the answer is not there.
4. **Sources in the UI** – the numbered sources are streamed with the answer and shown as links.

## Responsible AI choices

- Answers are grounded in the documents and always cite their sources.
- The assistant says "I could not find this…" instead of inventing.
- Only public documents are used. No personal data is stored. A disclaimer is shown in the UI.

## Run it locally

Requirements: Node.js 20+, Docker, an Anthropic API key, `make`.

```bash
make setup     # install, create .env.local and corpus/sources.json, start PostgreSQL, create the table
# 1. add your ANTHROPIC_API_KEY in .env.local
# 2. put public ITU documents in corpus/files/ and list them in corpus/sources.json
make ingest    # load the documents
make dev       # open http://localhost:3000
```

Run `make` to see all commands (database console, reset, passage count, lint, build...).

## Tech stack

Next.js (App Router) · TypeScript · Vercel AI SDK · Anthropic Claude · PostgreSQL full-text search · Tailwind CSS · Docker

## Roadmap

- **Meeting Assistant** – turn meeting notes into a summary, decisions and action items.
- **Report Drafter** – summarise long documents and draft a first version of a report.
- Semantic search with **pgvector** embeddings, combined with full-text search.
- Deployment on Vercel.
