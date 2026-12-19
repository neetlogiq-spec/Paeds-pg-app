import type { DataSource } from "@/lib/data";

export function SourceBanner({ source }: { source: DataSource }) {
  if (source === "bundled") {
    return (
      <p className="banner" role="note">
        Preview: these are unreviewed draft cases bundled with the code, not the live database.
      </p>
    );
  }
  if (source === "unconfigured") {
    return (
      <p className="banner" role="note">
        The case database isn&apos;t connected yet. Add the two Supabase secrets described in the README,
        then run the deploy again.
      </p>
    );
  }
  return null;
}
