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
