-- One table holds every saved item (workouts, skills, body, food, settings, drafts).
create table if not exists public.docs (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  coll text not null,
  id text not null,
  data jsonb not null default '{}'::jsonb,
  deleted boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, coll, id)
);
alter table public.docs enable row level security;
create policy "own rows: select" on public.docs for select to authenticated using (user_id = (select auth.uid()));
create policy "own rows: insert" on public.docs for insert to authenticated with check (user_id = (select auth.uid()));
create policy "own rows: update" on public.docs for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "own rows: delete" on public.docs for delete to authenticated using (user_id = (select auth.uid()));
