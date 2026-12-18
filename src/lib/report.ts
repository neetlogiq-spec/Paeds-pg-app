export type ReportCheck =
  | { ok: true; spam: boolean; caseSlug: string; message: string }
  | { ok: false; status: number; error: string };

const SLUG = /^[a-z0-9-]{1,100}$/;

/** Checks a report sent from the case page before it reaches the database. */
export function validateReport(body: unknown): ReportCheck {
  if (typeof body !== "object" || body === null) {
    return { ok: false, status: 400, error: "The report could not be read." };
  }
  const { caseSlug, message, website } = body as Record<string, unknown>;
  if (typeof caseSlug !== "string" || !SLUG.test(caseSlug)) {
    return { ok: false, status: 400, error: "The report is missing its case." };
  }
  if (typeof message !== "string") {
    return { ok: false, status: 400, error: "Please write a few words about the problem." };
  }
  const trimmed = message.trim();
  if (trimmed.length < 3) {
    return { ok: false, status: 400, error: "Please write a few words about the problem." };
  }
  if (trimmed.length > 2000) {
    return { ok: false, status: 400, error: "Please keep the report under 2,000 characters." };
  }
  const spam = typeof website === "string" && website.trim().length > 0;
  return { ok: true, spam, caseSlug, message: trimmed };
}
