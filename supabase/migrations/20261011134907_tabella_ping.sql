create table public.health (id int primary key);
insert into public.health values (1);

alter table public.health enable row level security;
grant select on public.health to anon;
create policy "ping pubblico" on public.health
  for select to anon using (true);