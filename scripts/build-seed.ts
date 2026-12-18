// Builds supabase/seed.sql from the content in /content.
//   npm run seed:build   writes the file
//   npm run seed:check   fails if the file is out of date (used in CI)
//
// Existing rows are left alone (ON CONFLICT DO NOTHING), so running the seed
// again never undoes a review or overwrites an edit made in Supabase.

import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { allCases, modules } from "../content";
import { buildSeedSql } from "../src/lib/seed-sql";

const target = path.join(__dirname, "..", "supabase", "seed.sql");
const sql = buildSeedSql(modules, allCases);

if (process.argv.includes("--check")) {
  let current = "";
  try {
    current = readFileSync(target, "utf8");
  } catch {
    // missing file counts as out of date
  }
  if (current !== sql) {
    console.error("supabase/seed.sql is out of date. Run: npm run seed:build");
    process.exit(1);
  }
  console.log("supabase/seed.sql is up to date.");
} else {
  writeFileSync(target, sql);
  console.log(`Wrote ${path.relative(process.cwd(), target)} (${allCases.length} cases).`);
}
