alter table public.program
  add constraint program_logo_url_cloudinary check (starts_with(logo_url, 'https://res.cloudinary.com/da8ybzkit/')),
  add constraint program_stamp_images_url_cloudinary check (stamp_images_url is null or starts_with(stamp_images_url, 'https://res.cloudinary.com/da8ybzkit/'));
