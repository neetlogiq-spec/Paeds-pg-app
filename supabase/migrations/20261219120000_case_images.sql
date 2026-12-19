-- Images for X-ray (and later ECG) cases, kept with the case so the site can
-- load a case in one request. Each entry: src (a path served with the site,
-- or null when we may only link to the source), alt, caption, source_url,
-- source_label, credit, licence. Blood gas cases have none.

alter table public.cases
  add column images jsonb not null default '[]'::jsonb
  check (jsonb_typeof(images) = 'array');
