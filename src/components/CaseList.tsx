import Link from "next/link";
import { caseHref, type CaseWithId } from "@/lib/data";
import { stateOf, type Mark, type Progress } from "@/lib/progress";
import type { ModuleRecord } from "@/lib/types";

const MARK_WORD = ["missed", "partly", "got it"];

export function Dots({ marks }: { marks: readonly Mark[] }) {
  return (
    <span className="dots" role="img" aria-label={`Last time: ${marks.map((m) => MARK_WORD[m]).join(", ")}`}>
      {marks.map((m, i) => (
        <i key={i} className={`m${m}`} />
      ))}
    </span>
  );
}

const STATE_WORD = { new: "New", started: "Started", due: "Due again", done: "Done" };

export function CaseList({
  cases,
  modules,
  progress,
  now,
}: {
  cases: CaseWithId[];
  modules: ModuleRecord[];
  progress: Progress;
  now: number;
}) {
  return (
    <ul className="cases">
      {cases.map((c) => {
        const p = progress.cases[c.slug];
        const state = stateOf(p, now);
        return (
          <li key={c.slug}>
            <Link href={caseHref(c.slug)}>
              <span className={`tag ${c.module}`}>{modules.find((m) => m.slug === c.module)?.title}</span>
              <span>
                <strong>
                  {p?.star ? "★ " : ""}
                  {c.title}
                </strong>
                <span className="small">
                  {c.age_label}
                  {c.status === "draft" ? " · Draft, not reviewed" : ""}
                </span>
              </span>
              <span className={`state ${state}`}>
                {p?.last.length ? <Dots marks={p.last} /> : null} {STATE_WORD[state]}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
