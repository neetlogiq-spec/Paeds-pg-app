"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Chem } from "@/components/Chem";
import { Evidence } from "@/components/Evidence";
import { LibraryGate, StatusBanner } from "@/components/Status";
import { caseCode, type CaseWithId, type Library } from "@/lib/data";
import { useLibrary } from "@/lib/library";
import { current, fingerprint, parseReview, reviewSql, type Decision, type Review } from "@/lib/review";
import { NEWER_GUIDELINES } from "../../../content/newer-guidelines";

const KEY = "paedspg:review";
/** Doses and energies are where a mistake would do most harm, so they are pulled out. */
const DOSE = /[^.;]*\b\d[\d,.]*(?:\s?(?:to|–|-)\s?\d[\d,.]*)?\s?(?:mg|µg|mcg|mL|mmol|mEq|IU|J|ppm)(?:\/(?:kg|m²|L|day|h|hour))+[^.;]*[.;]?/g;
const dosesIn = (c: CaseWithId) => c.questions.flatMap((q) => q.answer.match(DOSE) ?? []).map((s) => s.trim());

function Sheet({ library }: { library: Library }) {
  const [review, setReview] = useState<Review>({});
  const [slug, setSlug] = useState("");
  const [said, setSaid] = useState("");
  useEffect(() => {
    try {
      setReview(parseReview(JSON.parse(localStorage.getItem(KEY) ?? "null")));
    } catch {}
  }, []);

  const rank = (c: CaseWithId) => (NEWER_GUIDELINES[caseCode(c.slug)] ? 0 : dosesIn(c).length ? 1 : 2);
  const cases = library.cases
    .filter((c) => c.reviewed_by !== "clinician" || review[c.slug])
    .sort((a, b) => rank(a) - rank(b));
  const c = cases.find((x) => x.slug === slug) ?? cases.find((x) => !current(review, x)) ?? cases[0];
  if (!c) return <p>Every case has been checked by a clinician.</p>;

  const mine = current(review, c);
  const note = mine?.note ?? review[c.slug]?.note ?? "";
  const done = cases.filter((x) => current(review, x)).length;
  const newer = NEWER_GUIDELINES[caseCode(c.slug)];
  const doses = dosesIn(c);
  const at = cases.indexOf(c);

  function save(d: Omit<Decision, "seen">) {
    const next = { ...review, [c.slug]: { ...d, seen: fingerprint(c) } };
    setReview(next);
    setSlug(c.slug);
    setSaid("");
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  }
  function go(to: CaseWithId | undefined) {
    if (!to) return;
    setSlug(to.slug);
    window.scrollTo({ top: 0 });
  }
  const sql = reviewSql(cases, review);

  return (
    <>
      <p role="status">
        <strong>
          {done} of {cases.length}
        </strong>{" "}
        cases reviewed. Cases with a newer guideline come first, then those with doses.
      </p>
      <label htmlFor="which">Case</label>
      <select id="which" value={c.slug} onChange={(e) => go(cases.find((x) => x.slug === e.target.value))}>
        {cases.map((x) => {
          const d = current(review, x);
          return (
            <option key={x.slug} value={x.slug}>
              {d ? (d.verdict === "ok" ? "✓ " : "✎ ") : ""}
              {caseCode(x.slug)}: {x.title}
            </option>
          );
        })}
      </select>

      <h2>{c.title}</h2>
      <p className="age">
        {c.age_label} · {c.teaching_point}
      </p>
      {review[c.slug] && !mine ? <p className="banner">This case has changed since you reviewed it. Please look again.</p> : null}
      {newer ? (
        <p className="banner">
          Check this case against the newer edition: <a href={newer.url}>{newer.text}</a>
        </p>
      ) : null}
      {c.review_notes ? <p className="banner">Note for the reviewer: {c.review_notes}</p> : null}
      <Evidence c={c} />
      <ol className="qa">
        {c.questions.map((q) => (
          <li key={q.prompt}>
            <h3>
              <Chem>{q.prompt}</Chem>
            </h3>
            <div className="answer">
              <Chem>{q.answer}</Chem>
            </div>
          </li>
        ))}
      </ol>
      {doses.length ? (
        <>
          <h3>Doses and volumes to check</h3>
          <ul>
            {doses.map((d) => (
              <li key={d}>
                <Chem>{d}</Chem>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      <h3>Sources</h3>
      <ul className="small">
        {c.citations.map((s) => (
          <li key={s.text}>
            {s.text} <span className="muted">({s.checked === "not checked" ? "not read" : `${s.checked} read by AI`})</span>
          </li>
        ))}
      </ul>

      <div className="finish">
        <h2>Your decision</h2>
        <label htmlFor="note">What should change?</label>
        <textarea
          id="note"
          rows={3}
          key={c.slug}
          defaultValue={note}
          onBlur={(e) => {
            const text = e.target.value.trim();
            if (text !== note) save({ verdict: text ? "change" : (mine?.verdict ?? "change"), note: text });
          }}
          placeholder="Leave empty if nothing"
        />
        <div className="row" style={{ marginTop: 12 }}>
          <button type="button" aria-pressed={mine?.verdict === "ok"} className={mine?.verdict === "ok" ? undefined : "quiet"} onClick={() => save({ verdict: "ok", note: "" })} disabled={mine?.verdict === "change" && note !== ""}>
            Correct as written
          </button>
          <button type="button" aria-pressed={mine?.verdict === "change"} className={mine?.verdict === "change" ? undefined : "quiet"} onClick={() => save({ verdict: "change", note })}>
            Needs a change
          </button>
          <button type="button" className="link" disabled={at + 1 >= cases.length} onClick={() => go(cases[at + 1])}>
            Next case
          </button>
        </div>
        {mine ? <p role="status">Saved: {mine.verdict === "ok" ? "correct as written" : "needs a change"}.</p> : null}
      </div>

      <h2>Send your review</h2>
      <p>
        Your decisions stay in this browser until you send them. Copy the text below to whoever runs the app&apos;s database. Running it marks
        the approved cases as checked by a clinician.
      </p>
      <pre className="sql" tabIndex={0}>
        {sql}
      </pre>
      <button
        type="button"
        disabled={!done}
        onClick={() =>
          navigator.clipboard.writeText(sql).then(
            () => setSaid("Copied."),
            () => setSaid("Copying is blocked here. Select the text and copy it."),
          )
        }
      >
        Copy
      </button>{" "}
      <span role="status">{said}</span>
    </>
  );
}

export default function ReviewPage() {
  const library = useLibrary();
  return (
    <div className="page">
      <p className="crumb">
        <Link href="/about">About</Link>
      </p>
      <h1>Clinician review sheet</h1>
      <p>
        For paediatricians checking the cases. This page shows every answer, so residents should practise first. Check the values, each
        answer and the doses against your own knowledge and the sources.
      </p>
      <StatusBanner />
      {library.status === "ready" ? <Sheet library={library} /> : <LibraryGate />}
    </div>
  );
}
