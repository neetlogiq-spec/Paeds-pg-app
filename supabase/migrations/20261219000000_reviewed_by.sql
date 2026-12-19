-- Replace the reviewed_by_clinician flag with an honest record of who
-- reviewed each case: 'ai' (Claude) or 'clinician'. A published case must
-- have a reviewer. Every review so far was done by AI, so existing reviewed
-- cases become 'ai'.

alter table public.cases
  add column reviewed_by text check (reviewed_by in ('ai', 'clinician'));

update public.cases set reviewed_by = 'ai' where reviewed_by_clinician;

alter table public.cases drop constraint published_cases_are_reviewed;
alter table public.cases
  add constraint published_cases_are_reviewed
  check (status <> 'published' or reviewed_by is not null);

-- reviewed_at follows reviewed_by from now on.
create or replace function public.cases_touch() returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  if new.reviewed_by is null then
    new.reviewed_at := null;
  elsif tg_op = 'INSERT' or new.reviewed_by is distinct from old.reviewed_by then
    new.reviewed_at := now();
  end if;
  return new;
end;
$$;

alter table public.cases drop column reviewed_by_clinician;

-- publish_case now records who reviewed the case: 'ai' unless you say
-- 'clinician'. A clinician review is never downgraded to 'ai'.
--   select public.publish_case('bg01-cord-gas-birth-asphyxia');
--   select public.publish_case('bg01-cord-gas-birth-asphyxia', 'clinician');
drop function public.publish_case(text);

create function public.publish_case(p_slug text, p_reviewed_by text default 'ai') returns text
language plpgsql
set search_path = ''
as $$
declare
  found_slug text;
  final_reviewer text;
begin
  if p_reviewed_by not in ('ai', 'clinician') then
    raise exception 'reviewed_by must be ai or clinician, not %', p_reviewed_by;
  end if;
  update public.cases
     set reviewed_by = case when reviewed_by = 'clinician' then 'clinician' else p_reviewed_by end,
         status = 'published'
   where slug = p_slug
  returning slug, reviewed_by into found_slug, final_reviewer;
  if found_slug is null then
    raise exception 'No case with slug %', p_slug;
  end if;
  return 'Published ' || found_slug || ' (reviewed by ' || final_reviewer || ')';
end;
$$;

revoke execute on function public.publish_case(text, text) from public, anon, authenticated;
revoke execute on function public.cases_touch() from public, anon, authenticated;
