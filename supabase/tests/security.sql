-- CI only: checks the row-level security rules after migration + seed.
-- Every failed check raises an error, so psql (ON_ERROR_STOP) exits non-zero.

do $$
begin
  if (select count(*) from public.cases) <> 21 then
    raise exception 'expected 21 seeded cases (10 blood gas, 1 X-ray, 10 ECG)';
  end if;
  if (select count(*) from public.cases where module_slug = 'ecg' and jsonb_array_length(images) > 0) <> 10 then
    raise exception 'every ECG case should carry its tracing';
  end if;
  if (select jsonb_array_length(images) from public.cases where slug = 'xr07-nec-preterm-day4') <> 1 then
    raise exception 'the X-ray case should carry its image';
  end if;
  if exists (select 1 from public.cases where status <> 'draft' or reviewed_by is not null) then
    raise exception 'seeded cases must be unreviewed drafts';
  end if;
end $$;

-- A case cannot be published without review.
do $$
begin
  begin
    update public.cases set status = 'published' where slug = 'bg02-preterm-rds-cpap';
    raise exception 'publishing an unreviewed case should fail';
  exception when check_violation then null;
  end;
end $$;

select public.publish_case('bg01-cord-gas-birth-asphyxia');

do $$
begin
  if (select reviewed_by from public.cases where slug = 'bg01-cord-gas-birth-asphyxia') <> 'ai'
     or (select reviewed_at from public.cases where slug = 'bg01-cord-gas-birth-asphyxia') is null then
    raise exception 'publish_case should record an AI review with a date';
  end if;
  perform public.publish_case('bg05-pyloric-stenosis', 'clinician');
  perform public.publish_case('bg05-pyloric-stenosis');
  if (select reviewed_by from public.cases where slug = 'bg05-pyloric-stenosis') <> 'clinician' then
    raise exception 'a clinician review must not be downgraded to ai';
  end if;
  perform public.unpublish_case('bg05-pyloric-stenosis');
  begin
    perform public.publish_case('bg05-pyloric-stenosis', 'someone');
    raise exception 'publish_case should reject an unknown reviewer';
  exception when raise_exception then
    if sqlerrm not like 'reviewed_by must be%' then raise; end if;
  end;
end $$;

set role anon;

do $$
begin
  if (select count(*) from public.cases) <> 1 then
    raise exception 'anon should see only the one published case';
  end if;
  if (select count(*) from public.modules) <> 4 then
    raise exception 'anon should see all four modules';
  end if;
end $$;

-- Anonymous report on a published case works.
insert into public.reports (case_id, message)
select id, 'CI test report' from public.cases where slug = 'bg01-cord-gas-birth-asphyxia';

do $$
begin
  -- cannot read reports
  begin
    perform 1 from public.reports;
    raise exception 'anon must not read reports';
  exception when insufficient_privilege then null;
  end;
  -- cannot set the report status
  begin
    insert into public.reports (case_id, message, status)
    select id, 'x status', 'fixed' from public.cases limit 1;
    raise exception 'anon must not set report status';
  exception when insufficient_privilege then null;
  end;
  -- cannot change cases
  begin
    update public.cases set title = 'changed';
    raise exception 'anon must not update cases';
  exception when insufficient_privilege then null;
  end;
  -- cannot publish
  begin
    perform public.publish_case('bg02-preterm-rds-cpap');
    raise exception 'anon must not run publish_case';
  exception when insufficient_privilege then null;
  end;
end $$;

reset role;

-- Anon cannot report a draft case (looked up as the database owner).
do $$
declare draft_id uuid;
begin
  select id into draft_id from public.cases where slug = 'bg02-preterm-rds-cpap';
  execute 'set local role anon';
  begin
    insert into public.reports (case_id, message) values (draft_id, 'draft report');
    raise exception 'anon must not report a draft case';
  exception when insufficient_privilege then null;
  end;
end $$;

select 'security checks passed' as result;
