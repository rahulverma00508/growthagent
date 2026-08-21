# Development

## Docker Compose

1. Copy `.env.example` to `.env` and adjust values as needed.
2. Start the database, backend, and frontend:

   ```bash
   docker compose up -d
   ```

3. Open <http://localhost:3000>. The API docs are at
   <http://localhost:8000/docs>.

`DATABASE_URL` in `.env` is the connection string for running the backend
directly on the host, so it uses `localhost`. The Compose backend intentionally
does not use that value: it composes a connection string with the `db`
hostname from `POSTGRES_*`. Set `DOCKER_DATABASE_URL` only when a custom
Docker-side connection string is needed.

The database initialization enables pgvector on first volume creation. To
stop services while preserving data, run `docker compose down`; to remove the
database volume as well, run `docker compose down -v`.

## Local services

### Backend

```bash
cd backend
python3.11 -m venv .venv
source .venv/bin/activate
pip install -r requirements-dev.txt
uvicorn app.main:app --reload --port 8000
```

Run backend checks from `backend/`:

```bash
ruff check .
pytest
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Run frontend checks from `frontend/`:

```bash
npm run lint
npx tsc --noEmit
npm run build
npm test
```
