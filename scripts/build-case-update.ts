// Writes an SQL file of UPDATE statements for cases that already exist in
// Supabase (the seed skips existing slugs).
//   npx tsx scripts/build-case-update.ts <output.sql> "<header>" slug [slug...]

import { writeFileSync } from "node:fs";
import { allCases } from "../content";
import { buildCaseUpdateSql } from "../src/lib/seed-sql";

const [out, header, ...slugs] = process.argv.slice(2);
if (!out || !header || slugs.length === 0) {
  console.error('Usage: npx tsx scripts/build-case-update.ts <output.sql> "<header>" slug [slug...]');
  process.exit(1);
}
const cases = slugs.map((slug) => {
  const c = allCases.find((x) => x.slug === slug);
  if (!c) throw new Error(`No case with slug ${slug}`);
  return c;
});
writeFileSync(out, buildCaseUpdateSql(cases, header));
console.log(`Wrote ${out} (${cases.length} cases).`);
