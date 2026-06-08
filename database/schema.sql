create extension if not exists "pgcrypto";

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  document_number text unique,
  scheme text,
  approved_budget_year1 numeric(14, 2) not null default 0,
  report_deadline date,
  created_at timestamptz not null default now()
);

create table public.project_members (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  email text not null,
  full_name text not null,
  role text not null check (role in ('project_owner', 'finance_admin', 'member', 'viewer')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (project_id, email)
);

create table public.budget_categories (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  name text not null,
  planned_amount numeric(14, 2) not null default 0,
  created_at timestamptz not null default now()
);

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null,
  phase text not null,
  owner_email text,
  deadline date,
  status text not null default 'Belum mulai',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.fund_requests (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  category_id uuid references public.budget_categories(id),
  requested_by_email text not null,
  amount numeric(14, 2) not null check (amount > 0),
  purpose text not null,
  third_party_name text,
  status text not null default 'submitted' check (status in ('draft', 'submitted', 'approved', 'rejected', 'paid', 'settled', 'void')),
  approved_by_email text,
  approved_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  fund_request_id uuid references public.fund_requests(id),
  category_id uuid references public.budget_categories(id),
  type text not null check (type in ('in', 'out')),
  amount numeric(14, 2) not null check (amount > 0),
  description text not null,
  transaction_date date not null default current_date,
  created_by_email text,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references public.projects(id) on delete cascade,
  actor_email text,
  action text not null,
  table_name text not null,
  record_id uuid,
  old_data jsonb,
  new_data jsonb,
  created_at timestamptz not null default now()
);
