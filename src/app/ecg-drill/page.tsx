"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CaseImages } from "@/components/CaseImages";
import { LibraryGate, StatusBanner } from "@/components/Status";
import { caseHref, findCase, type Library } from "@/lib/data";
import { allowance, asked, ECG_SKILLS, isClose, nextTracing, readTyped } from "@/lib/ecg-drill";
import { useLibrary } from "@/lib/library";
import { recordDrill } from "@/lib/progress";
import { updateProgress, useProgress } from "@/lib/store";
import { ECG_MEASUREMENTS } from "../../../content/ecg-measurements";

function Drill({ library }: { library: Library }) {
  const progress = useProgress();
  const pool = useMemo(
    () =>
      ECG_MEASUREMENTS.flatMap((m) => {
        const c = findCase(library.cases, m.code);
        const image = c?.images[m.image];
        return c && image?.src ? [{ m, c, image }] : [];
      }),
    [library],
  );
  const [at, setAt] = useState<number | null>(null);
  const [typed, setTyped] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    if (pool.length) setAt((i) => (i !== null && i < pool.length ? i : nextTracing(pool.length, null)));
  }, [pool]);
  if (!pool.length) return <p>The ECG cases aren&apos;t published yet.</p>;
  const now = at === null ? null : pool[at];
  if (!now) return null;
  const questions = asked(now.m);
  const ready = questions.every((q) => readTyped(q.skill, typed[q.skill] ?? "") !== null);
  const seen = ECG_SKILLS.filter((s) => (progress.drills[s.key]?.n ?? 0) > 0);

  function check(e: React.FormEvent) {
    e.preventDefault();
    if (!ready || checked) return;
    updateProgress((p) => questions.reduce((x, q) => recordDrill(x, q.key, isClose(q.skill, now!.m[q.skill]!, typed[q.skill])), p));
    setChecked(true);
  }
  return (
    <>
      <div className="case-grid" key={`${now.m.code}-${now.m.image}`}>
        <div className="evidence">
          <p className="age">{now.c.age_label}</p>
          <CaseImages images={[now.image]} kind="ecg" />
        </div>
        <form className="calc" onSubmit={check}>
          {questions.map((q) => {
            const value = now.m[q.skill]!;
            const ok = checked && isClose(q.skill, value, typed[q.skill]);
            const show = (n: number) => (q.skill === "rate" ? `${n} per minute` : `${(n / 1000).toFixed(2)} s`);
            return (
              <div key={q.skill} style={{ marginBottom: 16 }}>
                <label htmlFor={`m-${q.skill}`}>{q.prompt}</label>
                <input
                  id={`m-${q.skill}`}
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  readOnly={checked}
                  value={typed[q.skill] ?? ""}
                  onChange={(e) => setTyped({ ...typed, [q.skill]: e.target.value })}
                  style={{ maxWidth: 220 }}
                />
                {checked ? (
                  <p style={{ margin: "6px 0 0" }} role="status">
                    <span className={`verdict ${ok ? "ok" : "no"}`}>{ok ? "Close enough." : "Measure again."}</span> About {show(value)}{" "}
                    <span className="muted">
                      (within {q.skill === "rate" ? allowance(q.skill, value) : `${(allowance(q.skill, value) / 1000).toFixed(2)} s`})
                    </span>
                  </p>
                ) : null}
              </div>
            );
          })}
          <div className="row">
            {checked ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setAt(nextTracing(pool.length, at));
                    setTyped({});
                    setChecked(false);
                    window.scrollTo({ top: 0 });
                  }}
                >
                  Next ECG
                </button>
                <Link className="button quiet" href={caseHref(now.c.slug)}>
                  Open this case
                </Link>
              </>
            ) : (
              <button type="submit" disabled={!ready}>
                Check my measurements
              </button>
            )}
          </div>
        </form>
      </div>
      {seen.length ? (
        <>
          <h2>Your accuracy so far</h2>
          {seen.map((s) => {
            const { n, ok } = progress.drills[s.key];
            return (
              <div className="meter" key={s.key}>
                <span>{s.label}</span>
                <span className="bar">
                  <i style={{ width: `${(100 * ok) / n}%` }} />
                </span>
                <span>
                  {ok} of {n}
                </span>
              </div>
            );
          })}
        </>
      ) : null}
    </>
  );
}

export default function EcgDrillPage() {
  const library = useLibrary();
  return (
    <div className="page wide">
      <StatusBanner />
      <h1>ECG measuring drill</h1>
      <p className="muted" style={{ maxWidth: "62ch" }}>
        Open the tracing, zoom in and use the calipers, then write down what you measured. These are real ECGs from the cases, so you may
        meet them again there. <Link href="/ecg-guide">How the calipers work</Link>
      </p>
      {library.status === "ready" ? <Drill library={library} /> : <LibraryGate />}
    </div>
  );
}
