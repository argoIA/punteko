create policy account_select_own on public.account
  for select to authenticated
  using (id = (select auth.uid()));

create policy business_select_own on public.business
  for select to authenticated
  using (account_id = (select auth.uid()));

create policy program_select_own on public.program
  for select to authenticated
  using (business_id in (select id from public.business));

create policy reward_select_own on public.reward
  for select to authenticated
  using (program_id in (select id from public.program));

create policy customer_select_own on public.customer
  for select to authenticated
  using (business_id in (select id from public.business));

create policy pass_select_own on public.pass
  for select to authenticated
  using (customer_id in (select id from public.customer));

create policy pass_update_own on public.pass
  for update to authenticated
  using (customer_id in (select id from public.customer))
  with check (customer_id in (select id from public.customer));

revoke update on public.pass from authenticated;
grant update (stamp_count, last_stamp_at, updated_at) on public.pass to authenticated;

create policy stamp_select_own on public.stamp
  for select to authenticated
  using (pass_id in (select id from public.pass));

create policy stamp_insert_own on public.stamp
  for insert to authenticated
  with check (pass_id in (select id from public.pass));

create policy redemption_select_own on public.redemption
  for select to authenticated
  using (pass_id in (select id from public.pass));

create policy redemption_insert_own on public.redemption
  for insert to authenticated
  with check (
    exists (
      select 1
      from public.pass
      join public.reward on reward.program_id = pass.program_id
      where pass.id = redemption.pass_id
        and reward.id = redemption.reward_id
    )
  );
