"use client";

import { useEffect, useState } from "react";

export type AsyncState<T> =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "done"; data: T };

/** Runs an async loader when its key changes and tracks loading and errors. */
export function useAsync<T>(load: () => Promise<T>, key: string): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({ status: "loading" });
  useEffect(() => {
    let live = true;
    setState({ status: "loading" });
    load().then(
      (data) => live && setState({ status: "done", data }),
      (err: unknown) =>
        live && setState({ status: "error", message: err instanceof Error ? err.message : "Something went wrong." }),
    );
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return state;
}

export function Loading() {
  return <p className="muted" role="status">Loading…</p>;
}

export function LoadError({ message }: { message: string }) {
  return (
    <p className="banner" role="alert">
      {message} Check your connection and reload the page.
    </p>
  );
}
