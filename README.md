# Paeds PG

A free practice app for our department's paediatric postgraduate residents. The first release covers
**blood gases** (ABG and VBG cases plus acid–base calculators). X-ray and ECG show as "coming soon" until
their first batches pass clinical review.

- **Web app:** Next.js 16 with TypeScript. It's mobile-first, so residents can use it on their phones.
- **Database:** Supabase (Postgres). It holds modules, cases, image credits and anonymous reports.
- **Hosting:** any free Next.js host (Vercel or Netlify).

Why Next.js: it is the most widely used React framework, every free host supports it, and it lets
the pages read from Supabase on the server, so residents' phones download only finished pages.

## How it fits together

| Piece | Where | What it does |
| --- | --- | --- |
| Case content | `content/*.ts` | Each case is one typed record: vignette, gas values as fields, questions, worked answers, sources, licence and credit line. |
| Seed | `supabase/seed.sql` | Generated from `content/` by `npm run seed:build`. It loads the cases into Supabase as **drafts**. |
| Schema and rules | `supabase/migrations/` | Tables, and row-level security: residents can read only **published** cases and can send reports, but they can't read the reports. |
| Pages | `src/app/` | Home with four modules, case lists, the case and quiz view with answers to reveal, calculators, and About. |
| Formulas | `src/lib/acidbase.ts` | Anion gap, albumin correction, delta ratio, Winter's and other compensation rules, urine anion gap, oxygenation index, corrected sodium and the chloride effect. All are tested against the worked cases. |
| Reports | `src/app/api/report/` | The "Report a problem" button on every case saves an anonymous note (case and message only). |

A case can only go live once `reviewed_by_clinician` is true. The database refuses
`status = 'published'` without it.

## Setup, step by step

You need a free Supabase account and a free Vercel (or Netlify) account. These sign-ups are yours.

### 1. Create the Supabase project

1. Go to [supabase.com](https://supabase.com), sign in, and choose **New project**.
2. Name it `paeds-pg`, choose the **Mumbai (ap-south-1)** region, and set a database password. Keep
   the password somewhere safe. The app doesn't need it.
3. Wait a minute or two for the project to finish setting up.

### 2. Create the tables and load the cases

1. In the Supabase dashboard, open **SQL Editor** and choose **New query**.
2. Open `supabase/migrations/20261218000000_initial_schema.sql` in this repository. Copy all of it, paste
   it into the editor and press **Run**. You should see "Success".
3. Start another new query. Paste all of `supabase/seed.sql` and press **Run**. This loads the four
   modules and the ten blood gas cases, all as drafts. Running it again is safe, because cases that
   already exist are skipped.

If you use the Supabase CLI instead, `supabase link` followed by `supabase db push` and then running the
seed file do the same.

### 3. Copy the two settings the app needs

In Supabase, open **Project Settings → API** (on newer projects it's **API Keys**) and copy:

- the **Project URL**
- the **anon public** key, or the **publishable** key on newer projects

Both are meant to be public. Row-level security protects the data. **Never** use the `service_role`
or secret key in the app.

### 4. Put the app online (Vercel)

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Choose **Add New → Project** and import `neetlogiq-spec/paeds-pg-app`. If it isn't listed, allow
   Vercel to see this repository.
3. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL`, set to the Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`, set to the anon or publishable key
4. Press **Deploy**. When it finishes, Vercel gives you a link such as `paeds-pg-app.vercel.app`.

Netlify works too: **Add new site → Import an existing project**, pick the repository, add the same two
variables, then deploy. Netlify detects Next.js by itself.

The site will show no cases until you publish some, as described in the next step.

### 5. Review and publish cases

Check each case first: the vignette, the values and every answer. The Claude Doc "Blood gas cases,
batch 1" has a checklist and lists the points marked for your judgement, and the case page shows them
under "For the reviewer" while a case is a draft.

To publish a case, use either of these:

- **Table Editor → cases:** tick `reviewed_by_clinician`, change `status` to `published`, and save.
- **SQL Editor:** `select public.publish_case('bg01-cord-gas-birth-asphyxia');`

To take a case down again: `select public.unpublish_case('bg01-cord-gas-birth-asphyxia');`

The case slugs are `bg01-cord-gas-birth-asphyxia`, `bg02-preterm-rds-cpap`, `bg03-pphn-meconium`,
`bg04-organic-acidaemia`, `bg05-pyloric-stenosis`, `bg06-diarrhoea-nagma`, `bg07-septic-shock-saline`,
`bg08-acute-severe-asthma`, `bg09-dka-0-and-12-hours` and `bg10-salicylate-poisoning`.

You can fix a typo straight away in **Table Editor → cases**. The change shows on the site within
seconds.

### 6. Read the reports

Open **Table Editor → reports**. Each row has the case, the message and the time. No name or email is
stored. Set `status` to `fixed` or `dismissed` when you've dealt with one.

### Optional: preview the drafts on your phone

The live site shows only published cases. To read the drafts in the app before publishing, you can make
a separate private Vercel project from the same repository with **no** Supabase variables and
`SHOW_DRAFTS=1`. It then shows the bundled draft cases with a "Preview" banner. Don't share that link
with residents.

## Adding cases later

1. Add a new file in `content/` for the batch, such as `blood-gas-batch-2.ts`. Copy the shape of
   `blood-gas-batch-1.ts`, give every case a new slug and keep `status: "draft"`.
2. Add the batch to `content/index.ts`.
3. Run `npm run seed:build`, commit, and push. CI checks that every gas agrees with the
   Henderson–Hasselbalch equation and that `seed.sql` is up to date.
4. Run the new `supabase/seed.sql` in the SQL Editor. Only the new cases are added.
5. Review the new cases and publish them as in step 5.

For X-ray and ECG cases, upload each image to the **case-images** storage bucket. Then add a row to the
`images` table with its storage path, source link, licence and credit. Images in this bucket can be
opened by anyone who has the link, so upload only images whose licence allows it. When a module's first
batch is published, set its `status` to `live` in **Table Editor → modules**.

## Free plan notes

- Supabase pauses free projects after a week without visits. Opening the dashboard restores the
  project.
- Vercel's free Hobby plan is for non-commercial projects. This app is free with no ads, so it fits
  that plan.

## Development

```bash
npm install
cp .env.example .env.local   # fill in the two Supabase values, or leave them empty
npm run dev                  # http://localhost:3000; with no Supabase values it shows the bundled drafts
npm test                     # calculator, content and report checks
npm run typecheck
npm run seed:build           # regenerate supabase/seed.sql after editing content/
```

CI (GitHub Actions) runs the typecheck, tests, the seed check and a production build. It also applies
the migration and the seed to a real Postgres and checks the security rules: residents can't read
drafts or reports, can't set a report's status, and can't publish a case.

## Content and licences

The blood gas cases are original teaching cases written for this app. Each case lists the guidelines
and papers its thresholds come from, and whether the full text or only the abstract was read. Images
added later must keep their source's licence and credit line, which the app shows on each case.

This is a teaching tool. It does not replace clinical judgement, seniors or unit protocols.
