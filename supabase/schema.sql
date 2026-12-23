-- Mochi Nook: leaderboard table. Run this ONCE in Supabase: SQL Editor > New query > paste > Run.

create table if not exists public.board (
  id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null check (octet_length(data::text) < 4000),
  updated_at timestamptz not null default now()
);

alter table public.board enable row level security;

-- Anyone signed in (including anonymous guests) can read the leaderboard.
create policy "board readable by signed-in users" on public.board
  for select to authenticated using (true);

-- Everyone can only create, change or delete their OWN row.
create policy "board insert own row" on public.board
  for insert to authenticated with check ((select auth.uid()) = id);
create policy "board update own row" on public.board
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "board delete own row" on public.board
  for delete to authenticated using ((select auth.uid()) = id);

-- Live updates for the leaderboard.
alter publication supabase_realtime add table public.board;

-- Optional, later: remove people who have not studied for 60 days.
-- delete from public.board where updated_at < now() - interval '60 days';
