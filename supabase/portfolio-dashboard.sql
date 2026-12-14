create table if not exists public.portfolio_content (
  section text primary key,
  content jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

grant select on public.portfolio_content to anon, authenticated;
grant insert, update, delete on public.portfolio_content to authenticated;
grant select on public.portfolio_admins to authenticated;

alter table public.portfolio_content enable row level security;
alter table public.portfolio_admins enable row level security;

create policy "Portfolio content is public to read"
  on public.portfolio_content for select
  to anon, authenticated
  using (true);

create policy "Only listed portfolio owners can edit content"
  on public.portfolio_content for all
  to authenticated
  using (
    exists (
      select 1 from public.portfolio_admins
      where portfolio_admins.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.portfolio_admins
      where portfolio_admins.user_id = (select auth.uid())
    )
  );

create policy "Owners can check their own access"
  on public.portfolio_admins for select
  to authenticated
  using (user_id = (select auth.uid()));

create or replace function public.set_portfolio_content_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_portfolio_content_updated_at on public.portfolio_content;
create trigger set_portfolio_content_updated_at
  before update on public.portfolio_content
  for each row execute function public.set_portfolio_content_updated_at();

-- After creating your account in Supabase Auth, replace the UUID and run:
-- insert into public.portfolio_admins (user_id) values ('YOUR_AUTH_USER_UUID');
