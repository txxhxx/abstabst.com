-- Client portal: projects a client follows with a codename + password, managed by staff.
--
-- Access model: only the Next.js server talks to these tables, with the secret
-- (service_role) key. RLS is on with no policies, and anon/authenticated get no grants,
-- so the tables are unreachable from the browser even if the Data API exposes them.

-- ── Projects ──────────────────────────────────────────────────────────────
create table public.portal_projects (
  id uuid primary key default gen_random_uuid(),
  codename text not null unique check (codename ~ '^[A-Z0-9-]{3,32}$'),
  -- scrypt$<N>$<salt b64url>$<hash b64url>, written by the server.
  password_hash text not null,
  name text not null check (length(name) between 1 and 200),
  client_name text not null default '' check (length(client_name) <= 200),
  pm_name text not null default '' check (length(pm_name) <= 100),
  -- Language of the stage templates the project was created with.
  locale text not null default 'kr' check (locale in ('kr', 'en')),
  started_on date not null default current_date,
  launch_on date,
  warranty_months smallint not null default 3 check (warranty_months between 0 and 36),
  maintenance_plan text not null default '',
  maintenance_scope text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.portal_stages (
  id bigint generated always as identity primary key,
  project_id uuid not null references public.portal_projects (id) on delete cascade,
  stage text not null check (
    stage in ('consult', 'quote', 'contract', 'design', 'develop', 'qa', 'deploy', 'marketing', 'maintain')
  ),
  position smallint not null check (position between 0 and 8),
  status text not null default 'upcoming' check (status in ('done', 'active', 'upcoming')),
  progress smallint not null default 0 check (progress between 0 and 100),
  start_on date,
  end_on date,
  owner text not null default '',
  summary text not null default '',
  unique (project_id, stage),
  unique (project_id, position)
);

create table public.portal_checklist_items (
  id bigint generated always as identity primary key,
  stage_id bigint not null references public.portal_stages (id) on delete cascade,
  label text not null check (length(label) between 1 and 200),
  done boolean not null default false,
  created_at timestamptz not null default now()
);
create index portal_checklist_items_stage_id_idx on public.portal_checklist_items (stage_id);

create table public.portal_tracks (
  id bigint generated always as identity primary key,
  stage_id bigint not null references public.portal_stages (id) on delete cascade,
  label text not null check (length(label) between 1 and 100),
  progress smallint not null default 0 check (progress between 0 and 100),
  created_at timestamptz not null default now()
);
create index portal_tracks_stage_id_idx on public.portal_tracks (stage_id);

create table public.portal_files (
  id bigint generated always as identity primary key,
  stage_id bigint not null references public.portal_stages (id) on delete cascade,
  name text not null check (length(name) between 1 and 200),
  kind text not null default 'link' check (kind in ('pdf', 'figma', 'doc', 'sheet', 'link')),
  url text check (url is null or url ~ '^https?://'),
  added_on date not null default current_date
);
create index portal_files_stage_id_idx on public.portal_files (stage_id);

-- ── Project-level feeds ───────────────────────────────────────────────────
create table public.portal_activity (
  id bigint generated always as identity primary key,
  project_id uuid not null references public.portal_projects (id) on delete cascade,
  stage text not null,
  kind text not null default 'update' check (kind in ('update', 'file', 'approval', 'meeting')),
  body text not null check (length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);
create index portal_activity_project_created_idx on public.portal_activity (project_id, created_at desc);

create table public.portal_requests (
  id bigint generated always as identity primary key,
  project_id uuid not null references public.portal_projects (id) on delete cascade,
  stage text not null,
  body text not null check (length(body) between 1 and 300),
  due_on date,
  done_at timestamptz,
  created_at timestamptz not null default now()
);
create index portal_requests_project_id_idx on public.portal_requests (project_id);

create table public.portal_meetings (
  id bigint generated always as identity primary key,
  project_id uuid not null references public.portal_projects (id) on delete cascade,
  starts_at timestamptz not null,
  title text not null check (length(title) between 1 and 200),
  location text not null default ''
);
create index portal_meetings_project_starts_idx on public.portal_meetings (project_id, starts_at);

create table public.portal_payments (
  id bigint generated always as identity primary key,
  project_id uuid not null references public.portal_projects (id) on delete cascade,
  position smallint not null default 0,
  label text not null check (length(label) between 1 and 100),
  share smallint not null check (share between 0 and 100),
  status text not null default 'scheduled' check (status in ('paid', 'due', 'scheduled')),
  due_on date
);
create index portal_payments_project_id_idx on public.portal_payments (project_id);

-- One overall-progress value per project per day, for the weekly trend chart.
create table public.portal_progress_snapshots (
  project_id uuid not null references public.portal_projects (id) on delete cascade,
  taken_on date not null,
  value smallint not null check (value between 0 and 100),
  primary key (project_id, taken_on)
);

-- Failed client sign-ins, for rate limiting. Old rows are pruned by the server.
create table public.portal_login_failures (
  id bigint generated always as identity primary key,
  codename text not null,
  created_at timestamptz not null default now()
);
create index portal_login_failures_codename_created_idx
  on public.portal_login_failures (codename, created_at desc);

-- ── updated_at ────────────────────────────────────────────────────────────
create function public.portal_touch_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger portal_projects_touch
  before update on public.portal_projects
  for each row execute function public.portal_touch_updated_at();

revoke execute on function public.portal_touch_updated_at() from public, anon, authenticated;

-- ── Access: server only ───────────────────────────────────────────────────
do $$
declare
  t text;
begin
  foreach t in array array[
    'portal_projects', 'portal_stages', 'portal_checklist_items', 'portal_tracks',
    'portal_files', 'portal_activity', 'portal_requests', 'portal_meetings',
    'portal_payments', 'portal_progress_snapshots', 'portal_login_failures'
  ] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on table public.%I from anon, authenticated', t);
    execute format('grant select, insert, update, delete on table public.%I to service_role', t);
  end loop;
end;
$$;

-- Identity columns: let the server draw ids.
grant usage on all sequences in schema public to service_role;
