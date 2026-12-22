"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { dataSource, loadLibrary, type Library } from "./data";

// Shows the copy saved on this device at once, then refreshes it from the
// database. With no connection, the saved copy is what residents read.

export type LibraryState =
  | { status: "loading" }
  | { status: "error"; retry: () => void }
  | (Library & { status: "ready"; offline: boolean });

const KEY = "paedspg:library:1";
const Ctx = createContext<LibraryState>({ status: "loading" });

function readSaved(): Library | null {
  try {
    const x = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return x && Array.isArray(x.modules) && Array.isArray(x.cases) ? x : null;
  } catch {
    return null;
  }
}

export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const [library, setLibrary] = useState<Library | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    const keep = dataSource() === "supabase";
    if (keep) setLibrary((now) => now ?? readSaved());
    setFailed(false);
    loadLibrary().then(
      (fresh) => {
        if (!live) return;
        setLibrary(fresh);
        if (keep) {
          try {
            localStorage.setItem(KEY, JSON.stringify(fresh));
          } catch {
            // No room to save: the app still works online.
          }
        }
      },
      () => live && setFailed(true),
    );
    return () => {
      live = false;
    };
  }, [attempt]);

  useEffect(() => {
    if (!failed) return;
    const again = () => setAttempt((n) => n + 1);
    window.addEventListener("online", again);
    return () => window.removeEventListener("online", again);
  }, [failed]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  const value = useMemo<LibraryState>(() => {
    if (library) return { status: "ready", offline: failed, ...library };
    return failed ? { status: "error", retry } : { status: "loading" };
  }, [library, failed, retry]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useLibrary = () => useContext(Ctx);
