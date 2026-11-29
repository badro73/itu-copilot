.DEFAULT_GOAL := help
.PHONY: remote-db test history-clear corpus-download help install env corpus db-up db-schema db-down db-reset psql count ingest dev lint typecheck check build setup

help: ## Show all commands
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'

install: ## Install the Node.js dependencies
	npm install

env: ## Create .env.local from .env.example (then add your API key)
	@if [ -f .env.local ]; then echo ".env.local already exists"; else cp .env.example .env.local && echo "Created .env.local: add your ANTHROPIC_API_KEY"; fi

corpus: ## Use your own documents: create corpus/sources.json from the example
	@if [ -f corpus/sources.json ]; then echo "corpus/sources.json already exists"; else cp corpus/sources.example.json corpus/sources.json && echo "Created corpus/sources.json: list your public ITU documents"; fi

corpus-download: ## Download the public ITU documents and fill corpus/sources.json
	node scripts/download-corpus.mjs

db-up: ## Start PostgreSQL (Docker)
	docker compose up -d
	@echo "Waiting for PostgreSQL..."
	@until docker compose exec -T db pg_isready -U copilot >/dev/null 2>&1; do sleep 1; done
	@echo "PostgreSQL is ready"

db-schema: ## Create the tables (chunks, pages)
	docker compose exec -T db psql -U copilot copilot < db/schema.sql

db-down: ## Stop PostgreSQL (data is kept)
	docker compose down

db-reset: ## Delete the database and start again from zero
	docker compose down -v
	$(MAKE) db-up db-schema

psql: ## Open a SQL console on the database
	docker compose exec db psql -U copilot copilot

count: ## Count the passages loaded in the database
	docker compose exec -T db psql -U copilot copilot -c "SELECT title, COUNT(*) AS passages FROM chunks GROUP BY title ORDER BY title;"

ingest: ## Load the documents of corpus/ into the database
	npm run ingest

dev: ## Start the app on http://localhost:3000
	npm run dev

lint: ## Check the code style
	npm run lint

typecheck: ## Check the TypeScript types
	npm run typecheck

test: ## Run the unit tests
	npm test

check: ## Lint + type check + unit tests
	$(MAKE) lint typecheck test

build: ## Build for production
	npm run build

setup: ## First time: install, .env.local, database, download + load the ITU documents
	$(MAKE) install env db-up db-schema corpus-download ingest
	@echo ""
	@echo "Almost ready: add your ANTHROPIC_API_KEY in .env.local, then run: make dev"

history-clear: ## Delete all saved conversations (history)
	docker compose exec -T db psql -U copilot -d copilot -c "TRUNCATE conversations"

remote-db: ## Create the tables and load the ITU documents into an online database: make remote-db DATABASE_URL="postgres://..."
	@test -n "$(DATABASE_URL)" || (echo 'Usage: make remote-db DATABASE_URL="postgres://..."' && exit 1)
	DATABASE_URL="$(DATABASE_URL)" npx tsx scripts/apply-schema.ts
	DATABASE_URL="$(DATABASE_URL)" npm run ingest
