# ClearCasa frontend (Next.js)

## Connect to the API + database

1. **Backend + DB** — In `backend/`, set `DB_URL` in `.env`, run the API (`uvicorn main:app --reload --port 8000`), and ingest data (`python -m jobs.run_pipeline_job`) so `/master-listings` returns rows.

2. **This app** — Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Set `NEXT_PUBLIC_BACKEND_URL` to your FastAPI base URL (local: `http://127.0.0.1:8000`). Restart `npm run dev`.

3. **CORS** — Backend `CORS_ORIGINS` must list your frontend origin (e.g. `http://localhost:3000`).

## Scripts

- `npm run dev` — development server (default http://localhost:3000)
- `npm run build` — production build

Pages load listings on the **server** (`getServerSideProps`) so the env var must be available when Next runs.

### “fetch failed” / cannot connect

- Prefer **`http://127.0.0.1:8000`** (not `localhost`) in `NEXT_PUBLIC_BACKEND_URL` — Node can resolve `localhost` to IPv6 while uvicorn listens on IPv4 only.
- Ensure the API is up: `curl http://127.0.0.1:8000/healthz`
- Restart `npm run dev` after changing `.env.local`.
