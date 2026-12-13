-- Website Card — initial schema
-- Project: heartedblueshy (Supabase hosted, database `postgres`)
--
-- Tables
--   public.admins  : daftar user yang boleh mengelola card
--   public.cards   : satu baris = satu website card + seluruh isinya (JSONB)
--
-- Storage
--   bucket `card-media` (public read, admin write)

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Admins
-- ---------------------------------------------------------------------------

create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  email      text,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

drop policy if exists "admins can read themselves" on public.admins;
create policy "admins can read themselves"
  on public.admins
  for select
  to authenticated
  using (user_id = auth.uid());

-- ---------------------------------------------------------------------------
-- Helper functions
-- ---------------------------------------------------------------------------

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins where user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- Used by the login screen to know whether the first admin has been created.
create or replace function public.has_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins);
$$;

revoke all on function public.has_admin() from public;
grant execute on function public.has_admin() to anon, authenticated;

-- Promote the very first authenticated user to admin (handy for onboarding).
-- Later sign-ups never become admins automatically.
create or replace function public.claim_admin()
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
begin
  if me is null then
    return false;
  end if;

  if exists (select 1 from public.admins where user_id = me) then
    return true;
  end if;

  if exists (select 1 from public.admins) then
    return false;
  end if;

  insert into public.admins (user_id, email)
  select me, email from auth.users where id = me
  on conflict (user_id) do nothing;

  return true;
end;
$$;

revoke all on function public.claim_admin() from public;
grant execute on function public.claim_admin() to authenticated;

-- ---------------------------------------------------------------------------
-- Cards
-- ---------------------------------------------------------------------------

create table if not exists public.cards (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null,
  title       text not null default 'Website Card',
  description text not null default '',
  is_published boolean not null default false,
  content     jsonb not null default '{}'::jsonb,
  created_by  uuid references auth.users (id) on delete set null default auth.uid(),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  constraint cards_slug_format check (slug ~ '^[a-z0-9](?:[a-z0-9-]{0,62})$')
);

create unique index if not exists cards_slug_key on public.cards (lower(slug));
create index if not exists cards_published_idx on public.cards (is_published, updated_at desc);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists cards_touch_updated_at on public.cards;
create trigger cards_touch_updated_at
  before update on public.cards
  for each row
  execute function public.touch_updated_at();

alter table public.cards enable row level security;

drop policy if exists "cards are readable when published" on public.cards;
create policy "cards are readable when published"
  on public.cards
  for select
  to anon, authenticated
  using (is_published = true or public.is_admin());

drop policy if exists "admins can insert cards" on public.cards;
create policy "admins can insert cards"
  on public.cards
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "admins can update cards" on public.cards;
create policy "admins can update cards"
  on public.cards
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "admins can delete cards" on public.cards;
create policy "admins can delete cards"
  on public.cards
  for delete
  to authenticated
  using (public.is_admin());

-- Table privileges. RLS narrows these down; without the grants PostgREST
-- rejects every request with "permission denied for table cards".
grant usage on schema public to anon, authenticated;
grant select on public.cards to anon, authenticated;
grant insert, update, delete on public.cards to authenticated;
grant select on public.admins to authenticated;

-- ---------------------------------------------------------------------------
-- First-user onboarding trigger
-- ---------------------------------------------------------------------------

create or replace function public.handle_new_admin_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (select 1 from public.admins) then
    insert into public.admins (user_id, email)
    values (new.id, new.email)
    on conflict (user_id) do nothing;
  end if;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_website_card on auth.users;
create trigger on_auth_user_created_website_card
  after insert on auth.users
  for each row
  execute function public.handle_new_admin_user();

-- ---------------------------------------------------------------------------
-- Storage
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'card-media',
  'card-media',
  true,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif', 'image/svg+xml']
)
on conflict (id) do update
  set public = true,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "card media public read" on storage.objects;
create policy "card media public read"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'card-media');

drop policy if exists "card media admin upload" on storage.objects;
create policy "card media admin upload"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'card-media' and public.is_admin());

drop policy if exists "card media admin update" on storage.objects;
create policy "card media admin update"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'card-media' and public.is_admin())
  with check (bucket_id = 'card-media' and public.is_admin());

drop policy if exists "card media admin delete" on storage.objects;
create policy "card media admin delete"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'card-media' and public.is_admin());
