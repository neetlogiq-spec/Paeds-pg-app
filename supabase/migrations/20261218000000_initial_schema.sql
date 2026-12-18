-- Initial schema for the paediatric residents' learning app.
--
-- Residents use the public (anon) key. Row-level security lets them:
--   * read modules, published cases and the images of published cases;
--   * send an anonymous report about a published case.
-- They cannot read reports, read drafts, or change anything else.
-- You (the reviewer) work in the Supabase dashboard, which bypasses RLS.

-- ---------------------------------------------------------------- modules
create table public.modules (
  slug        text primary key check (slug ~ '^[a-z0-9-]+$'),
  title       text not null,
  description text not null default '',
  status      text not null default 'coming_soon'
              check (status in ('live', 'coming_soon')),
  sort_order  integer not null default 0
);

-- ------------------------------------------------------------------ cases
create table public.cases (
  id                    uuid primary key default gen_random_uuid(),
  slug                  text not null unique check (slug ~ '^[a-z0-9-]+$'),
  module_slug           text not null references public.modules (slug) on update cascade,
  sort_order            integer not null default 0,
  title                 text not null,
  age_group             text not null
                        check (age_group in ('newborn', 'infant', 'child', 'adolescent')),
  age_label             text not null,
  teaching_point        text not null,
  vignette              text not null,
  -- Array of { label, sample_type, values: { ph, pco2, po2, hco3, be, na, k,
  -- cl, lactate, glucose_mgdl, albumin_gdl, bhb, ammonia_umol, urea_mgdl,
  -- other: [{ label, value, unit }] } }
  samples               jsonb not null default '[]'::jsonb
                        check (jsonb_typeof(samples) = 'array'),
  extra_findings        text,
  -- Array of { prompt, answer }
  questions             jsonb not null
                        check (jsonb_typeof(questions) = 'array' and jsonb_array_length(questions) > 0),
  -- Array of { text, checked }
  citations             jsonb not null default '[]'::jsonb
                        check (jsonb_typeof(citations) = 'array'),
  licence               text not null,
  credit_line           text not null,
  review_notes          text,
  reviewed_by_clinician boolean not null default false,
  reviewed_at           timestamptz,
  status                text not null default 'draft'
                        check (status in ('draft', 'published')),
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now(),
  -- A case can only go live after a clinician has reviewed it.
  constraint published_cases_are_reviewed
    check (status <> 'published' or reviewed_by_clinician)
);

create index cases_module_idx on public.cases (module_slug, sort_order);

create function public.cases_touch() returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  if new.reviewed_by_clinician and not coalesce(old.reviewed_by_clinician, false) then
    new.reviewed_at := now();
  elsif not new.reviewed_by_clinician then
    new.reviewed_at := null;
  end if;
  return new;
end;
$$;

create trigger cases_touch
  before insert or update on public.cases
  for each row execute function public.cases_touch();

-- ----------------------------------------------------------------- images
-- Files live in the public storage bucket "case-images"; this table keeps
-- where each one came from and how it may be used.
create table public.images (
  id           uuid primary key default gen_random_uuid(),
  case_id      uuid references public.cases (id) on delete cascade,
  storage_path text not null unique,
  source_url   text not null,
  licence      text not null,
  credit       text not null,
  alt_text     text not null default '',
  created_at   timestamptz not null default now()
);

create index images_case_idx on public.images (case_id);

-- ---------------------------------------------------------------- reports
-- Anonymous reports from residents. No name, email or account is stored.
create table public.reports (
  id         uuid primary key default gen_random_uuid(),
  case_id    uuid not null references public.cases (id) on delete cascade,
  message    text not null check (char_length(btrim(message)) between 3 and 2000),
  status     text not null default 'new' check (status in ('new', 'fixed', 'dismissed')),
  created_at timestamptz not null default now()
);

create index reports_case_idx on public.reports (case_id, created_at desc);

-- ---------------------------------------------------- row-level security
alter table public.modules enable row level security;
alter table public.cases   enable row level security;
alter table public.images  enable row level security;
alter table public.reports enable row level security;

revoke all on public.modules, public.cases, public.images, public.reports
  from anon, authenticated;

grant select on public.modules, public.cases, public.images to anon, authenticated;
-- Residents may only fill in which case and what they noticed.
grant insert (case_id, message) on public.reports to anon, authenticated;

create policy "modules are readable"
  on public.modules for select to anon, authenticated
  using (true);

create policy "published cases are readable"
  on public.cases for select to anon, authenticated
  using (status = 'published');

create policy "images of published cases are readable"
  on public.images for select to anon, authenticated
  using (
    case_id is null
    or exists (
      select 1 from public.cases c
      where c.id = images.case_id and c.status = 'published'
    )
  );

create policy "anyone can report a published case"
  on public.reports for insert to anon, authenticated
  with check (
    status = 'new'
    and exists (
      select 1 from public.cases c
      where c.id = reports.case_id and c.status = 'published'
    )
  );
-- No select, update or delete policy on reports: residents can't read them.

-- ------------------------------------------------ reviewer helpers (SQL)
-- Run these in the Supabase SQL Editor, for example:
--   select public.publish_case('bg01-cord-gas-birth-asphyxia');
create function public.publish_case(p_slug text) returns text
language plpgsql
set search_path = ''
as $$
declare
  found_slug text;
begin
  update public.cases
     set reviewed_by_clinician = true, status = 'published'
   where slug = p_slug
  returning slug into found_slug;
  if found_slug is null then
    raise exception 'No case with slug %', p_slug;
  end if;
  return 'Published ' || found_slug;
end;
$$;

create function public.unpublish_case(p_slug text) returns text
language plpgsql
set search_path = ''
as $$
declare
  found_slug text;
begin
  update public.cases
     set status = 'draft'
   where slug = p_slug
  returning slug into found_slug;
  if found_slug is null then
    raise exception 'No case with slug %', p_slug;
  end if;
  return 'Back to draft: ' || found_slug;
end;
$$;

revoke execute on function public.publish_case(text), public.unpublish_case(text)
  from public, anon, authenticated;
revoke execute on function public.cases_touch() from public, anon, authenticated;

-- ---------------------------------------------------------------- storage
insert into storage.buckets (id, name, public)
values ('case-images', 'case-images', true)
on conflict (id) do nothing;
