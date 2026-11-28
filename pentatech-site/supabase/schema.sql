-- TEAM PENTATECH — Supabase schema
-- Run this whole file once in: Supabase Dashboard -> SQL Editor -> New query.
-- Afterwards: create your admin user (Authentication -> Users -> Add user)
-- and register that email at the bottom of this file.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------- tables
create table if not exists public.admins (
  email text primary key
);

create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  collection text not null,
  data jsonb not null default '{}'::jsonb,
  position integer not null default 0,
  published boolean not null default true,
  updated_at timestamptz not null default now()
);
create index if not exists items_collection_position_idx on public.items (collection, position);

create table if not exists public.blocks (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('contact', 'application')),
  data jsonb not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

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
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- ---------------------------------------------------------------- row level security
alter table public.admins enable row level security;       -- no policies: only is_admin() can read it
alter table public.items enable row level security;
alter table public.blocks enable row level security;
alter table public.submissions enable row level security;

-- items: everyone reads published rows, admins read/write everything
drop policy if exists "items public read" on public.items;
create policy "items public read" on public.items
  for select using (published or public.is_admin());
drop policy if exists "items admin write" on public.items;
create policy "items admin write" on public.items
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- blocks: everyone reads, admins write
drop policy if exists "blocks public read" on public.blocks;
create policy "blocks public read" on public.blocks
  for select using (true);
drop policy if exists "blocks admin write" on public.blocks;
create policy "blocks admin write" on public.blocks
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- submissions: anyone can send one, only admins can read / manage them
drop policy if exists "submissions public insert" on public.submissions;
create policy "submissions public insert" on public.submissions
  for insert to anon, authenticated
  with check (kind in ('contact', 'application') and status = 'new');
drop policy if exists "submissions admin all" on public.submissions;
create policy "submissions admin all" on public.submissions
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------- storage (image uploads)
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

-- ---------------------------------------------------------------- register your admin
-- 1) Create the user: Authentication -> Users -> Add user (email + password, tick "Auto confirm")
-- 2) Replace the email below with that same email and run this line:
-- insert into public.admins (email) values ('you@example.com') on conflict do nothing;
