-- Execute no SQL Editor do seu projeto Supabase.
begin;
create table if not exists public.planner_sync (
 user_id uuid primary key references auth.users(id) on delete cascade,
 revision uuid not null default gen_random_uuid(),
 bundle jsonb not null check (jsonb_typeof(bundle)='object' and pg_column_size(bundle)<=10000000),
 updated_at timestamptz not null default now()
);
alter table public.planner_sync enable row level security;
revoke all on public.planner_sync from public, anon, authenticated;
grant select, insert, update on public.planner_sync to authenticated;
drop policy if exists planner_read on public.planner_sync;
create policy planner_read on public.planner_sync for select to authenticated using ((select auth.uid())=user_id);
drop policy if exists planner_insert on public.planner_sync;
create policy planner_insert on public.planner_sync for insert to authenticated with check ((select auth.uid())=user_id);
drop policy if exists planner_update on public.planner_sync;
create policy planner_update on public.planner_sync for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
commit;
