# GrowthAgent

GrowthAgent is an AI Growth & Agentic Commerce Platform. This repository
contains the M1 foundation: the application boundaries, local development
environment, health endpoints, and pgvector-ready database setup. It does not
yet contain a product catalog, AI assistant, dashboard logic, or application
data models.

## Roadmap

- **M1 · Foundation:** establish the Next.js, FastAPI, PostgreSQL/pgvector,
  testing, and documentation foundation.
- **M2 · Commerce core:** add commerce domain workflows and persistence.
- **M3 · AI assistant:** add the OpenAI Responses API-powered growth assistant.
- **M4 · Growth dashboard:** expose growth insights and commerce operations in
  the frontend.

## Tech stack

- Next.js 15 App Router, React, TypeScript strict mode, Tailwind CSS, and
  shadcn/ui
- FastAPI on Python 3.11 with Uvicorn and Pydantic Settings
- SQLAlchemy async sessions with asyncpg and Alembic
- PostgreSQL 16 with the pgvector extension
- Pytest/httpx and Vitest/React Testing Library
- Docker Compose for local orchestration

## Repository layout

```text
frontend/   Next.js application and UI primitives
backend/    FastAPI application, database setup, and tests
database/   PostgreSQL initialization and seed entrypoint
docs/       Architecture, API, and development guides
```

See [architecture](docs/architecture.md), [API](docs/api.md), and
[development](docs/development.md) for the detailed guides.

## Quick start with Docker Compose

```bash
cp .env.example .env
docker compose up -d
```

Then visit <http://localhost:3000> and
<http://localhost:8000/docs>. The versioned health endpoint is
<http://localhost:8000/api/v1/health>.

## Local setup

Start PostgreSQL with pgvector (or use `docker compose up -d db`), then run
the backend and frontend in separate shells:

```bash
cd backend
python3.11 -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt
uvicorn app.main:app --reload --port 8000
```

```bash
cd frontend
npm install
npm run dev
```

## Environment variables

| Variable | Purpose | Default |
| --- | --- | --- |
| `APP_ENV` | Runtime environment name | `development` |
| `POSTGRES_DB` | PostgreSQL database name | `growthagent` |
| `POSTGRES_USER` | PostgreSQL user | `growthagent` |
| `POSTGRES_PASSWORD` | PostgreSQL password for local development | `growthagent` |
| `POSTGRES_PORT` | Host PostgreSQL port | `5432` |
| `DATABASE_URL` | Async SQLAlchemy connection URL for local runs | local PostgreSQL URL |
| `DOCKER_DATABASE_URL` | Optional Compose override for the backend container | composed from `POSTGRES_*` against the `db` host |
| `BACKEND_PORT` | Host port for the backend container | `8000` |
| `FRONTEND_PORT` | Host port for the frontend container | `3000` |
| `OPENAI_API_KEY` | Future OpenAI integration key | empty |
| `OPENAI_MODEL` | Future OpenAI model name | `gpt-4.1-mini` |
| `BACKEND_CORS_ORIGINS` | Comma-separated allowed browser origins | `http://localhost:3000` |
| `NEXT_PUBLIC_API_URL` | Backend base URL exposed to the browser | `http://localhost:8000` |
