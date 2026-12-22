"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useId, useRef, useState } from "react";
import { NEWER_GUIDELINES } from "../../../content/newer-guidelines";
import { Dots } from "@/components/CaseList";
import { Chem } from "@/components/Chem";
import { Evidence, MarkButtons } from "@/components/Evidence";
import { GasTable } from "@/components/GasTable";
import { ImageViewer } from "@/components/ImageViewer";
import { ReportButton } from "@/components/ReportButton";
import { LibraryGate, StatusBanner } from "@/components/Status";
import { caseCode, caseHref, findCase, type CaseWithId } from "@/lib/data";
import { useLibrary } from "@/lib/library";
import { caseOf, finishCase, patchCase, pickNext, stateOf, type Mark } from "@/lib/progress";
import { updateProgress, useProgress } from "@/lib/store";
import { dueWords, useNow } from "@/lib/useNow";

const GUIDE = {
  abg: ["/gas-guide", "The 7-step method"],
  vbg: ["/gas-guide", "The 7-step method"],
  xray: ["/xray-guide", "How to read the film"],
  ecg: ["/ecg-guide", "How to read the ECG, and normal limits by age"],
} as const;

const CHECKED = { "full text": "full text read", abstract: "abstract read", "not checked": "not yet checked" };
const typing = (t: EventTarget | null) =>
  t instanceof HTMLElement && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.closest("dialog") !== null);

