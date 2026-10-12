do $$
declare t text;
begin
  foreach t in array array[
    'anime', 'autori', 'generi', 'manga',
    'opere', 'opere_generi', 'studi_di_animazione'
  ]
  loop
    execute format('grant insert, update, delete on public.%I to authenticated', t);
execute format(
        'create policy "scrittura proprietario" on public.%I for all to authenticated
           using (auth.uid() = ''32e1280c-e0fa-40dd-b5c5-780b57a67906'')
           with check (auth.uid() = ''32e1280c-e0fa-40dd-b5c5-780b57a67906'')',
        t
        );
end loop;
end $$;

grant usage, select on all sequences in schema public to authenticated;