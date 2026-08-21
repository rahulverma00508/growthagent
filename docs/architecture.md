# GrowthAgent architecture

GrowthAgent is an AI Growth & Agentic Commerce Platform. M1 establishes
boundaries without implementing product features.

## Folder structure

- `frontend/`: Next.js 15 App Router application, UI primitives, API client,
  and shared frontend types.
- `backend/`: FastAPI application, environment configuration, async database
  session factory, Alembic setup, and HTTP tests.
- `database/`: PostgreSQL initialization and a placeholder seed entrypoint.
- `docs/`: architecture, API, and development documentation.

## Planned module boundaries

### Commerce core (M2)

The commerce module will own catalog, inventory, orders, and commerce
workflows. It will expose stable service interfaces and API schemas to the
other module, while keeping persistence details inside the backend.

### AI growth assistant (M3)

The AI module will own assistant orchestration, prompt and tool boundaries,
OpenAI Responses API integration, and growth recommendations. It may consume
commerce interfaces but must not reach into commerce persistence directly.

The M4 growth dashboard will compose outputs from both modules in the
frontend; dashboard presentation should not become a dependency of either
backend domain module.