/** On small screens the evidence scrolls away, so this brings it back over the question. */
function Peek({ c, target }: { c: CaseWithId; target: React.RefObject<HTMLElement | null> }) {
  const [away, setAway] = useState(false);
  const [open, setOpen] = useState(false);
  const sheet = useRef<HTMLDialogElement>(null);
  const image = c.images.find((i) => i.src);
  useEffect(() => {
    const el = target.current?.querySelector(".film, .slip");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setAway(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, [target]);
  useEffect(() => {
    if (open && !image) sheet.current?.showModal();
  }, [open, image]);
  if (!image && !c.samples.length) return null;
  return (
    <>
      {away ? (
        <button type="button" className="peek" onClick={() => setOpen(true)}>
          {c.module === "ecg" ? "See the ECG" : image ? "See the film" : "See the gas"}
        </button>
      ) : null}
      {open && image ? <ImageViewer image={image} kind={c.module === "ecg" ? "ecg" : "xray"} onClose={() => setOpen(false)} /> : null}
      {open && !image ? (
        <dialog ref={sheet} className="sheet" onClose={() => setOpen(false)} aria-label="Blood gas">
          <GasTable samples={c.samples} />
          <button type="button" className="quiet" onClick={() => sheet.current?.close()}>
            Close
          </button>
        </dialog>
      ) : null}
    </>
  );
}

function CaseView({ c }: { c: CaseWithId }) {
  const newer = NEWER_GUIDELINES[caseCode(c.slug)];
  const router = useRouter();
  const mix = useSearchParams().get("mix") === "1";
  const library = useLibrary();
  const progress = useProgress();
  const now = useNow();
  const id = useId();
  const evidence = useRef<HTMLDivElement>(null);
  const mine = caseOf(progress, c.slug);
  const total = c.questions.length;
  // A case whose questions were edited since starts again from the first one.
  const marks: (Mark | null)[] = mine.open.length === total ? mine.open : Array(total).fill(null);
  const firstOpen = marks.findIndex((m) => m === null);

  // "read" shows every answer: after finishing, or when someone only wants to revise.
  const [mode, setMode] = useState<"work" | "read" | null>(null);
  const [shown, setShown] = useState(false);
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [justDone, setJustDone] = useState(false);
  const active = useRef<HTMLLIElement>(null);

  const ready = library.status === "ready";
  useEffect(() => {
    if (mode === null && now) setMode(stateOf(progress.cases[c.slug], now) === "done" ? "read" : "work");
  }, [mode, now, progress, c.slug]);

  useEffect(() => {
    document.title = `${c.title} · Paeds PG`;
  }, [c.title]);

  const mark = useCallback(
    (m: Mark) => {
      const next = marks.map((x, i) => (i === firstOpen ? m : x));
      setShown(false);
      if (next.every((x) => x !== null)) {
        updateProgress((p) => finishCase(p, c.slug, next as Mark[], Date.now()));
        setJustDone(true);
        setMode("read");
      } else {
        updateProgress((p) => patchCase(p, c.slug, { open: next }));
        requestAnimationFrame(() => active.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
      }
    },
    [marks, firstOpen, c.slug],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (mode !== "work" || typing(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;
      if (!shown && e.key === "Enter" && !(e.target instanceof HTMLElement && e.target.closest("a, button, summary"))) {
        e.preventDefault();
        setShown(true);
      } else if (shown && ["1", "2", "3"].includes(e.key)) {
        e.preventDefault();
        mark((Number(e.key) - 1) as Mark);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, shown, mark]);

  function restart() {
    updateProgress((p) => patchCase(p, c.slug, { open: [] }));
    setDrafts({});
    setShown(false);
    setJustDone(false);
    setMode("work");
    window.scrollTo({ top: 0 });
  }

  if (!ready) return null;
  const m = library.modules.find((x) => x.slug === c.module);
  const siblings = library.cases.filter((x) => x.module === c.module);
  const at = siblings.findIndex((x) => x.slug === c.slug);
  const inModule = siblings[at + 1] ?? null;
  const next = mix ? pickNext(library.cases, progress, now, c.slug) : inModule;
  const read = mode === "read";
  const visible = read ? total : Math.min(firstOpen + 1, total);

  return (
    <article>
      <p className="crumb">
        <Link href={`/cases?m=${c.module}`}>{m?.title} cases</Link> · {at + 1} of {siblings.length}
      </p>
      <div className="case-grid">
        <div className="evidence" ref={evidence}>
          <div className="case-head">
            <h1>{c.title}</h1>
            <button
              type="button"
              className="quiet"
              aria-pressed={mine.star}
              aria-label={mine.star ? "Remove star" : "Star this case"}
              onClick={() => updateProgress((p) => patchCase(p, c.slug, { star: !mine.star }))}
            >
              {mine.star ? "★" : "☆"}
            </button>
          </div>
          <p className="age">
            {c.age_label}
            {c.status === "draft" ? " · Draft, not reviewed" : ""}
          </p>
          <Evidence c={c} />
          <p className="small">
            <Link className="roomy" href={GUIDE[c.module][0]}>{GUIDE[c.module][1]}</Link>
          </p>
        </div>

        <div>
          {read && !justDone && mine.last.length ? (
            <p>
              Last time: <Dots marks={mine.last} />. This case comes back {dueWords(mine.due, now)}.{" "}
              <button type="button" className="link" onClick={restart}>
                Try it again now
              </button>
            </p>
          ) : null}
          <h2 className="sr-only">Questions</h2>
          <ol className="qa">
            {mode === null
              ? null
              : c.questions.slice(0, visible).map((q, i) => {
                  const current = !read && i === firstOpen;
                  const open = !current || shown;
                  return (
                    <li key={i} ref={current ? active : undefined}>
                      <h3>
                        <span className="count">
                          Question {i + 1} of {total}
                        </span>
                        <Chem>{q.prompt}</Chem>
                      </h3>
                      {current && !shown ? (
                        <>
                          <label htmlFor={`${id}${i}`} className="sr-only">
                            Your answer
                          </label>
                          <textarea
                            id={`${id}${i}`}
                            rows={3}
                            placeholder="Say it aloud or type it here, then check."
                            value={drafts[i] ?? ""}
                            onChange={(e) => setDrafts({ ...drafts, [i]: e.target.value })}
                          />
                          <div className="row" style={{ marginTop: 10 }}>
                            <button type="button" onClick={() => setShown(true)}>
                              Check the answer
                            </button>
                          </div>
                        </>
                      ) : null}
                      {open ? (
                        <>
                          {drafts[i]?.trim() ? <p className="mine">{drafts[i].trim()}</p> : null}
                          <div className="answer" role={current ? "status" : undefined}>
                            <p>
                              <Chem>{q.answer}</Chem>
                            </p>
                          </div>
                        </>
                      ) : null}
                      {current && shown ? <MarkButtons keys value={null} onMark={mark} label="How did you do?" /> : null}
                    </li>
                  );
                })}
          </ol>
          {mode === "work" && visible < total ? (
            <p className="todo small">
              {total - visible} more {total - visible === 1 ? "question" : "questions"}. Each one appears after you mark the
              last, because later questions can give away earlier answers.{" "}
              <button type="button" className="link" onClick={() => setMode("read")}>
                Just show me everything
              </button>
            </p>
          ) : null}

          {read ? (
            <section className="finish" aria-labelledby={`${id}f`}>
              <h2 id={`${id}f`}>{justDone ? "Case done" : "The point of this case"}</h2>
              <p className="takeaway">
                <Chem>{c.teaching_point}</Chem>
              </p>
              {justDone ? (
                <p role="status">
                  <Dots marks={mine.last} /> {mine.last.filter((x) => x === 2).length} of {total} right. This case comes back{" "}
                  {dueWords(mine.due, now)}.
                </p>
              ) : null}
              <div className="row">
                {next ? (
                  <button type="button" onClick={() => router.push(caseHref(next.slug, mix ? "&mix=1" : ""))}>
                    Next case
                  </button>
                ) : (
                  <Link className="button" href="/">
                    {mix ? "All done for now" : "Back to home"}
                  </Link>
                )}
                {!mine.last.length && !justDone ? (
                  <button type="button" className="quiet" onClick={restart}>
                    Answer the questions first
                  </button>
                ) : null}
              </div>
              <div style={{ margin: "22px 0" }}>
                <label htmlFor={`${id}n`}>Your notes on this case</label>
                <textarea
                  id={`${id}n`}
                  rows={2}
                  maxLength={4000}
                  value={mine.note}
                  onChange={(e) => {
                    const note = e.target.value;
                    updateProgress((p) => patchCase(p, c.slug, { note }));
                  }}
                  placeholder="Saved only on this device"
                />
              </div>
              <details>
                <summary>Sources, licence and review</summary>
                <p className="small">
                  {c.reviewed_by === "clinician"
                    ? "Written with AI (Claude) and checked by a clinician against these sources."
                    : c.reviewed_by === "ai"
                      ? "Written and checked by AI (Claude) against these sources. No clinician has checked it yet."
                      : "Written by AI (Claude). Not reviewed yet."}
                </p>
                <ul className="small">
                  {c.citations.map((ref) => (
                    <li key={ref.text}>
                      {ref.text} <span className="muted">({CHECKED[ref.checked]})</span>
                    </li>
                  ))}
                </ul>
                {newer ? (
                  <p className="banner">
                    A newer edition has been published: <a href={newer.url}>{newer.text}</a>. This case has not been checked against it
                    yet.
                  </p>
                ) : null}
                <p className="small">
                  {c.licence}. {c.credit_line}
                </p>
                {c.status === "draft" && c.review_notes ? <p className="banner">For the reviewer: {c.review_notes}</p> : null}
              </details>
            </section>
          ) : null}
          <details>
            <summary>Something wrong or unclear?</summary>
            <ReportButton caseId={c.id} questions={read ? total : visible} />
          </details>
          {c.reviewed_by !== "clinician" ? (
            <p className="small muted" style={{ marginTop: 14 }}>
              Written and checked by AI against published sources, not yet by a clinician. Use it to practise, not to treat.
            </p>
          ) : null}
        </div>
      </div>
      <Peek c={c} target={evidence} />
    </article>
  );
}

function CaseFinder() {
  const params = useSearchParams();
  const library = useLibrary();
  if (library.status !== "ready") return <LibraryGate />;
  const c = findCase(library.cases, params.get("c") ?? params.get("slug") ?? "");
  if (!c) {
    return (
      <>
        <h1>Not found</h1>
        <p>This case isn&apos;t available. It may not be published yet.</p>
        <Link href="/cases">See all cases</Link>
      </>
    );
  }
  return <CaseView key={c.slug} c={c} />;
}

export default function CasePage() {
  return (
    <div className="page wide">
      <StatusBanner />
      <Suspense>
        <CaseFinder />
      </Suspense>
    </div>
  );
}
