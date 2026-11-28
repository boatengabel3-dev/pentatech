-- =====================================================================
-- PENTATECH — Complete Supabase PostgreSQL Schema, RLS & Storage Setup
-- Run this file in: Supabase Dashboard -> SQL Editor -> New query.
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------- tables
create table if not exists public.admins (
  email text primary key,
  created_at timestamptz not null default now()
);

create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  collection text not null,
  data jsonb not null default '{}'::jsonb,
  position integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists items_collection_position_idx
  on public.items (collection, position);

create index if not exists items_published_idx
  on public.items (published);

create table if not exists public.blocks (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('contact', 'application')),
  data jsonb not null,
  status text not null default 'new' check (status in ('new', 'read', 'accepted', 'declined')),
  created_at timestamptz not null default now()
);

create index if not exists submissions_created_at_idx
  on public.submissions (created_at desc);

create index if not exists submissions_kind_status_idx
  on public.submissions (kind, status);

-- ---------------------------------------------------------------- triggers
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists items_set_updated_at on public.items;
create trigger items_set_updated_at
  before update on public.items
  for each row execute function public.set_updated_at();

drop trigger if exists blocks_set_updated_at on public.blocks;
create trigger blocks_set_updated_at
  before update on public.blocks
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------- admin check
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.admins
    where lower(trim(email)) = lower(trim(coalesce(auth.jwt() ->> 'email', '')))
  );
$$;

-- ---------------------------------------------------------------- row level security
alter table public.admins enable row level security;
alter table public.items enable row level security;
alter table public.blocks enable row level security;
alter table public.submissions enable row level security;

-- admins: locked down (read only via security definer is_admin())
drop policy if exists "admins no direct access" on public.admins;
create policy "admins no direct access" on public.admins
  for select using (false);

-- items: public reads published items; admins read/write all items
drop policy if exists "items public read" on public.items;
create policy "items public read" on public.items
  for select using (published or public.is_admin());

drop policy if exists "items admin write" on public.items;
create policy "items admin write" on public.items
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- blocks: public reads; admins read/write
drop policy if exists "blocks public read" on public.blocks;
create policy "blocks public read" on public.blocks
  for select using (true);

drop policy if exists "blocks admin write" on public.blocks;
create policy "blocks admin write" on public.blocks
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- submissions: anyone can submit; only admins can view, update status, or delete
drop policy if exists "submissions public insert" on public.submissions;
create policy "submissions public insert" on public.submissions
  for insert to anon, authenticated
  with check (kind in ('contact', 'application') and status = 'new');

drop policy if exists "submissions admin all" on public.submissions;
create policy "submissions admin all" on public.submissions
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------- grants & schema cache reload
grant usage on schema public to anon, authenticated;
grant select on public.items, public.blocks to anon, authenticated;
grant insert, update, delete on public.items, public.blocks to authenticated;
grant insert on public.submissions to anon, authenticated;
grant select, update, delete on public.submissions to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------- storage (media bucket)
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "media public read" on storage.objects;
create policy "media public read" on storage.objects
  for select using (bucket_id = 'media');

drop policy if exists "media admin write" on storage.objects;
create policy "media admin write" on storage.objects
  for all to authenticated
  using (bucket_id = 'media' and public.is_admin())
  with check (bucket_id = 'media' and public.is_admin());

-- Force PostgREST to immediately pick up new tables and grants
notify pgrst, 'reload schema';

-- ---------------------------------------------------------------- admin bootstrap
-- 1) Create an Auth user in Supabase: Authentication -> Users -> Add user
-- 2) Register that email as an admin (replace with your email):
-- insert into public.admins (email) values ('admin@pentatech.org') on conflict do nothing;
-- 3) Sign in at /admin and click "Import starter content" on the Dashboard.
