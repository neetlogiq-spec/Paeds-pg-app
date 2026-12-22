"use client";

import { dataSource } from "@/lib/data";
import { useLibrary } from "@/lib/library";

/** Says when residents are looking at drafts, a saved copy, or nothing. */
export function StatusBanner() {
  const library = useLibrary();
  const source = dataSource();
  if (source === "bundled") {
    return (
      <p className="banner" role="note">
        Preview: these are the draft cases bundled with the code, not the live database.
      </p>
    );
  }
  if (source === "unconfigured") {
    return (
      <p className="banner" role="note">
        The case database isn&apos;t connected yet. Add the two Supabase secrets described in the README, then run the
        deploy again.
      </p>
    );
  }
  if (library.status === "ready" && library.offline) {
    return (
      <p className="banner" role="status">
        You&apos;re offline. These are the cases saved on this device; your progress is still recorded.
      </p>
    );
  }
  return null;
}

export function LibraryGate() {
  const library = useLibrary();
  if (library.status === "loading") {
    return (
      <p className="muted" role="status">
        Loading cases…
      </p>
    );
  }
  if (library.status === "error") {
    return (
      <p className="banner" role="alert">
        The cases didn&apos;t load. Check your connection.
        <button type="button" className="quiet" onClick={library.retry}>
          Try again
        </button>
      </p>
    );
  }
  return null;
}
