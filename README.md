# Reverse Bubble starter (Vite + React + Supabase)

The starting point for apps created with Reverse Bubble's **"create a new app"** flow.
It's a small, working, preview-ready app (a notes board) on the golden-path stack:

- **Vite + React + TypeScript** — a single static frontend, trivial to preview and deploy.
- **Supabase** — Postgres + auth + storage, reached from the client via
  `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`.

When you create an app, RB creates a repo from this template, injects the Supabase
env into the preview, parses it onto the canvas, then a scaffold agent reshapes it
into the app you described.

## Boots without a backend
If the Supabase env isn't set, the app still renders and shows a "connect a backend"
banner — so the preview is always something to look at.

## Local dev
```bash
npm install
cp .env.local.example .env.local   # add your Supabase URL + anon key
npm run dev
```

## Database
Schema lives in `supabase/migrations/`. Add tables there so the schema travels with
the repo. Only the **anon** key belongs in client code — never a service-role key.

## Publishing this as the RB template
This directory is the source of truth. To (re)publish it as the GitHub template repo
the create flow points at, run `scripts/publish-starter-template.mjs` from the RB repo.
