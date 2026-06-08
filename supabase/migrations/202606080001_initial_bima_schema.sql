create extension if not exists "pgcrypto";

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  document_number text unique,
  scheme text,
  approved_budget_year1 numeric(14, 2) not null default 0,
  report_deadline date,
  created_at timestamptz not null default now()
);

create table if not exists public.project_members (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  email text not null,
  full_name text not null,
  role text not null check (role in ('project_owner', 'finance_admin', 'member', 'viewer')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (project_id, email)
);

create table if not exists public.budget_categories (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  name text not null,
  planned_amount numeric(14, 2) not null default 0,
  created_at timestamptz not null default now(),
  unique (project_id, name)
);

create table if not exists public.tasks (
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

create table if not exists public.fund_requests (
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

create table if not exists public.transactions (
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

create table if not exists public.audit_logs (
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

alter table public.projects enable row level security;
alter table public.project_members enable row level security;
alter table public.budget_categories enable row level security;
alter table public.tasks enable row level security;
alter table public.fund_requests enable row level security;
alter table public.transactions enable row level security;
alter table public.audit_logs enable row level security;

grant usage on schema public to authenticated;
grant select on public.projects to authenticated;
grant select on public.project_members to authenticated;
grant select on public.budget_categories to authenticated;
grant select on public.tasks to authenticated;
grant select on public.fund_requests to authenticated;
grant select on public.transactions to authenticated;
grant select on public.audit_logs to authenticated;
grant insert, update on public.tasks to authenticated;
grant insert, update on public.fund_requests to authenticated;
grant insert on public.transactions to authenticated;
grant insert, update on public.project_members to authenticated;
grant insert, update on public.budget_categories to authenticated;
grant update on public.projects to authenticated;

create or replace function public.current_user_email()
returns text
language sql
stable
as $$
  select lower(coalesce(auth.jwt() ->> 'email', ''))
$$;

create or replace function public.current_user_role(target_project_id uuid)
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role
  from public.project_members
  where project_id = target_project_id
    and lower(email) = public.current_user_email()
    and is_active = true
  limit 1
$$;

drop policy if exists "members can read project" on public.projects;
create policy "members can read project"
on public.projects for select
to authenticated
using (public.current_user_role(id) is not null);

drop policy if exists "owners can update project" on public.projects;
create policy "owners can update project"
on public.projects for update
to authenticated
using (public.current_user_role(id) = 'project_owner')
with check (public.current_user_role(id) = 'project_owner');

drop policy if exists "members can read members" on public.project_members;
create policy "members can read members"
on public.project_members for select
to authenticated
using (public.current_user_role(project_id) is not null);

drop policy if exists "owners can manage members" on public.project_members;
create policy "owners can manage members"
on public.project_members for all
to authenticated
using (public.current_user_role(project_id) = 'project_owner')
with check (public.current_user_role(project_id) = 'project_owner');

drop policy if exists "members can read budget" on public.budget_categories;
create policy "members can read budget"
on public.budget_categories for select
to authenticated
using (public.current_user_role(project_id) is not null);

drop policy if exists "owners and finance can manage budget" on public.budget_categories;
create policy "owners and finance can manage budget"
on public.budget_categories for all
to authenticated
using (public.current_user_role(project_id) in ('project_owner', 'finance_admin'))
with check (public.current_user_role(project_id) in ('project_owner', 'finance_admin'));

drop policy if exists "members can read tasks" on public.tasks;
create policy "members can read tasks"
on public.tasks for select
to authenticated
using (public.current_user_role(project_id) is not null);

drop policy if exists "members can create tasks" on public.tasks;
create policy "members can create tasks"
on public.tasks for insert
to authenticated
with check (public.current_user_role(project_id) in ('project_owner', 'finance_admin', 'member'));

drop policy if exists "owners finance or owner email can update tasks" on public.tasks;
create policy "owners finance or owner email can update tasks"
on public.tasks for update
to authenticated
using (
  public.current_user_role(project_id) in ('project_owner', 'finance_admin')
  or lower(owner_email) = public.current_user_email()
)
with check (
  public.current_user_role(project_id) in ('project_owner', 'finance_admin')
  or lower(owner_email) = public.current_user_email()
);

drop policy if exists "members can read fund requests" on public.fund_requests;
create policy "members can read fund requests"
on public.fund_requests for select
to authenticated
using (public.current_user_role(project_id) is not null);

drop policy if exists "members can submit own fund requests" on public.fund_requests;
create policy "members can submit own fund requests"
on public.fund_requests for insert
to authenticated
with check (
  public.current_user_role(project_id) in ('project_owner', 'finance_admin', 'member')
  and lower(requested_by_email) = public.current_user_email()
);

drop policy if exists "owners approve fund requests" on public.fund_requests;
create policy "owners approve fund requests"
on public.fund_requests for update
to authenticated
using (public.current_user_role(project_id) in ('project_owner', 'finance_admin'))
with check (public.current_user_role(project_id) in ('project_owner', 'finance_admin'));

drop policy if exists "members can read transactions" on public.transactions;
create policy "members can read transactions"
on public.transactions for select
to authenticated
using (public.current_user_role(project_id) is not null);

drop policy if exists "owners finance create transactions" on public.transactions;
create policy "owners finance create transactions"
on public.transactions for insert
to authenticated
with check (public.current_user_role(project_id) in ('project_owner', 'finance_admin'));

drop policy if exists "members can read audit logs" on public.audit_logs;
create policy "members can read audit logs"
on public.audit_logs for select
to authenticated
using (public.current_user_role(project_id) is not null);

with project_row as (
  insert into public.projects (
    title,
    document_number,
    scheme,
    approved_budget_year1,
    report_deadline
  )
  values (
    'Model Pembelajaran Fisika STEM-Adaptif Berbasis Potensi Alam dan Kearifan Lokal untuk Literasi Kebencanaan Siswa SMP Kawasan Rawan Bencana Hidrometeorologi Aceh',
    'PP-251000240684',
    'Penelitian Fundamental - Reguler',
    139400000,
    '2026-11-30'
  )
  on conflict do nothing
  returning id
),
active_project as (
  select id from project_row
  union
  select id from public.projects where document_number = 'PP-251000240684'
  limit 1
)
insert into public.project_members (project_id, email, full_name, role)
select id, email, full_name, role
from active_project
cross join (
  values
    ('nurul.fajri@serambimekkah.ac.id', 'Dr. Nurul Fajri Saminan, M.Pd', 'project_owner'),
    ('aroelcendekia@gmail.com', 'Muhammad Khairul, S.Pd., M.Pd', 'member')
) as member_seed(email, full_name, role)
on conflict (project_id, email) do update
set full_name = excluded.full_name,
    role = excluded.role,
    is_active = true;

with active_project as (
  select id from public.projects where document_number = 'PP-251000240684' limit 1
)
insert into public.budget_categories (project_id, name, planned_amount)
select id, name, amount
from active_project
cross join (
  values
    ('Analisis Data', 7380000),
    ('Bahan dan ATK', 34950000),
    ('Honorarium Tim', 18790000),
    ('Pelaporan dan Luaran', 22280000),
    ('Pengumpulan Data', 37000000),
    ('Sewa dan Transport', 19000000)
) as budget_seed(name, amount)
on conflict (project_id, name) do update
set planned_amount = excluded.planned_amount;
