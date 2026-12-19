-- Opens the ECG module once its first cases are ready. Safe to run again.
update public.modules
   set status = 'live',
       description = 'Real paediatric and adolescent ECGs, read step by step.'
 where slug = 'ecg';
