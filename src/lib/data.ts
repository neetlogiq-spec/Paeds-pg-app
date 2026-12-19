"use client";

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

// Drafts are loaded only in the local preview, as a separate chunk, so the
// live site never downloads them.
async function bundled() {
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

export async function listModules(): Promise<ModuleRecord[]> {
  const source = dataSource();
  if (source === "supabase") {
    const { data, error } = await supabase()
      .from("modules")
      .select("slug, title, description, status, sort_order")
      .order("sort_order");
    if (error) throw new Error(`Could not load modules: ${error.message}`);
    return data as ModuleRecord[];
  }
  if (source === "bundled") return [...(await bundled()).modules].sort(bySortOrder);
  return [];
}

export async function getModule(slug: string): Promise<ModuleRecord | null> {
  return (await listModules()).find((m) => m.slug === slug) ?? null;
}

export async function listCases(module: string): Promise<CaseWithId[]> {
  const source = dataSource();
  if (source === "supabase") {
    const { data, error } = await supabase()
      .from("cases")
      .select(CASE_COLUMNS)
      .eq("module_slug", module)
      .order("sort_order");
    if (error) throw new Error(`Could not load cases: ${error.message}`);
    return (data as CaseRow[]).map(fromRow);
  }
  if (source === "bundled") {
    return (await bundled()).cases
      .filter((c) => c.module === module)
      .sort(bySortOrder)
      .map((c) => ({ ...c, id: null }));
  }
  return [];
}

export async function getCase(slug: string): Promise<CaseWithId | null> {
  const source = dataSource();
  if (source === "supabase") {
    const { data, error } = await supabase().from("cases").select(CASE_COLUMNS).eq("slug", slug).maybeSingle();
    if (error) throw new Error(`Could not load the case: ${error.message}`);
    return data ? fromRow(data as CaseRow) : null;
  }
  if (source === "bundled") {
    const found = (await bundled()).cases.find((c) => c.slug === slug);
    return found ? { ...found, id: null } : null;
  }
  return null;
}

/** Saves an anonymous report. Row-level security allows only published cases. */
export async function sendReport(caseId: string | null, message: string): Promise<void> {
  if (dataSource() !== "supabase" || !caseId) {
    throw new Error("Reports aren't connected in this preview. They work on the live site.");
  }
  const { error } = await supabase().from("reports").insert({ case_id: caseId, message });
  if (error) throw new Error("The report didn't go through. Please try again.");
}
