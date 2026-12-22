// Content loading in the browser. The site is static (GitHub Pages), so the
// pages ask Supabase for content directly, with the public anon key and
// row-level security deciding what residents can see.

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { CaseRecord, ModuleRecord, ModuleSlug } from "./types";

/**
 *  - "supabase": the live database (only published cases are visible).
 *  - "bundled": the draft cases shipped with the code, for checking drafts
 *    locally with NEXT_PUBLIC_SHOW_DRAFTS=1.
 *  - "unconfigured": built without Supabase settings; shows a setup note.
 */
export type DataSource = "supabase" | "bundled" | "unconfigured";

export type CaseWithId = CaseRecord & { id: string | null };

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function dataSource(): DataSource {
  if (URL && KEY) return "supabase";
  if (process.env.NEXT_PUBLIC_SHOW_DRAFTS === "1") return "bundled";
  return "unconfigured";
}

let client: SupabaseClient | null = null;

export function supabase(): SupabaseClient {
  if (!URL || !KEY) throw new Error("Supabase is not configured");
  if (!client) {
    client = createClient(URL, KEY, { auth: { persistSession: false, autoRefreshToken: false } });
  }
  return client;
}

// Drafts are for the local preview only. The check on the build-time setting
// drops them from live builds altogether, so residents never download them.
async function bundled() {
  if (process.env.NEXT_PUBLIC_SHOW_DRAFTS !== "1") return { modules: [], cases: [] };
  const mod = await import("../../content");
  return { modules: mod.modules, cases: mod.allCases };
}

// "*" rather than a column list, so the site keeps working while a database
// change is being rolled out.
const CASE_COLUMNS = "*";

type CaseRow = Omit<CaseRecord, "module" | "reviewed_by" | "images"> & {
  id: string;
  images?: CaseRecord["images"];
  module_slug: ModuleSlug;
  reviewed_by?: CaseRecord["reviewed_by"];
};

function fromRow(row: CaseRow): CaseWithId {
  return {
    id: row.id,
    slug: row.slug,
    module: row.module_slug,
    sort_order: row.sort_order,
    title: row.title,
    age_group: row.age_group,
    age_label: row.age_label,
    teaching_point: row.teaching_point,
    vignette: row.vignette,
    samples: row.samples,
    images: row.images ?? [],
    extra_findings: row.extra_findings,
    questions: row.questions,
    citations: row.citations,
    licence: row.licence,
    credit_line: row.credit_line,
    review_notes: row.review_notes,
    reviewed_by: row.reviewed_by ?? null,
    status: row.status,
  };
}

const bySortOrder = <T extends { sort_order: number }>(a: T, b: T) => a.sort_order - b.sort_order;

/** Everything a resident can see. It is small (about 60 KB compressed), so it loads in one go and is kept for offline use. */
export interface Library {
  modules: ModuleRecord[];
  cases: CaseWithId[];
}

export async function loadLibrary(): Promise<Library> {
  const source = dataSource();
  if (source === "supabase") {
    const [m, c] = await Promise.all([
      supabase().from("modules").select("slug, title, description, status, sort_order").order("sort_order"),
      supabase().from("cases").select(CASE_COLUMNS).order("sort_order"),
    ]);
    if (m.error || c.error) throw new Error("The cases didn't load.");
    return shape(m.data as ModuleRecord[], (c.data as CaseRow[]).map(fromRow));
  }
  if (source === "bundled") {
    const { modules, cases } = await bundled();
    return shape(modules, cases.map((c) => ({ ...c, id: null })));
  }
  return { modules: [], cases: [] };
}

/** Sorts by module, then case order, and leaves out modules that aren't open yet. */
function shape(modules: ModuleRecord[], cases: CaseWithId[]): Library {
  const sorted = [...modules].sort(bySortOrder);
  const live = sorted.filter((m) => m.status === "live");
  return { modules: sorted, cases: live.flatMap((m) => cases.filter((c) => c.module === m.slug).sort(bySortOrder)) };
}

/**
 * The short code at the front of every slug, such as "xr07". Links use it
 * because the full slug names the diagnosis.
 */
export const caseCode = (slug: string) => slug.split("-")[0];
export const caseHref = (slug: string, extra = "") => `/case?c=${caseCode(slug)}${extra}`;

/** Finds a case by its code or, for older links, its full slug. */
export function findCase(cases: readonly CaseWithId[], ref: string): CaseWithId | null {
  return cases.find((c) => c.slug === ref) ?? cases.find((c) => caseCode(c.slug) === ref) ?? null;
}

/** Saves an anonymous report. Row-level security allows only published cases. */
export async function sendReport(caseId: string | null, message: string): Promise<void> {
  if (dataSource() !== "supabase" || !caseId) {
    throw new Error("Reports aren't connected in this preview. They work on the live site.");
  }
  const { error } = await supabase().from("reports").insert({ case_id: caseId, message });
  if (error) throw new Error("The report didn't go through. Please try again.");
}
