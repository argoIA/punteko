alter table public.stamp add column stamp_count int check (stamp_count > 0);

update public.stamp as target
set stamp_count = (
  select count(*)
  from public.stamp as earlier
  where earlier.pass_id = target.pass_id
    and earlier.created_at <= target.created_at
    and earlier.created_at > coalesce(
      (
        select max(redemption.created_at)
        from public.redemption
        where redemption.pass_id = target.pass_id
          and redemption.created_at < target.created_at
      ),
      '-infinity'
    )
);

alter table public.stamp alter column stamp_count set not null;

create or replace function public.save_stamp(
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
    returning id, stamp_count
  ),
  new_stamp as (
    insert into public.stamp (pass_id, stamp_count)
    select id, stamp_count from updated_pass
    returning id
  )
  select exists (select 1 from new_stamp);
$$;
