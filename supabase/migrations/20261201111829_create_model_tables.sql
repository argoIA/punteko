create table public.account (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

create table public.business (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.account (id) on delete cascade,
  name text not null,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  created_at timestamptz not null default now()
);

create index business_account_id_idx on public.business (account_id);

create table public.program (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.business (id) on delete cascade,
  name text not null,
  stamps_required int not null check (stamps_required > 0),
  earn_rule text not null,
  logo_url text not null,
  background_color text not null check (background_color ~ '^#[0-9a-f]{6}$'),
  foreground_color text not null check (foreground_color ~ '^#[0-9a-f]{6}$'),
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

create index program_business_id_idx on public.program (business_id);
create unique index program_one_default_per_business_idx on public.program (business_id) where is_default;

create table public.reward (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.program (id) on delete cascade,
  description text not null,
  created_at timestamptz not null default now()
);

create index reward_program_id_idx on public.reward (program_id);

create table public.customer (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.business (id) on delete cascade,
  name text not null,
  email text not null check (email = lower(email)),
  phone text not null,
  birthday date,
  consent_accepted_at timestamptz not null,
  marketing_consent_at timestamptz,
  created_at timestamptz not null default now(),
  unique (business_id, email)
);

create table public.pass (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customer (id) on delete cascade,
  program_id uuid not null references public.program (id) on delete cascade,
  stamp_count int not null default 0 check (stamp_count >= 0),
  last_stamp_at timestamptz,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (customer_id, program_id)
);

create index pass_program_id_idx on public.pass (program_id);

create table public.stamp (
  id uuid primary key default gen_random_uuid(),
  pass_id uuid not null references public.pass (id) on delete cascade,
  created_at timestamptz not null default now()
);

create index stamp_pass_id_idx on public.stamp (pass_id);

create table public.redemption (
  id uuid primary key default gen_random_uuid(),
  pass_id uuid not null references public.pass (id) on delete cascade,
  reward_id uuid not null references public.reward (id) on delete cascade,
  created_at timestamptz not null default now()
);

create index redemption_pass_id_idx on public.redemption (pass_id);
create index redemption_reward_id_idx on public.redemption (reward_id);

create table public.apple_device_registration (
  id uuid primary key default gen_random_uuid(),
  device_library_identifier text not null,
  push_token text not null,
  pass_id uuid not null references public.pass (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (device_library_identifier, pass_id)
);

create index apple_device_registration_pass_id_idx on public.apple_device_registration (pass_id);

alter table public.account enable row level security;
alter table public.business enable row level security;
alter table public.program enable row level security;
alter table public.reward enable row level security;
alter table public.customer enable row level security;
alter table public.pass enable row level security;
alter table public.stamp enable row level security;
alter table public.redemption enable row level security;
alter table public.apple_device_registration enable row level security;
