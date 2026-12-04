create function public.save_redemption(
  redeemed_pass_id uuid,
  redeemed_reward_id uuid,
  previous_stamp_count int,
  new_stamp_count int
) returns boolean
language sql
set search_path = ''
as $$
  with updated_pass as (
    update public.pass
    set stamp_count = new_stamp_count, updated_at = now()
    where id = redeemed_pass_id
      and stamp_count = previous_stamp_count
    returning id
  ),
  new_redemption as (
    insert into public.redemption (pass_id, reward_id)
    select id, redeemed_reward_id from updated_pass
    returning id
  )
  select exists (select 1 from new_redemption);
$$;

revoke execute on function public.save_redemption from public, anon;
grant execute on function public.save_redemption to authenticated;
