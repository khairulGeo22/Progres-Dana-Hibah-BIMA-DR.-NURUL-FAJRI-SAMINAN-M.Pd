alter table public.projects enable row level security;
alter table public.project_members enable row level security;
alter table public.budget_categories enable row level security;
alter table public.tasks enable row level security;
alter table public.fund_requests enable row level security;
alter table public.transactions enable row level security;
alter table public.audit_logs enable row level security;

-- Catatan:
-- Supabase Auth menyimpan email pengguna di auth.jwt() ->> 'email'.
-- Kebijakan ini adalah rancangan awal. Uji ulang sebelum produksi.

create or replace function public.current_user_email()
returns text
language sql
stable
as $$
  select lower(auth.jwt() ->> 'email')
$$;

create or replace function public.current_user_role(target_project_id uuid)
returns text
language sql
stable
security definer
as $$
  select role
  from public.project_members
  where project_id = target_project_id
    and lower(email) = public.current_user_email()
    and is_active = true
  limit 1
$$;

create policy "members can read project"
on public.projects for select
using (public.current_user_role(id) is not null);

create policy "owners can update project"
on public.projects for update
using (public.current_user_role(id) = 'project_owner');

create policy "members can read members"
on public.project_members for select
using (public.current_user_role(project_id) is not null);

create policy "owners can manage members"
on public.project_members for all
using (public.current_user_role(project_id) = 'project_owner')
with check (public.current_user_role(project_id) = 'project_owner');

create policy "members can read budget"
on public.budget_categories for select
using (public.current_user_role(project_id) is not null);

create policy "owners and finance can manage budget"
on public.budget_categories for all
using (public.current_user_role(project_id) in ('project_owner', 'finance_admin'))
with check (public.current_user_role(project_id) in ('project_owner', 'finance_admin'));

create policy "members can read tasks"
on public.tasks for select
using (public.current_user_role(project_id) is not null);

create policy "members can create tasks"
on public.tasks for insert
with check (public.current_user_role(project_id) in ('project_owner', 'finance_admin', 'member'));

create policy "owners finance or owner email can update tasks"
on public.tasks for update
using (
  public.current_user_role(project_id) in ('project_owner', 'finance_admin')
  or lower(owner_email) = public.current_user_email()
);

create policy "members can read fund requests"
on public.fund_requests for select
using (public.current_user_role(project_id) is not null);

create policy "members can submit own fund requests"
on public.fund_requests for insert
with check (
  public.current_user_role(project_id) in ('project_owner', 'finance_admin', 'member')
  and lower(requested_by_email) = public.current_user_email()
);

create policy "owners approve fund requests"
on public.fund_requests for update
using (public.current_user_role(project_id) in ('project_owner', 'finance_admin'));

create policy "members can read transactions"
on public.transactions for select
using (public.current_user_role(project_id) is not null);

create policy "owners finance create transactions"
on public.transactions for insert
with check (public.current_user_role(project_id) in ('project_owner', 'finance_admin'));

create policy "members can read audit logs"
on public.audit_logs for select
using (public.current_user_role(project_id) is not null);
