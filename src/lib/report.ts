export type ReportCheck =
  | { ok: true; spam: boolean; message: string }
  | { ok: false; error: string };

/**
 * Checks a report before it is sent. `website` is a hidden field that people
 * never see; if it is filled in, a bot sent the form.
 */
export function validateReport(message: unknown, website?: unknown): ReportCheck {
  if (typeof message !== "string") {
    return { ok: false, error: "Please write a few words about the problem." };
  }
  const trimmed = message.trim();
  if (trimmed.length < 3) {
    return { ok: false, error: "Please write a few words about the problem." };
  }
  if (trimmed.length > 2000) {
    return { ok: false, error: "Please keep the report under 2,000 characters." };
  }
  const spam = typeof website === "string" && website.trim().length > 0;
  return { ok: true, spam, message: trimmed };
}
