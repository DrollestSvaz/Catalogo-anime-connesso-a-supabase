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
           using (auth.uid() = ''482b83ae-896a-47cb-a676-384624d0fead'')
           with check (auth.uid() = ''482b83ae-896a-47cb-a676-384624d0fead'')',
        t
        );
end loop;
end $$;

grant usage, select on all sequences in schema public to authenticated;
