"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Chem } from "@/components/Chem";
import { GasTable } from "@/components/GasTable";
import { isCorrect, LEVELS, makeDrill, parseNumber, SKILL_LABEL, type Drill, type Level, type Skill } from "@/lib/drill";
import { recordDrill } from "@/lib/progress";
import { updateProgress, useProgress } from "@/lib/store";

export default function DrillPage() {
  const progress = useProgress();
  const [level, setLevel] = useState<Level>(1);
  const [drill, setDrill] = useState<Drill | null>(null);
  const [given, setGiven] = useState<string[]>([]);
  const [typed, setTyped] = useState("");
  const [round, setRound] = useState({ gases: 0, clean: 0 });
  const step = useRef<HTMLLIElement>(null);
  const after = useRef<HTMLDivElement>(null);

  const deal = useCallback((l: Level) => {
    setDrill(makeDrill(l));
    setGiven([]);
    setTyped("");
  }, []);

  // Made in the browser, so the built page and the live one never disagree.
  useEffect(() => {
    let l: Level = 1;
    try {
      const saved = Number(localStorage.getItem("paedspg:level"));
      if (saved === 2 || saved === 3) l = saved;
    } catch {}
    setLevel(l);
    deal(l);
  }, [deal]);

  const at = given.length;
  const total = drill?.questions.length ?? 0;
  const over = drill !== null && at === total;

  const answer = useCallback(
    (value: string) => {
      if (!drill || at >= drill.questions.length) return;
      const q = drill.questions[at];
      updateProgress((p) => recordDrill(p, q.skill, isCorrect(q, value)));
      const all = [...given, value];
      setGiven(all);
      setTyped("");
      if (all.length === drill.questions.length) {
        const clean = drill.questions.every((x, i) => isCorrect(x, all[i]));
        setRound((r) => ({ gases: r.gases + 1, clean: r.clean + (clean ? 1 : 0) }));
      }
    },
    [drill, at, given],
  );

  useEffect(() => {
    if (!at) return;
    const el = over ? after.current : step.current;
    el?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    el?.querySelector<HTMLElement>("input, .next")?.focus({ preventScroll: true });
  }, [at, over]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!drill || at >= total || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target instanceof HTMLElement && e.target.matches("input[type=text], textarea")) return;
      const o = drill.questions[at].options?.[Number(e.key) - 1];
      if (o) {
        e.preventDefault();
        answer(o.value);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drill, at, total, answer]);

  const sample = drill && {
    label: "Arterial, child",
    sample_type: "ABG" as const,
    values: {
      ph: drill.gas.ph, pco2: drill.gas.pco2, hco3: drill.gas.hco3, na: drill.gas.na, cl: drill.gas.cl, albumin_gdl: drill.gas.albumin,
    },
  };
  const skills = (Object.keys(SKILL_LABEL) as Skill[]).filter((s) => (progress.drills[s]?.n ?? 0) > 0);

  return (
    <div className="page wide">
      <h1>Gas drill</h1>
      <p className="muted" style={{ maxWidth: "62ch" }}>
        A new gas every time, with numbers only and no story. Older-child normals: pH 7.35 to 7.45,{" "}
        <Chem>pCO2 35 to 45, HCO3 22 to 26</Chem>, gap 8 to 12. The numbers are made up, but each gas is consistent and none sits
        on a cut-off.
      </p>
      <fieldset>
        <legend className="sr-only">Level</legend>
        <div className="seg">
          {LEVELS.map((l) => (
            <label key={l.level}>
              <input
                type="radio"
                name="level"
                checked={level === l.level}
                onChange={() => {
                  setLevel(l.level);
                  try {
                    localStorage.setItem("paedspg:level", String(l.level));
                  } catch {}
                  deal(l.level);
                }}
              />
              <span>{l.title}</span>
            </label>
          ))}
        </div>
        <p className="small muted" style={{ margin: "8px 0 0" }}>
          {LEVELS[level - 1].blurb}
        </p>
      </fieldset>

      {drill && sample ? (
        <div className="drill">
          <GasTable samples={[sample]} />
          <div>
            <ol className="qa">
              {drill.questions.slice(0, at + 1).map((q, i) => {
                const mine = given[i];
                const answered = mine !== undefined;
                const ok = answered && isCorrect(q, mine);
                return (
                  <li key={i} ref={i === at ? step : undefined}>
                    <h3>
                      <Chem>{q.prompt}</Chem>
                    </h3>
                    {q.options ? (
                      <div className="opts">
                        {q.options
                          .filter((o) => !answered || o.value === q.answer || o.value === mine)
                          .map((o) => (
                            <button
                              key={o.value}
                              type="button"
                              disabled={answered}
                              className={answered ? (o.value === q.answer ? "right" : "wrong") : undefined}
                              onClick={() => answer(o.value)}
                            >
                              {answered ? (o.value === q.answer ? "✓ " : "✗ ") : null}
                              {o.label}
                            </button>
                          ))}
                      </div>
                    ) : answered ? null : (
                      <form
                        className="numline"
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (parseNumber(typed) !== null) answer(typed);
                        }}
                      >
                        <input
                          type="text"
                          inputMode="decimal"
                          autoComplete="off"
                          aria-label={q.prompt}
                          value={typed}
                          onChange={(e) => setTyped(e.target.value)}
                        />
                        <button type="submit" disabled={parseNumber(typed) === null}>
                          Check
                        </button>
                      </form>
                    )}
                    {answered ? (
                      <p style={{ margin: "10px 0 0" }} role="status">
                        <span className={`verdict ${ok ? "ok" : "no"}`}>
                          {ok ? "Right." : q.options ? "Not quite." : `Not quite: you put ${mine.trim()}.`}
                        </span>{" "}
                        <Chem>{q.explain}</Chem>
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ol>
            {over ? (
              <div className="finish" ref={after}>
                <p className="reading">
                  <Chem>{drill.reading.disorders.filter((d) => !d.includes("add Na") || level < 3).map((d) => d.replace(/ \(add.*\)/, "")).join(" + ")}</Chem>
                </p>
                <button type="button" className="next" onClick={() => deal(level)}>
                  Next gas
                </button>
                <p className="small muted" style={{ marginTop: 12 }}>
                  This session: {round.clean} of {round.gases} {round.gases === 1 ? "gas" : "gases"} with no mistakes.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {skills.length ? (
        <>
          <h2>Your accuracy so far</h2>
          {skills.map((s) => {
            const { n, ok } = progress.drills[s];
            return (
              <div className="meter" key={s}>
                <span>
                  <Chem>{SKILL_LABEL[s]}</Chem>
                </span>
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
      <p style={{ marginTop: 24 }}>
        Stuck? <Link href="/gas-guide">Read the 7-step method</Link>. Want to practise on ECGs? <Link href="/ecg-drill">Open the measuring drill</Link>.
      </p>
    </div>
  );
}
