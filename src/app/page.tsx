"use client";

import Link from "next/link";
import { imageSrc } from "@/components/CaseImages";
import { Chem } from "@/components/Chem";
import { GasTable } from "@/components/GasTable";
import { LibraryGate, StatusBanner } from "@/components/Status";
import { caseHref } from "@/lib/data";
import { useLibrary } from "@/lib/library";
import { countDue, pickNext, stateOf } from "@/lib/progress";
import { useProgress } from "@/lib/store";
import { useNow } from "@/lib/useNow";

const WHY = { started: "Pick up where you left off", due: "Time to see this one again", new: "Your next case", done: "" };

export default function Home() {
  const library = useLibrary();
  const progress = useProgress();
  const now = useNow();
  if (library.status !== "ready" || !now) {
    return (
      <div className="page">
        <h1>Practice cases for paediatric residents</h1>
        <LibraryGate />
      </div>
    );
  }
  const { cases, modules } = library;
  const next = pickNext(cases, progress, now);
  const due = countDue(cases, progress, now);
  const isDone = (slug: string) => (progress.cases[slug]?.runs ?? 0) > 0;
  const image = next?.images.find((i) => i.src);
  const firstSentence = next?.vignette.split(/(?<=[a-z)]\.)\s/)[0] ?? "";

  return (
    <>
      {next ? (
        <section className={`hero ${next.module}`}>
          <div className="hero-in">
            <div className="hero-text">
              <p>
                {WHY[stateOf(progress.cases[next.slug], now)]} · {modules.find((m) => m.slug === next.module)?.title}
              </p>
              <h1>{next.title}</h1>
              <p>
                <Chem>{firstSentence}</Chem>
              </p>
              <div className="row" style={{ marginTop: 18 }}>
                <Link className="button" href={caseHref(next.slug, "&mix=1")}>
                  {stateOf(progress.cases[next.slug], now) === "started" ? "Carry on" : "Start"}
                </Link>
                <Link className="button quiet" href="/cases">
                  Choose another
                </Link>
              </div>
            </div>
            <div className="hero-art">
              {image ? <img src={imageSrc(image.src!)} alt={image.alt} /> : next.samples.length ? <GasTable samples={next.samples} /> : null}
            </div>
          </div>
        </section>
      ) : cases.length ? (
        <section className="hero done">
          <div className="hero-in" style={{ minHeight: 0, paddingBlock: 40 }}>
            <div className="hero-text" style={{ padding: 0 }}>
              <h1>You&apos;re up to date</h1>
              <p>
                Every case is done and none is due yet. Missed ones come back first. Meanwhile, the gas drill never runs out.
              </p>
              <Link className="button" href="/drill">
                Open the gas drill
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <div className="page wide">
        <StatusBanner />
        <ul className="ways">
          <li>
            <Link href="/cases?show=due">
              <strong>{due ? `${due} due again` : "Nothing due"}</strong>
              <span>Cases you missed come back the next day; ones you know come back later.</span>
            </Link>
          </li>
          <li>
            <Link href="/drill">
              <strong>Gas drill</strong>
              <span>Endless new gases, marked as you go, with the working shown.</span>
            </Link>
          </li>
          <li>
            <Link href="/ecg-drill">
              <strong>ECG measuring</strong>
              <span>Measure the rate, PR, QRS and QT on real tracings and check yourself.</span>
            </Link>
          </li>
          <li>
            <Link href="/exam">
              <strong>Timed exam</strong>
              <span>An OSCE-style circuit with a bell. Mark yourself at the end.</span>
            </Link>
          </li>
        </ul>

        <h2>Cases by type</h2>
        <div className="tiles">
          {modules.map((m) => {
            const all = cases.filter((c) => c.module === m.slug);
            const done = all.filter((c) => isDone(c.slug)).length;
            return m.status === "live" ? (
              <Link key={m.slug} href={`/cases?m=${m.slug}`} className={`tile ${m.slug}`}>
                <strong>{m.title}</strong>
                <span>{m.description}</span>
                <em>
                  {done} of {all.length} done
                </em>
                <span className="bar" style={{ marginBottom: 0 }}>
                  <i style={{ width: `${all.length ? (100 * done) / all.length : 0}%` }} />
                </span>
              </Link>
            ) : (
              <div key={m.slug} className={`tile soon ${m.slug}`}>
                <strong>{m.title}</strong>
                <span>{m.description}</span>
                <em>Coming soon</em>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
