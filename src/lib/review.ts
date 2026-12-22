// The clinician's review sheet. Decisions stay in their browser until they copy
// the result and send it to whoever runs the database.

export interface Decision {
  verdict: "ok" | "change";
  note: string;
  /** Fingerprint of the case text that was read, so later edits show up. */
  seen: string;
}
export type Review = Record<string, Decision>;

interface Reviewable {
  slug: string;
  vignette: string;
  samples: unknown;
  extra_findings: string | null;
  questions: unknown;
}

/** A short fingerprint of everything clinical in a case (FNV-1a). */
export function fingerprint(c: Reviewable): string {
  let h = 0x811c9dc5;
  for (const ch of JSON.stringify([c.vignette, c.samples, c.extra_findings, c.questions])) h = Math.imul(h ^ ch.codePointAt(0)!, 0x01000193);
  return (h >>> 0).toString(36);
}

export function parseReview(raw: unknown): Review {
  const out: Review = {};
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return out;
  for (const [slug, d] of Object.entries(raw as Record<string, Partial<Decision> | null>)) {
    if (!/^[a-z0-9-]+$/.test(slug) || !d || (d.verdict !== "ok" && d.verdict !== "change")) continue;
    out[slug] = { verdict: d.verdict, note: typeof d.note === "string" ? d.note : "", seen: typeof d.seen === "string" ? d.seen : "" };
  }
  return out;
}

/** The decision, unless the case has changed since it was made. */
export const current = (r: Review, c: Reviewable): Decision | null => (r[c.slug]?.seen === fingerprint(c) ? r[c.slug] : null);

/** SQL that records approved cases as checked by a clinician, with requested changes as comments. */
export function reviewSql(cases: readonly (Reviewable & { title: string })[], r: Review): string {
  const ok = cases.filter((c) => current(r, c)?.verdict === "ok");
  const change = cases.filter((c) => current(r, c)?.verdict === "change");
  const comment = (s: string) => s.replace(/\s+/g, " ").trim();
  return [
    `-- Clinician review: ${ok.length} approved, ${change.length} need changes.`,
    "-- Run in the Supabase SQL Editor. It records the review and publishes the approved cases.",
    ...ok.map((c) => `select public.publish_case('${c.slug}', 'clinician');`),
    ...(change.length ? ["", "-- Changes asked for (not applied by this script):"] : []),
    ...change.map((c) => `-- ${c.slug}: ${comment(r[c.slug].note) || "no note"}`),
    "",
  ].join("\n");
}
