# ADR-0001: Modular architecture with CQS for ITU Copilot

**Status:** Accepted
**Date:** 2026-11-28
**Deciders:** Badreddine BOUKHALFA

## Context

ITU Copilot grew from one agent to three (Ask ITU AI, Meeting Assistant, Report Drafter) plus a shared history.
The code had reached its limits:

- pages of 200 to 380 lines mixing state, API calls, history and display;
- a flat `lib/` folder mixing server code (database, AI) and browser code;
- API routes doing validation, data access, prompt building and streaming in one place;
- hand-written validation, inconsistent error responses, no automated tests.

The project must stay small, readable by one developer, and show professional practice to reviewers.

## Decision

Organise the code by **layer** on the server and by **feature** in the browser, keep **reads and writes separate (CQS)**,
and test the pure logic.

```
src/
  app/                Next.js routes only: validate → call one use case → respond
  server/
    config/           environment variables checked with Zod
    db/  ai/          PostgreSQL pool, Claude model
    http/             handle(), validate(), HttpError, error responses
    modules/
      knowledge/      ingestion (commands) and queries (search, documents)
      ask/            answer-question use case, prompt, conversation rules
      meetings/       analyse-meeting use case
      reports/        draft-report use case, request reading, document text
      history/        queries/ and commands/
  shared/             code used by both sides: schemas, constants, agents, UI components
  features/           one folder per screen: components/, hooks/, lib/ (pure functions)
tests/unit/           Vitest tests of the pure logic
```

Rules:

1. **Routes are thin.** A route only validates its input, calls one use case and returns the response.
2. **One responsibility per file.** Functions stay short; React components are split when they do more than one thing.
3. **CQS.** History and knowledge expose queries (read) and commands (write) in separate files.
4. **Validation at the edge.** Every input goes through a Zod schema; errors are `{ "error": "…" }` with the right status.
5. **Server code stays on the server.** Modules that call the model import `server-only`.
6. **Pure logic is tested.** Chunking, ranking merge, prompts, citations, page links, Markdown and validation.
7. **No comments.** Names carry the meaning; design reasons live in this ADR and the README.

## Options considered

### Option A: Keep the flat structure and split big files
| Dimension | Assessment |
|-----------|------------|
| Complexity | Low |
| Readability | Medium: still no clear boundaries |
| Testability | Low |

### Option B: Modules + CQS + unit tests (chosen)
| Dimension | Assessment |
|-----------|------------|
| Complexity | Medium |
| Readability | High: one place for each concern |
| Testability | High for pure logic |

### Option C: Full CQRS (command/query buses, handlers, separate read models)
| Dimension | Assessment |
|-----------|------------|
| Complexity | High |
| Readability | Lower: many indirections for 3 agents |
| Benefit | None at this size: one database, no event sourcing, no scaling issue |

## Trade-off analysis

Full CQRS solves problems this project does not have (separate read/write stores, high write volume, event history).
It would add buses and handlers that a reviewer would read as over-engineering. CQS keeps the useful part:
reads and writes are separate and easy to find. Dependency inversion is kept light: use cases depend on small
functions (search, model, store) that can be replaced in tests, without a DI container.

## Consequences

- Easier: finding code, adding a fourth agent (one module + one feature), testing logic, reviewing changes.
- Harder: more files (117 instead of 40); imports are longer.
- To revisit: integration tests against a real PostgreSQL (Testcontainers), and repository interfaces
  if a second database or vector store (pgvector) is added.

## Action items

1. [x] Move to `src/` with `server/`, `shared/`, `features/`.
2. [x] Thin routes with `handle()` + Zod validation.
3. [x] Split pages into components and hooks.
4. [x] Vitest unit tests (`make test`).
5. [ ] Integration tests for the SQL queries.
6. [ ] Playwright end-to-end test of the three agents.
