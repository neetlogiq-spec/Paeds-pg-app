-- Opens the X-ray module once its first case is ready. Safe to run again.
update public.modules set status = 'live' where slug = 'xray' and status <> 'live';
