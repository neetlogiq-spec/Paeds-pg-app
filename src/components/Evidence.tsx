import type { CaseWithId } from "@/lib/data";
import { CaseImages } from "./CaseImages";
import { Chem } from "./Chem";
import { GasTable } from "./GasTable";

/** What the resident is given: the story, the gas or film, and extra results. */
export function Evidence({ c }: { c: CaseWithId }) {
  return (
    <>
      <p className="vignette">
        <Chem>{c.vignette}</Chem>
      </p>
      <CaseImages images={c.images} kind={c.module === "ecg" ? "ecg" : "xray"} />
      {c.samples.length ? <GasTable samples={c.samples} /> : null}
      {c.extra_findings ? (
        <p>
          <Chem>{c.extra_findings}</Chem>
        </p>
      ) : null}
    </>
  );
}

const WORDS = ["Missed it", "Partly", "Got it"] as const;

export function MarkButtons({ value, onMark, label, keys }: { value: 0 | 1 | 2 | null; onMark: (m: 0 | 1 | 2) => void; label: string; keys?: boolean }) {
  return (
    <div className="marks" role="group" aria-label={label}>
      {([0, 1, 2] as const).map((m) => (
        <button key={m} type="button" className={`m${m}`} aria-pressed={value === m} onClick={() => onMark(m)}>
          {WORDS[m]} {keys ? <kbd>{m + 1}</kbd> : null}
        </button>
      ))}
    </div>
  );
}
