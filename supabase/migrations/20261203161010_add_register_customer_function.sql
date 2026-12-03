create function public.register_customer(
  business_slug text,
  customer_name text,
  customer_email text,
  accepts_marketing boolean
) returns uuid
language sql
set search_path = ''
as $$
  with default_program as (
    select program.id, program.business_id
    from public.program
    join public.business on business.id = program.business_id
    where business.slug = business_slug
      and program.is_default
  ),
  new_customer as (
    insert into public.customer (business_id, name, email, consent_accepted_at, marketing_consent_at)
    select business_id, customer_name, customer_email, now(), case when accepts_marketing then now() end
    from default_program
    returning id
  )
  insert into public.pass (customer_id, program_id)
  select new_customer.id, default_program.id
  from new_customer
  cross join default_program
  returning id;
$$;

revoke execute on function public.register_customer from public, anon, authenticated;
grant execute on function public.register_customer to service_role;
