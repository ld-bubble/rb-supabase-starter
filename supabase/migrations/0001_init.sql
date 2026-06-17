-- Starter schema: a single `notes` table the demo UI reads/writes.
-- The scaffold agent replaces this with the tables the user's app actually needs.

create table if not exists notes (
  id uuid primary key default gen_random_uuid(),
  body text not null,
  created_at timestamptz not null default now()
);

alter table notes enable row level security;

-- Demo policies: the anon key may read + insert. Fine for a sandbox/demo; tighten
-- (per-user ownership, auth.uid()) before real users sign up.
drop policy if exists "anon read notes" on notes;
create policy "anon read notes" on notes for select using (true);

drop policy if exists "anon insert notes" on notes;
create policy "anon insert notes" on notes for insert with check (true);

insert into notes (body) values
  ('Welcome to your new app ✨'),
  ('Describe a change in Reverse Bubble and an agent will build it.');
