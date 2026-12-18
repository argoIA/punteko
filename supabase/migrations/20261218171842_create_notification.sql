create table public.notification (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.business (id) on delete cascade,
  message text not null check (char_length(message) between 1 and 120),
  sent_on date not null,
  recipient_count int not null check (recipient_count > 0),
  created_at timestamptz not null default now(),
  unique (business_id, sent_on)
);

alter table public.notification enable row level security;

revoke all on public.notification from anon, authenticated;
grant select on public.notification to authenticated;

create policy notification_select_own on public.notification
  for select to authenticated
  using (business_id in (select id from public.business));

create function public.save_notification(
  notified_business_id uuid,
  notification_message text,
  notification_sent_on date
) returns table (notification_id uuid, pass_ids uuid[])
language sql
set search_path = ''
as $$
  with recipient as (
    select pass.id as pass_id, customer.id as customer_id
    from public.customer
    join public.pass on pass.customer_id = customer.id
    where customer.business_id = notified_business_id
      and customer.marketing_consent_at is not null
  ),
  new_notification as (
    insert into public.notification (business_id, message, sent_on, recipient_count)
    select notified_business_id, notification_message, notification_sent_on, count(distinct customer_id)
    from recipient
    having count(*) > 0
    on conflict (business_id, sent_on) do nothing
    returning id
  ),
  updated_pass as (
    update public.pass
    set updated_at = now()
    where id in (select pass_id from recipient)
      and exists (select 1 from new_notification)
    returning id
  )
  select new_notification.id, array_agg(updated_pass.id)
  from new_notification
  cross join updated_pass
  group by new_notification.id;
$$;

revoke execute on function public.save_notification from public, anon, authenticated;
grant execute on function public.save_notification to service_role;
