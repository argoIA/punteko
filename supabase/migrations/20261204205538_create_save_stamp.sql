create function public.save_stamp(
  stamped_pass_id uuid,
  previous_stamp_count int,
  new_stamp_count int,
  stamped_at timestamptz
) returns boolean
language sql
set search_path = ''
as $$
  with updated_pass as (
    update public.pass
    set stamp_count = new_stamp_count, last_stamp_at = stamped_at, updated_at = now()
    where id = stamped_pass_id
      and stamp_count = previous_stamp_count
    returning id
  ),
  new_stamp as (
    insert into public.stamp (pass_id)
    select id from updated_pass
    returning id
  )
  select exists (select 1 from new_stamp);
$$;

revoke execute on function public.save_stamp from public, anon;
grant execute on function public.save_stamp to authenticated;
