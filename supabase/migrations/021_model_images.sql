-- Photo per car model, shown on the step-by-step car finder (/marki/<make>).
alter table public.models add column if not exists image_url text;
