"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useId, useState } from "react";
import { useLibrary } from "@/lib/library";
import { stateOf } from "@/lib/progress";
import { useProgress } from "@/lib/store";
import type { CaseRecord } from "@/lib/types";
import { useNow } from "@/lib/useNow";
import { CaseList } from "./CaseList";
import { LibraryGate, StatusBanner } from "./Status";

type Show = "all" | "new" | "due" | "missed" | "star";
type Age = "all" | CaseRecord["age_group"];

const GUIDE: Record<string, [string, string]> = {
  abg: ["/gas-guide", "How to read a blood gas"],
  vbg: ["/gas-guide", "How to read a blood gas"],
  xray: ["/xray-guide", "How to read a paediatric X-ray"],
  ecg: ["/ecg-guide", "How to read a paediatric ECG"],
};

export function CaseBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const library = useLibrary();
  const progress = useProgress();
  const now = useNow();
  const id = useId();
  const [text, setText] = useState("");
  const [age, setAge] = useState<Age>("all");
  const chosen = params.get("slug") ?? params.get("m") ?? "all";
  const [show, setShow] = useState<Show>(params.get("show") === "due" ? "due" : "all");

  if (library.status !== "ready") return <LibraryGate />;
  const { modules, cases } = library;
  const open = modules.filter((m) => m.status === "live");
  const mod = open.find((m) => m.slug === chosen);
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const found = cases.filter((c) => {
    if (mod && c.module !== mod.slug) return false;
    if (age !== "all" && c.age_group !== age) return false;
    const p = progress.cases[c.slug];
    if (show === "new" && stateOf(p, now) !== "new") return false;
    if (show === "due" && stateOf(p, now) !== "due") return false;
    if (show === "missed" && !p?.last.includes(0)) return false;
    if (show === "star" && !p?.star) return false;
    const hay = `${c.title} ${c.vignette} ${c.age_label} ${c.teaching_point}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });

  return (
    <>
      <StatusBanner />
      <h1>{mod ? `${mod.title} cases` : "All cases"}</h1>
      {mod ? (
        <p className="muted">
          {mod.description} {GUIDE[mod.slug] ? <Link href={GUIDE[mod.slug][0]}>{GUIDE[mod.slug][1]}</Link> : null}
        </p>
      ) : null}
      <fieldset>
        <legend className="sr-only">Module</legend>
        <div className="seg">
          {[{ slug: "all", title: "All" }, ...open].map((m) => (
            <label key={m.slug}>
              <input
                type="radio"
                name="module"
                checked={(mod?.slug ?? "all") === m.slug}
                onChange={() => router.replace(m.slug === "all" ? "/cases" : `/cases?m=${m.slug}`, { scroll: false })}
              />
              <span>{m.title}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="filters">
        <div>
          <label htmlFor={`${id}q`}>Search</label>
          <input id={`${id}q`} type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="cyanosis, vomiting, preterm…" />
        </div>
        <div className="pair">
          <div>
            <label htmlFor={`${id}a`}>Age</label>
            <select id={`${id}a`} value={age} onChange={(e) => setAge(e.target.value as Age)}>
              <option value="all">Any age</option>
              <option value="newborn">Newborn</option>
              <option value="infant">Infant and toddler</option>
              <option value="child">Child</option>
              <option value="adolescent">Adolescent</option>
            </select>
          </div>
          <div>
            <label htmlFor={`${id}s`}>Show</label>
            <select id={`${id}s`} value={show} onChange={(e) => setShow(e.target.value as Show)}>
              <option value="all">Everything</option>
              <option value="new">Not done yet</option>
              <option value="due">Due again</option>
              <option value="missed">Missed something</option>
              <option value="star">Starred</option>
            </select>
          </div>
        </div>
      </div>
      <p className="small muted" role="status">
        {found.length} {found.length === 1 ? "case" : "cases"}
      </p>
      {found.length ? (
        <CaseList cases={found} modules={modules} progress={progress} now={now} />
      ) : (
        <p>
          {show === "due" ? "Nothing is due. " : "Nothing matches. "}
          <button
            type="button"
            className="link"
            onClick={() => {
              setText("");
              setAge("all");
              setShow("all");
            }}
          >
            Clear the filters
          </button>
        </p>
      )}
    </>
  );
}
