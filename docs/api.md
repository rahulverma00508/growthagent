# GrowthAgent API

The M1 API is intentionally limited to health checks.

## Endpoints

### `GET /health`

Returns `{"status":"ok"}` for a process-level health check.

### `GET /api/v1/health`

Returns `{"status":"ok"}` through the versioned API router.

Interactive OpenAPI documentation is available at
[`http://localhost:8000/docs`](http://localhost:8000/docs) when the backend is
running. The OpenAPI JSON document is available at
[`http://localhost:8000/openapi.json`](http://localhost:8000/openapi.json).
