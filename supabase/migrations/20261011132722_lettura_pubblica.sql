do $$
declare t text;
begin
  foreach t in array array[
    'anime', 'autori', 'generi', 'manga',
    'opere', 'opere_generi', 'studi_di_animazione'
  ]
  loop
    execute format('grant select on public.%I to anon, authenticated', t);
    execute format(
      'create policy "lettura pubblica" on public.%I for select to anon, authenticated using (true)',
      t
    );
  end loop;
end $$;
