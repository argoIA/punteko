drop policy pass_update_own on public.pass;
drop policy stamp_insert_own on public.stamp;
drop policy redemption_insert_own on public.redemption;

revoke update (stamp_count, last_stamp_at, updated_at) on public.pass from authenticated;
revoke insert, update, delete, truncate, references, trigger on all tables in schema public from authenticated;
alter default privileges for role postgres in schema public revoke insert, update, delete, truncate, references, trigger on tables from authenticated;

revoke execute on function public.save_stamp from authenticated;
revoke execute on function public.save_redemption from authenticated;
grant execute on function public.save_stamp to service_role;
grant execute on function public.save_redemption to service_role;
