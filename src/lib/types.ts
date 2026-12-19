// Shapes shared by the bundled content, the seed builder and the pages.

export type ModuleSlug = "abg" | "vbg" | "xray" | "ecg";
export type ModuleStatus = "live" | "coming_soon";
export type CaseStatus = "draft" | "published";
export type Reviewer = "ai" | "clinician";
export type SampleType = "ABG" | "VBG" | "cord" | "capillary";

export interface ModuleRecord {
  slug: ModuleSlug;
  title: string;
  description: string;
  status: ModuleStatus;
  sort_order: number;
}

/**
 * One measured gas. Every analyte has a fixed key and unit so the app can
 * check and compare cases. Anything unusual goes in `other`.
 * Units: pCO2/pO2 mmHg; HCO3, BE, Na, K, Cl, lactate, BHB mmol/L;
 * glucose mg/dL; albumin g/dL; ammonia µmol/L.
 */
export interface GasValues {
  ph?: number;
  pco2?: number;
  po2?: number;
  hco3?: number;
  be?: number;
  na?: number;
  k?: number;
  cl?: number;
  lactate?: number;
  glucose_mgdl?: number;
  albumin_gdl?: number;
  bhb?: number;
  ammonia_umol?: number;
  urea_mgdl?: number;
  other?: { label: string; value: string; unit?: string }[];
}

export interface Sample {
  label: string;
  sample_type: SampleType;
  values: GasValues;
}

export interface Question {
  prompt: string;
  answer: string;
}

/**
 * An image shown with a case. `src` is a path under /public (served with the
 * site) or null when the licence only lets us link to the source page.
 */
export interface CaseImage {
  src: string | null;
  alt: string;
  caption: string;
  source_url: string;
  source_label: string;
  credit: string;
  licence: string;
}

export interface Citation {
  text: string;
  /** Whether the full text was read, or only the abstract or metadata. */
  checked: "full text" | "abstract" | "not checked";
}

export interface CaseRecord {
  slug: string;
  module: ModuleSlug;
  sort_order: number;
  title: string;
  age_group: "newborn" | "infant" | "child" | "adolescent";
  age_label: string;
  teaching_point: string;
  vignette: string;
  samples: Sample[];
  /** Images for X-ray (and later ECG) cases. Empty for blood gas cases. */
  images: CaseImage[];
  /** Extra results shown under the gas table, such as a urine sample. */
  extra_findings: string | null;
  questions: Question[];
  citations: Citation[];
  licence: string;
  credit_line: string;
  /** Points the reviewer should check before publishing. */
  review_notes: string | null;
  /** Who reviewed the case: AI (Claude) or a clinician. Null until reviewed. */
  reviewed_by: Reviewer | null;
  status: CaseStatus;
}

export interface ImageRecord {
  case_slug: string | null;
  storage_path: string;
  source_url: string;
  licence: string;
  credit: string;
  alt_text: string;
}
