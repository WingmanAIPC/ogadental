-- Learner progress singleton + secure sync RPCs for Ogadental

create table if not exists public.learner_progress (
  id uuid primary key default gen_random_uuid(),
  progress jsonb not null default '{}'::jsonb,
  progress_version bigint not null default 1,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create unique index if not exists learner_progress_singleton
  on public.learner_progress ((true));

alter table public.learner_progress enable row level security;
revoke all on table public.learner_progress from anon, authenticated;

create table if not exists public.unlock_attempts (
  id bigserial primary key,
  ip text not null,
  attempted_at timestamptz not null default now()
);

create index if not exists unlock_attempts_ip_time
  on public.unlock_attempts (ip, attempted_at desc);

alter table public.unlock_attempts enable row level security;
revoke all on table public.unlock_attempts from anon, authenticated;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists private.app_secrets (
  key text primary key,
  value text not null
);
revoke all on table private.app_secrets from public, anon, authenticated;
