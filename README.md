# Paeds PG

A free practice app for our department's paediatric postgraduate residents: 60 cases on **blood gases,
X-rays and ECGs**, all answered before the answer is shown.

- **Cases:** answer, check, mark yourself. Missed cases come back the next day, and known ones later
  (3, 7, 21, then 60 days). Nothing on the page or in the link names the diagnosis first.
- **ECG and X-ray viewer:** zoom, on-screen calipers in seconds and mV, march-out, QTc; invert and
  contrast for films.
- **Gas drill:** endless generated gases at three levels, marked step by step.
- **ECG measuring drill:** measure rate, PR, QRS and QT on the real tracings, checked against the worked answers.
- **Timed exam:** an OSCE-style circuit with a bell, then marking against the model answers.
- **Reference:** reading guides, calculators, a whole-gas reader, and ECG limits from 1 to 19 years.
- **Offline:** the app and case text are saved on the first visit. Images are saved on request.

Progress, notes and exam answers stay in the resident's browser. There are no accounts, and none of it
is sent anywhere.

- **Web app:** Next.js 16 with TypeScript. It's mobile-first, so residents can use it on their phones.
- **Database:** Supabase (Postgres). It holds modules, cases, image credits and anonymous reports.
- **Hosting:** GitHub Pages, free from this public repository. A workflow republishes the site on
  every push to `main`.

Why Next.js: it is the most widely used React framework and can be built into a plain static site,
which GitHub Pages can host. The pages then read the cases from Supabase in the browser, using the
public key, and row-level security decides what residents can see.

## How it fits together

| Piece | Where | What it does |
| --- | --- | --- |
| Case content | `content/*.ts` | Each case is one typed record: vignette, gas values as fields, questions, worked answers, sources, licence and credit line. |
| Seed | `supabase/seed.sql` | Generated from `content/` by `npm run seed:build`. It loads the cases into Supabase as **drafts**. |
| Schema and rules | `supabase/migrations/` | Tables, and row-level security: residents can read only **published** cases and can send reports, but they can't read the reports. |
| Pages | `src/app/` | Home, the case list (`/cases/?m=ecg`), a case (`/case/?c=bg04`), drill, exam, progress, reference pages and calculators. Older `/module/?slug=` and `/case/?slug=` links still work. |
| Case loading | `src/lib/data.ts`, `src/lib/library.tsx` | Fetches all published cases once, and keeps a copy on the device. |
| Practice | `src/lib/progress.ts`, `drill.ts`, `exam.ts` | When a case comes back, how drill gases are made, and the exam clock. Progress is in `localStorage`. |
| Gas reader | `src/lib/gas.ts` | Reads a gas by the 7-step method. The drill and the calculator both use it. |
| ECG limits | `content/ecg-normals.ts`, `src/lib/ecg.ts` | Limits by age and sex from Palhares et al. 2017 (CC BY 4.0), and the caliper scale. **ECG images must be 250 mm wide at 25 mm/s**, as `scripts/ecg` draws them, or the calipers will be wrong. |
| ECG drill values | `content/ecg-measurements.ts` | Copied from the worked answers; a test checks that they agree. |
| Offline | `public/sw.js`, `scripts/build-offline.mjs` | Saves the app on the device. The build fills in the file list and version. |
| Formulas | `src/lib/acidbase.ts` | Anion gap, albumin correction, delta ratio, Winter's and other compensation rules, urine anion gap, oxygenation index, A–a gradient, corrected sodium and the chloride effect. All are tested against the worked cases. |
| Reports | `src/components/ReportButton.tsx` | The "Something wrong or unclear?" form on every case saves an anonymous note (case and message only) straight to Supabase. |
| Publishing | `.github/workflows/deploy-pages.yml` | Builds the static site and publishes it to GitHub Pages. |

Every case records who reviewed it in `reviewed_by`: `ai` (Claude) or `clinician`. The database
refuses `status = 'published'` until it is set, and the case page tells residents which kind of
review the case had.

## Setup, step by step

You need a free Supabase account. The site itself is published by GitHub.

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
   modules and all the cases, as drafts. Running it again is safe, because cases that
   already exist are skipped.

If you use the Supabase CLI instead, `supabase link` followed by `supabase db push` and then running the
seed file do the same.

### 3. Copy the two settings the app needs

