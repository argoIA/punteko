alter table public.business
  add column button_color text not null default '#171717' check (button_color ~ '^#[0-9a-f]{6}$');
