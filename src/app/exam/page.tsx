"use client";

import { useCallback, useEffect, useState } from "react";
import { Dots } from "@/components/CaseList";
import { Chem } from "@/components/Chem";
import { Evidence, MarkButtons } from "@/components/Evidence";
import { LibraryGate, StatusBanner } from "@/components/Status";
import { findCase, type CaseWithId, type Library } from "@/lib/data";
import { clock, nextStation, parseExam, pickStations, startExam, tick, type Exam } from "@/lib/exam";
import { useLibrary } from "@/lib/library";
import { finishCase, scoreOf, type Mark } from "@/lib/progress";
import { updateProgress } from "@/lib/store";
import { useNow } from "@/lib/useNow";

const KEY = "paedspg:exam";

function Setup({ library, onStart }: { library: Library; onStart: (e: Exam) => void }) {
  const live = library.modules.filter((m) => m.status === "live");
  const [mods, setMods] = useState<string[]>(live.map((m) => m.slug));
  const [n, setN] = useState(5);
  const [minutes, setMinutes] = useState(5);
  const pool = library.cases.filter((c) => mods.includes(c.module));
  const count = Math.min(n, pool.length);
  return (
    <>
      <h1>Timed exam</h1>
      <p>
        Stations run one after another, like an OSCE. You see each case with all its questions and write short answers. When the
        bell goes, you move on and can&apos;t go back. At the end you mark each answer against the model answer.
      </p>
      <fieldset>
        <legend>Stations from</legend>
        {live.map((m) => (
          <label className="check" key={m.slug}>
            <input
              type="checkbox"
              checked={mods.includes(m.slug)}
              onChange={(e) => setMods(e.target.checked ? [...mods, m.slug] : mods.filter((x) => x !== m.slug))}
            />
            {m.title}
          </label>
        ))}
      </fieldset>
      {(
        [
          ["Number of stations", [3, 5, 8, 12], n, setN, ""],
          ["Minutes at each", [3, 5, 8], minutes, setMinutes, " min"],
        ] as const
      ).map(([title, choices, value, set, unit]) => (
        <fieldset key={title}>
          <legend>{title}</legend>
          <div className="seg">
            {choices.map((x) => (
              <label key={x}>
                <input type="radio" name={title} checked={value === x} onChange={() => set(x)} />
                <span>
                  {x}
                  {unit}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <button type="button" disabled={!count} onClick={() => onStart(startExam(pickStations(pool, count), minutes, Date.now()))}>
        {count ? `Start: ${count} stations, ${count * minutes} minutes` : "Choose at least one type"}
      </button>
    </>
  );
}

function Station({ c, exam, now, onChange, onLeave }: { c: CaseWithId; exam: Exam; now: number; onChange: (e: Exam) => void; onLeave: () => void }) {
  const left = exam.endsAt - now;
  const answers = exam.answers[c.slug] ?? [];
  const last = exam.at + 1 === exam.stations.length;
  return (
    <>
      <div className={`clock ${left < 60_000 ? "late" : ""}`}>
        <span>
          Station {exam.at + 1} of {exam.stations.length}
        </span>
        <b role="timer" aria-label="Time left">
          {clock(left)}
        </b>
        <button type="button" onClick={() => onChange(nextStation(exam, Date.now()))}>
          {last ? "Finish" : "Move on"}
        </button>
      </div>
      <div className="case-grid">
        <div className="evidence">
          <h1>{c.title}</h1>
          <p className="age">{c.age_label}</p>
          <Evidence c={c} />
        </div>
        <ol className="qa">
          {c.questions.map((q, i) => (
            <li key={i}>
              <h3>
                <label htmlFor={`q${i}`} style={{ font: "inherit" }}>
                  {i + 1}. <Chem>{q.prompt}</Chem>
                </label>
              </h3>
              <textarea
                id={`q${i}`}
                rows={3}
                value={answers[i] ?? ""}
                onChange={(e) => {
                  const next = c.questions.map((_, k) => (k === i ? e.target.value : (answers[k] ?? "")));
                  onChange({ ...exam, answers: { ...exam.answers, [c.slug]: next } });
                }}
              />
            </li>
          ))}
        </ol>
      </div>
      <button type="button" className="link" onClick={onLeave}>
        Stop this exam
      </button>
    </>
  );
}

function Marking({ stations, exam, onChange, onDone }: { stations: CaseWithId[]; exam: Exam; onChange: (e: Exam) => void; onDone: () => void }) {
  const marksFor = (c: CaseWithId) => exam.marks[c.slug] ?? c.questions.map(() => null);
  const left = stations.reduce((n, c) => n + marksFor(c).filter((m) => m === null).length, 0);
  return (
    <>
      <h1>Mark your answers</h1>
      <p>Compare what you wrote with the model answer, and be as strict as an examiner would be.</p>
      {stations.map((c, k) => (
        <section key={c.slug}>
          <h2>
            Station {k + 1}: {c.title}
          </h2>
          <details>
            <summary>Look at the case again</summary>
            <div>
              <Evidence c={c} />
            </div>
          </details>
          <ol className="qa">
            {c.questions.map((q, i) => (
              <li key={i}>
                <h3>
                  <Chem>{q.prompt}</Chem>
                </h3>
                <p className="mine">{exam.answers[c.slug]?.[i]?.trim() || "You left this blank."}</p>
                <div className="answer">
                  <Chem>{q.answer}</Chem>
                </div>
                <MarkButtons
                  label={`Mark for station ${k + 1}, question ${i + 1}`}
                  value={marksFor(c)[i]}
                  onMark={(m) => onChange({ ...exam, marks: { ...exam.marks, [c.slug]: marksFor(c).map((x, j) => (j === i ? m : x)) } })}
                />
              </li>
            ))}
          </ol>
        </section>
      ))}
      <button type="button" disabled={left > 0} onClick={onDone}>
        {left ? `${left} still to mark` : "See the result"}
      </button>
    </>
  );
}

function Runner({ library }: { library: Library }) {
  const [exam, setExam] = useState<Exam | null>(null);
  const [loaded, setLoaded] = useState(false);
  const now = useNow(500);

  const save = useCallback((e: Exam | null) => {
    setExam(e);
    try {
      if (e) localStorage.setItem(KEY, JSON.stringify(e));
      else localStorage.removeItem(KEY);
    } catch {}
  }, []);

  useEffect(() => {
    try {
      setExam(parseExam(JSON.parse(localStorage.getItem(KEY) ?? "null")));
    } catch {}
    setLoaded(true);
  }, []);

  // The bell. The clock runs on real time, so closing the page doesn't stop it.
  useEffect(() => {
    if (!exam || exam.phase !== "run" || !now) return;
    const moved = tick(exam, now);
    if (moved !== exam) {
      save(moved);
      window.scrollTo({ top: 0 });
      navigator.vibrate?.(300);
    }
  }, [exam, now, save]);

  const running = exam?.phase === "run";
  useEffect(() => {
    if (!running) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [running]);

  if (!loaded || !now) return null;
  if (!exam) return <Setup library={library} onStart={(e) => { save(e); window.scrollTo({ top: 0 }); }} />;

  const stations = exam.stations.map((s) => findCase(library.cases, s)).filter((c): c is CaseWithId => c !== null);
  if (exam.phase === "run") {
    const c = findCase(library.cases, exam.stations[exam.at]);
    // Unpublished in the middle of an exam: skip the station.
    if (!c) return <button type="button" onClick={() => save(nextStation(exam, Date.now()))}>This station is no longer available. Move on</button>;
    return (
      <Station
        key={c.slug}
        c={c}
        exam={exam}
        now={now}
        onChange={(e) => {
          save(e);
          if (e.at !== exam.at || e.phase !== exam.phase) window.scrollTo({ top: 0 });
        }}
        onLeave={() => {
          if (window.confirm("Stop this exam? Your answers will be lost.")) save(null);
        }}
      />
    );
  }
  if (exam.phase === "mark") {
    return (
      <Marking
        stations={stations}
        exam={exam}
        onChange={save}
        onDone={() => {
          const at = Date.now();
          updateProgress((p) => stations.reduce((x, c) => finishCase(x, c.slug, exam.marks[c.slug] as Mark[], at), p));
          save({ ...exam, phase: "done" });
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }
  const all = stations.flatMap((c) => (exam.marks[c.slug] ?? []) as Mark[]);
  return (
    <>
      <h1>{Math.round(100 * scoreOf(all))}% by your own marking</h1>
      <p>Partly right counts as half. Anything you missed comes back tomorrow under &ldquo;Due again&rdquo;.</p>
      <div className="table-wrap">
        <table className="plain">
          <thead>
            <tr>
              <th scope="col">Station</th>
              <th scope="col">Marks</th>
            </tr>
          </thead>
          <tbody>
            {stations.map((c) => (
              <tr key={c.slug}>
                <td>
                  <strong>{c.title}</strong>
                  <br />
                  <span className="muted">
                    <Chem>{c.teaching_point}</Chem>
                  </span>
                </td>
                <td>
                  <Dots marks={(exam.marks[c.slug] ?? []) as Mark[]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button type="button" onClick={() => save(null)}>
        Set up another exam
      </button>
    </>
  );
}

export default function ExamPage() {
  const library = useLibrary();
  return (
    <div className="page wide">
      <StatusBanner />
      {library.status === "ready" ? <Runner library={library} /> : <LibraryGate />}
    </div>
  );
}