In Supabase, open **Project Settings → API** (on newer projects it's **API Keys**) and copy:

- the **Project URL**
- the **anon public** key, or the **publishable** key on newer projects

Both end up in the published site, which is how Supabase is meant to be used. Row-level security
protects the data. **Never** use the `service_role` or secret key here.

### 4. Publish on GitHub Pages

1. Make the repository public: **Settings → General**, scroll to **Danger Zone**, choose **Change
   visibility → Make public**. (GitHub Pages is free for public repositories.)
2. **Settings → Pages:** under **Build and deployment → Source**, choose **GitHub Actions**.
3. **Settings → Secrets and variables → Actions → New repository secret.** Add two secrets:
   - `SUPABASE_URL`, set to the Project URL
   - `SUPABASE_ANON_KEY`, set to the anon or publishable key
4. **Actions → Deploy to GitHub Pages → Run workflow.** After a minute or two the site is live at
   `https://neetlogiq-spec.github.io/Paeds-pg-app/`. Every later push to `main` republishes it.

Until both secrets exist, the deploy workflow skips itself without failing.

The site will show no cases until you publish some, as described in the next step.

### 5. Review and publish cases

Check each case first: the vignette, the values and every answer. The Claude Doc "Blood gas cases,
batch 1" has a checklist and lists the points marked for your judgement, and the case page shows them
under "For the reviewer" while a case is a draft.

To publish a case, use either of these:

- **SQL Editor:** `select public.publish_case('bg01-cord-gas-birth-asphyxia');` records an AI review.
  Add `'clinician'` after the slug, as in `select public.publish_case('bg01-cord-gas-birth-asphyxia', 'clinician');`,
  when a clinician has checked it. A clinician review is never changed back to `ai`.
- **Table Editor → cases:** set `reviewed_by` to `ai` or `clinician`, change `status` to `published`,
  and save.

To take a case down again: `select public.unpublish_case('bg01-cord-gas-birth-asphyxia');`

The slugs are in the `slug` column of the `cases` table and in `content/`.

You can fix a typo straight away in **Table Editor → cases**. The change shows on the site within
seconds.

To change cases that are already in Supabase from the content files, generate an update file (the
seed skips existing cases) and run it in the SQL Editor. It changes content only, so published cases
stay published:

```bash
npx tsx scripts/build-case-update.ts supabase/updates/YYYYMMDD_name.sql "What changed" slug-one slug-two
```

**The review sheet** at `/review` makes this quicker for a clinician. It shows each published case with every
answer, the doses and the sources, and lists cases with a newer guideline first. Decisions stay in the
reviewer's browser. At the end they copy a block of SQL and send it to you, and running it records the
clinician review. If a case is edited after it was reviewed, the sheet asks for it to be reviewed again.

**Newer guidelines:** `content/newer-guidelines.ts` lists cases whose cited guideline has a newer edition that the
case hasn't been checked against. The case tells residents so. Remove the entry once it has been checked.

### 6. Read the reports

Open **Table Editor → reports**. Each row has the case, the message and the time. No name or email is
stored. Set `status` to `fixed` or `dismissed` when you've dealt with one.

### Optional: read the drafts in the app before publishing

The live site shows only published cases. On your own computer, run the app with
`NEXT_PUBLIC_SHOW_DRAFTS=1` and no Supabase values (see Development). It shows the draft cases bundled
with the code, with a "Preview" banner.

## Adding cases later

1. Add a new file in `content/` for the batch, such as `blood-gas-batch-3.ts`. Copy the shape of
   `blood-gas-batch-1.ts`, give every case a new slug and keep `status: "draft"`. Start each slug with
   a new code such as `bg21`: links use only that code, so they don't give away the answer.
2. Add the batch to `content/index.ts`.
3. Run `npm run seed:build`, commit, and push. CI checks that every gas agrees with the
   Henderson–Hasselbalch equation and that `seed.sql` is up to date. Because the repository is
   public, draft cases are readable in the code before you review them; residents see only published
   ones in the app.
4. Run the new `supabase/seed.sql` in the SQL Editor. Only the new cases are added.
5. Review the new cases and publish them as in step 5.

For X-ray and ECG cases, images go in the case's `images` list in the content file. An image whose
licence allows copies (such as CC BY) is saved under `public/images/` and served with the site; give
its path as `src`. An image we may only link to gets `src: null`, and the case shows a link to the
source page instead. Every image carries its source link, licence and credit, which the case page
shows. When a module's first batch is published, set its `status` to `live` in
**Table Editor → modules** (for X-ray, `supabase/updates/20261219_xray_module_live.sql` does this).

## Free plan notes

- Supabase pauses free projects after a week without visits. Opening the dashboard restores the
  project.
- GitHub Pages is free for public repositories and suits a small site like this one.

## Development

```bash
npm install
cp .env.example .env.local   # fill in the two Supabase values, or set NEXT_PUBLIC_SHOW_DRAFTS=1
npm run dev                  # http://localhost:3000
npm run build                # static site in out/
npm test                     # formulas, drill, progress, content and report checks
npm run test:e2e             # builds the site and tests it in a browser, offline included
npm run preview              # serve out/ on http://localhost:4173, as GitHub Pages would
npm run typecheck
npm run seed:build           # regenerate supabase/seed.sql after editing content/
```

CI (GitHub Actions) runs the typecheck, tests, the seed check, a production build and the browser tests, which include an accessibility scan of every page. It also applies
the migration and the seed to a real Postgres and checks the security rules: residents can't read
drafts or reports, can't set a report's status, and can't publish a case.

## Content and licences

The blood gas cases are original teaching cases written for this app. Each case lists the guidelines
and papers its thresholds come from, and whether the full text or only the abstract was read. Images
added later must keep their source's licence and credit line, which the app shows on each case.

This is a teaching tool. It does not replace clinical judgement, seniors or unit protocols.
