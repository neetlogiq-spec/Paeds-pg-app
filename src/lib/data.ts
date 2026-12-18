import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { allCases, modules as bundledModules } from "../../content";
import type { CaseRecord, ModuleRecord, ModuleSlug } from "./types";

/**
 * Where content comes from:
 *  - "supabase": the live database (only published cases are visible).
 *  - "bundled": the draft cases shipped with the code, for local development
 *    or a private preview deployment with SHOW_DRAFTS=1.
 *  - "unconfigured": production without Supabase settings; shows a setup note.
 */
export type DataSource = "supabase" | "bundled" | "unconfigured";

export type CaseWithId = CaseRecord & { id: string | null };

export function dataSource(): DataSource {
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return "supabase";
  }
  if (process.env.SHOW_DRAFTS === "1" || process.env.NODE_ENV === "development") {
    return "bundled";
  }
  return "unconfigured";
}

let client: SupabaseClient | null = null;

export function supabase(): SupabaseClient {
  if (!client) {
    client = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { auth: { persistSession: false, autoRefreshToken: false } },
    );
  }
  return client;
}

const CASE_COLUMNS =
  "id, slug, module_slug, sort_order, title, age_group, age_label, teaching_point, vignette, samples, extra_findings, questions, citations, licence, credit_line, review_notes, reviewed_by_clinician, status";

type CaseRow = Omit<CaseRecord, "module"> & { id: string; module_slug: ModuleSlug };

function fromRow(row: CaseRow): CaseWithId {
  const { module_slug, ...rest } = row;
  return { ...rest, module: module_slug };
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
  return [...bundledModules].sort(bySortOrder);
}

export async function getModule(slug: string): Promise<ModuleRecord | null> {
  const all = await listModules();
  return all.find((m) => m.slug === slug) ?? null;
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
    return allCases
      .filter((c) => c.module === module)
      .sort(bySortOrder)
      .map((c) => ({ ...c, id: null }));
  }
  return [];
}

export async function getCase(slug: string): Promise<CaseWithId | null> {
  const source = dataSource();
  if (source === "supabase") {
    const { data, error } = await supabase()
      .from("cases")
      .select(CASE_COLUMNS)
      .eq("slug", slug)
      .maybeSingle();
    if (error) throw new Error(`Could not load the case: ${error.message}`);
    return data ? fromRow(data as CaseRow) : null;
  }
  if (source === "bundled") {
    const found = allCases.find((c) => c.slug === slug);
    return found ? { ...found, id: null } : null;
  }
  return null;
}

/** The case before and after this one in its module, for next/previous links. */
export async function neighbours(c: CaseRecord) {
  const list = await listCases(c.module);
  const i = list.findIndex((x) => x.slug === c.slug);
  return { prev: i > 0 ? list[i - 1] : null, next: i >= 0 && i < list.length - 1 ? list[i + 1] : null };
}
