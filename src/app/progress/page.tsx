"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { CaseList } from "@/components/CaseList";
import { OfflineControl } from "@/components/Offline";
import { LibraryGate } from "@/components/Status";
import { useLibrary } from "@/lib/library";
import { countDue, emptyProgress, mergeProgress, parseProgress, scoreOf } from "@/lib/progress";
import { getProgress, updateProgress, useProgress } from "@/lib/store";
import { useNow } from "@/lib/useNow";

const AGE = { newborn: "Newborn", infant: "Infant and toddler", child: "Child", adolescent: "Adolescent" } as const;

export default function ProgressPage() {
  const library = useLibrary();
  const progress = useProgress();
  const now = useNow();
  const file = useRef<HTMLInputElement>(null);
  const [said, setSaid] = useState("");

  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(getProgress())], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "paeds-pg-progress.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function restore(f: File | undefined) {
    if (!f) return;
    try {
      const got = parseProgress(JSON.parse(await f.text()));
      if (!got) throw new Error();
      updateProgress((p) => mergeProgress(p, got));
      setSaid("Progress added to this device.");
    } catch {
      setSaid("That file isn't a Paeds PG progress file.");
    }
    if (file.current) file.current.value = "";
  }

  if (library.status !== "ready" || !now) {
    return (
      <div className="page">
        <h1>Your progress</h1>
        <LibraryGate />
      </div>
    );
  }
  const { cases, modules } = library;
  const done = cases.filter((c) => (progress.cases[c.slug]?.runs ?? 0) > 0);
  const avg = (xs: typeof cases) => {
    const d = xs.filter((c) => progress.cases[c.slug]?.last.length);
    return d.length ? Math.round((100 * d.reduce((a, c) => a + scoreOf(progress.cases[c.slug].last), 0)) / d.length) : null;
  };
  const weak = done
    .filter((c) => progress.cases[c.slug].last.includes(0))
    .sort((a, b) => scoreOf(progress.cases[a.slug].last) - scoreOf(progress.cases[b.slug].last))
    .slice(0, 8);
  const overall = avg(cases);
  const groups: { title: string; rows: [string, typeof cases][] }[] = [
    { title: "By type", rows: modules.filter((m) => m.status === "live").map((m) => [m.title, cases.filter((c) => c.module === m.slug)]) },
    {
      title: "By age",
      rows: (Object.keys(AGE) as (keyof typeof AGE)[]).map((a) => [AGE[a], cases.filter((c) => c.age_group === a)]),
    },
  ];

  return (
    <div className="page">
      <h1>Your progress</h1>
      {done.length ? (
        <>
          <div className="stats">
            <div>
              <b>
                {done.length} of {cases.length}
              </b>
              cases done
            </div>
            <div>
              <b>{overall}%</b>
              average last score
            </div>
            <div>
              <b>{countDue(cases, progress, now)}</b>
              due again now
            </div>
          </div>
          {groups.map((g) => (
            <section key={g.title}>
              <h2>{g.title}</h2>
              <p className="small muted">Average last score on the cases you have done.</p>
              {g.rows.map(([label, xs]) => {
                const v = avg(xs);
                return (
                  <div className="meter" key={label}>
                    <span>{label}</span>
                    <span className="bar">
                      <i style={{ width: `${v ?? 0}%` }} />
                    </span>
                    <span>{v === null ? "Not yet" : `${v}%`}</span>
                  </div>
                );
              })}
            </section>
          ))}
          {weak.length ? (
            <>
              <h2>Worth another look</h2>
              <CaseList cases={weak} modules={modules} progress={progress} now={now} />
            </>
          ) : null}
        </>
      ) : (
        <p>
          Nothing here yet. Finish a case and your scores show up by type and age. <Link href="/">Start your next case</Link>
        </p>
      )}

      <h2>Use it without internet</h2>
      <OfflineControl />

      <h2>Move or clear your progress</h2>
      <p>
        Your progress and notes are saved only in this browser. Nobody else can see them, and clearing your browser data deletes
        them. To move to another phone or computer, save a file here and open it there.
      </p>
      <div className="row">
        <button type="button" className="quiet" onClick={download}>
          Save to a file
        </button>
        <button type="button" className="quiet" onClick={() => file.current?.click()}>
          Add from a file
        </button>
        <input ref={file} type="file" accept="application/json,.json" hidden onChange={(e) => restore(e.target.files?.[0])} />
        <button
          type="button"
          className="link"
          onClick={() => {
            if (window.confirm("Clear all your progress, stars and notes on this device? This can't be undone.")) {
              updateProgress(emptyProgress);
              setSaid("Progress cleared.");
            }
          }}
        >
          Clear everything
        </button>
      </div>
      <p role="status" style={{ marginTop: 10 }}>
        {said}
      </p>
    </div>
  );
}
