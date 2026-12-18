import type { DataSource } from "@/lib/data";

export function SourceBanner({ source }: { source: DataSource }) {
  if (source === "bundled") {
    return (
      <p className="banner" role="note">
        Preview: these are unreviewed draft cases bundled with the app, not the live database. Don&apos;t
        share this link with residents.
      </p>
    );
  }
  if (source === "unconfigured") {
    return (
      <p className="banner" role="note">
        The case database isn&apos;t connected yet. Add the Supabase settings described in the README,
        then redeploy.
      </p>
    );
  }
  return null;
}
