-- Production Supabase Postgres Schema for Royal Indian Wedding Invitation
-- Run this in Supabase Dashboard -> SQL Editor

create extension if not exists "pgcrypto";

create table if not exists public.guests (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  family_title text not null default '',
  phone text not null default '',
  max_guests integer not null default 2 check (max_guests >= 1 and max_guests <= 20),
  invited_events jsonb not null default '["haldi","mehendi","sangeet","wedding","reception"]'::jsonb,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  guest_id uuid unique not null references public.guests(id) on delete cascade,
  status text not null default 'CONFIRMED' check (status in ('CONFIRMED', 'DECLINED')),
  attending_events jsonb not null default '[]'::jsonb,
  guest_count integer not null default 1 check (guest_count >= 0 and guest_count <= 20),
  meal_preference text not null default 'VEG' check (meal_preference in ('VEG', 'NON_VEG', 'JAIN')),
  message text not null default '',
  submitted_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.wishes (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null,
  relation text not null default '',
  message text not null,
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id text primary key default 'default',
  show_gift_section boolean not null default true,
  show_live_stream boolean not null default true,
  live_stream_url text not null default 'https://www.youtube.com/embed/jfKfPfyJRdk',
  show_music boolean not null default true,
  show_opening_curtain boolean not null default true,
  updated_at timestamptz not null default now()
);

insert into public.site_settings (id)
values ('default')
on conflict (id) do nothing;

-- Enable Row Level Security (RLS)
alter table public.guests enable row level security;
alter table public.rsvps enable row level security;
alter table public.wishes enable row level security;
alter table public.site_settings enable row level security;

-- Public read policies (app routes handle slug lookup & admin mutations via service role / auth)
create policy "Public can read approved wishes"
  on public.wishes for select
  using (approved = true);

create policy "Public can submit pending wishes"
  on public.wishes for insert
  with check (approved = false);

create policy "Public can read site settings"
  on public.site_settings for select
  using (true);

-- Authenticated admin policies (for Supabase Auth admin users)
create policy "Authenticated admins full access guests"
  on public.guests for all
  using (auth.role() = 'authenticated');

create policy "Authenticated admins full access rsvps"
  on public.rsvps for all
  using (auth.role() = 'authenticated');

create policy "Authenticated admins full access wishes"
  on public.wishes for all
  using (auth.role() = 'authenticated');

create policy "Authenticated admins full access settings"
  on public.site_settings for all
  using (auth.role() = 'authenticated');
