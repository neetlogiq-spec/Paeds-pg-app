"use client";

import { useId, useState } from "react";
import {
  anionGap,
  chlorideEffectOnBE,
  compareToRange,
  correctedAnionGap,
  correctedSodium,
  deltaRatio,
  hendersonPH,
  metabolicAlkalosisExpectedPco2,
  MG_DL_PER_MMOL_GLUCOSE,
  oxygenationIndex,
  respiratoryAcidosisExpectedHco3,
  respiratoryAlkalosisExpectedHco3,
  urineAnionGap,
  wintersExpectedPco2,
  type Range,
} from "@/lib/acidbase";

/** Parses a typed number; empty or invalid input gives null. Accepts "−" as minus. */
function num(s: string): number | null {
  const cleaned = s.replace(/\u2212/g, "-").replace(",", ".").trim();
  if (cleaned === "") return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

function Field({
  label,
  unit,
  value,
  onChange,
}: {
  label: string;
  unit?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>
        {label} {unit ? <span className="muted small">({unit})</span> : null}
      </label>
      <input
        id={id}
        inputMode="decimal"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
      />
    </div>
  );
}

function Calc({ id, title, formulas, children }: { id: string; title: string; formulas: string[]; children: React.ReactNode }) {
  return (
    <section className="card calc" id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{title}</h2>
      {formulas.map((f) => (
        <p className="formula" key={f}>
          {f}
        </p>
      ))}
      {children}
    </section>
  );
}

const fmtRange = (r: Range) => `${r.expected} (${r.low} to ${r.high})`;

function AnionGapCalc() {
  const [na, setNa] = useState("");
  const [cl, setCl] = useState("");
  const [hco3, setHco3] = useState("");
  const [alb, setAlb] = useState("");
  const vNa = num(na), vCl = num(cl), vHco3 = num(hco3), vAlb = num(alb);

  let result: React.ReactNode = <span className="muted">Enter Na, Cl and HCO3.</span>;
  if (vNa !== null && vCl !== null && vHco3 !== null) {
    const gap = anionGap(vNa, vCl, vHco3);
    const corrected = vAlb !== null ? correctedAnionGap(gap, vAlb) : null;
    const used = corrected ?? gap;
    const label = (g: number) => (g > 12 ? "high" : g < 8 ? "low" : "normal");
    const delta = vHco3 < 24 ? deltaRatio(used, vHco3) : null;
    result = (
      <>
        <div>
          Anion gap <strong>{gap}</strong> ({label(gap)})
        </div>
        {corrected !== null ? (
          <div>
            Albumin-corrected gap <strong>{corrected}</strong> ({label(corrected)})
          </div>
        ) : null}
        {delta ? (
          <div>
            Delta ratio <strong>{delta.ratio}</strong>: {delta.meaning}
            {corrected !== null ? " (using the corrected gap)" : ""}
          </div>
        ) : (
          <div className="muted small">Delta ratio needs a HCO3 below 24.</div>
        )}
      </>
    );
  }

  return (
    <Calc
      id="anion-gap"
      title="Anion gap, albumin correction and delta ratio"
      formulas={[
        "Anion gap = Na − (Cl + HCO3); normal about 8 to 12",
        "Corrected gap = gap + 2.5 × (4.0 − albumin g/dL)",
        "Delta ratio = (gap − 12) / (24 − HCO3): below 0.4 normal-gap; 0.4 to 0.8 mixed; 0.8 to 2 pure high-gap; above 2 added metabolic alkalosis",
      ]}
    >
      <div className="fields">
        <Field label="Na" unit="mmol/L" value={na} onChange={setNa} />
        <Field label="Cl" unit="mmol/L" value={cl} onChange={setCl} />
        <Field label="HCO3" unit="mmol/L" value={hco3} onChange={setHco3} />
        <Field label="Albumin, optional" unit="g/dL" value={alb} onChange={setAlb} />
      </div>
      <div className="result" aria-live="polite">{result}</div>
    </Calc>
  );
}

type Disorder =
  | "metabolic-acidosis"
  | "metabolic-alkalosis"
  | "respiratory-acidosis-acute"
  | "respiratory-acidosis-chronic"
  | "respiratory-alkalosis-acute"
  | "respiratory-alkalosis-chronic";

const DISORDERS: { value: Disorder; label: string; formula: string }[] = [
  { value: "metabolic-acidosis", label: "Metabolic acidosis (Winter's)", formula: "Expected pCO2 = 1.5 × HCO3 + 8 ± 2" },
  { value: "metabolic-alkalosis", label: "Metabolic alkalosis", formula: "Expected pCO2 = 0.7 × HCO3 + 21 ± 2" },
  { value: "respiratory-acidosis-acute", label: "Respiratory acidosis, acute", formula: "HCO3 rises 1 per 10 mmHg pCO2 above 40" },
  { value: "respiratory-acidosis-chronic", label: "Respiratory acidosis, chronic", formula: "HCO3 rises 3.5 per 10 mmHg pCO2 above 40" },
  { value: "respiratory-alkalosis-acute", label: "Respiratory alkalosis, acute", formula: "HCO3 falls 2 per 10 mmHg pCO2 below 40" },
  { value: "respiratory-alkalosis-chronic", label: "Respiratory alkalosis, chronic", formula: "HCO3 falls 5 per 10 mmHg pCO2 below 40" },
];

function CompensationCalc() {
  const [disorder, setDisorder] = useState<Disorder>("metabolic-acidosis");
  const [hco3, setHco3] = useState("");
  const [pco2, setPco2] = useState("");
  const [baseline, setBaseline] = useState("24");
  const selectId = useId();
  const vHco3 = num(hco3), vPco2 = num(pco2), vBase = num(baseline) ?? 24;
  const metabolic = disorder.startsWith("metabolic");
  const chosen = DISORDERS.find((d) => d.value === disorder)!;

  let result: React.ReactNode = (
    <span className="muted">{metabolic ? "Enter HCO3, and the measured pCO2 to compare." : "Enter pCO2, and the measured HCO3 to compare."}</span>
  );

  if (metabolic && vHco3 !== null) {
    const r = disorder === "metabolic-acidosis" ? wintersExpectedPco2(vHco3) : metabolicAlkalosisExpectedPco2(vHco3);
    let verdict: string | null = null;
    if (vPco2 !== null) {
      const where = compareToRange(vPco2, r);
      verdict =
        where === "within"
          ? "Measured pCO2 is within the expected range: appropriate compensation."
          : where === "above"
            ? "Measured pCO2 is higher than expected: an added respiratory acidosis."
            : "Measured pCO2 is lower than expected: an added respiratory alkalosis.";
    }
    result = (
      <>
        <div>
          Expected pCO2 <strong>{fmtRange(r)}</strong> mmHg
        </div>
        {verdict ? <div>{verdict}</div> : null}
        <div className="muted small">On a venous gas, pCO2 runs a few mmHg above arterial.</div>
      </>
    );
  } else if (!metabolic && vPco2 !== null) {
    const chronicity = disorder.endsWith("chronic") ? "chronic" : "acute";
    const expected = disorder.startsWith("respiratory-acidosis")
      ? respiratoryAcidosisExpectedHco3(vPco2, chronicity, vBase)
      : respiratoryAlkalosisExpectedHco3(vPco2, chronicity, vBase);
    const r: Range = { expected, low: expected - 2, high: expected + 2 };
    let verdict: string | null = null;
    if (vHco3 !== null) {
      const where = compareToRange(vHco3, r);
      verdict =
        where === "within"
          ? "Measured HCO3 is within about 2 of the expected value: fits a simple disorder."
          : where === "above"
            ? "Measured HCO3 is higher than expected: an added metabolic alkalosis (or a more chronic process)."
            : "Measured HCO3 is lower than expected: an added metabolic acidosis.";
    }
    result = (
      <>
        <div>
          Expected HCO3 about <strong>{expected}</strong> mmol/L
        </div>
        {verdict ? <div>{verdict}</div> : null}
      </>
    );
  }

  return (
    <Calc id="compensation" title="Expected compensation" formulas={[chosen.formula]}>
      <label htmlFor={selectId}>Primary disorder</label>
      <select id={selectId} value={disorder} onChange={(e) => setDisorder(e.target.value as Disorder)}>
        {DISORDERS.map((d) => (
          <option key={d.value} value={d.value}>
            {d.label}
          </option>
        ))}
      </select>
      <div className="fields">
        <Field label={metabolic ? "HCO3" : "Measured HCO3, optional"} unit="mmol/L" value={hco3} onChange={setHco3} />
        <Field label={metabolic ? "Measured pCO2, optional" : "pCO2"} unit="mmHg" value={pco2} onChange={setPco2} />
        {!metabolic ? (
          <Field label="Baseline HCO3" unit="mmol/L" value={baseline} onChange={setBaseline} />
        ) : null}
      </div>
      {!metabolic ? (
        <p className="muted small">Preterm babies start from a lower HCO3, about 20 to 22; change the baseline to match.</p>
      ) : null}
      <div className="result" aria-live="polite">{result}</div>
    </Calc>
  );
}

function ConsistencyCalc() {
  const [ph, setPh] = useState("");
  const [pco2, setPco2] = useState("");
  const [hco3, setHco3] = useState("");
  const vPh = num(ph), vPco2 = num(pco2), vHco3 = num(hco3);
  let result: React.ReactNode = <span className="muted">Enter HCO3 and pCO2.</span>;
  if (vPco2 !== null && vHco3 !== null && vPco2 > 0 && vHco3 > 0) {
    const calc = hendersonPH(vHco3, vPco2);
    const diff = vPh !== null ? Math.round(Math.abs(calc - vPh) * 100) / 100 : null;
    result = (
      <>
        <div>
          Calculated pH <strong>{calc.toFixed(2)}</strong>
        </div>
        {diff !== null ? (
          <div>
            {diff <= 0.03
              ? "Matches the measured pH: the gas is internally consistent."
              : `Differs from the measured pH by ${diff.toFixed(2)}: recheck the values or the sample.`}
          </div>
        ) : null}
      </>
    );
  }
  return (
    <Calc id="consistency" title="Is the gas internally consistent?" formulas={["pH = 6.1 + log10 [HCO3 / (0.03 × pCO2)]"]}>
      <div className="fields">
        <Field label="HCO3" unit="mmol/L" value={hco3} onChange={setHco3} />
        <Field label="pCO2" unit="mmHg" value={pco2} onChange={setPco2} />
        <Field label="Measured pH, optional" value={ph} onChange={setPh} />
      </div>
      <div className="result" aria-live="polite">{result}</div>
    </Calc>
  );
}

function UrineGapCalc() {
  const [na, setNa] = useState("");
  const [k, setK] = useState("");
  const [cl, setCl] = useState("");
  const vNa = num(na), vK = num(k), vCl = num(cl);
  let result: React.ReactNode = <span className="muted">Enter urine Na, K and Cl.</span>;
  if (vNa !== null && vK !== null && vCl !== null) {
    const g = urineAnionGap(vNa, vK, vCl);
    result = (
      <>
        <div>
          Urine anion gap <strong>{g}</strong>
        </div>
        <div>
          {g < 0
            ? "Negative: the kidney is excreting ammonium; fits bicarbonate loss from the gut."
            : "Positive: low ammonium excretion; with a normal-gap acidosis, think of renal tubular acidosis."}
        </div>
      </>
    );
  }
  return (
    <Calc id="urine-gap" title="Urine anion gap" formulas={["Urine anion gap = Na + K − Cl (urine)"]}>
      <div className="fields">
        <Field label="Urine Na" unit="mmol/L" value={na} onChange={setNa} />
        <Field label="Urine K" unit="mmol/L" value={k} onChange={setK} />
        <Field label="Urine Cl" unit="mmol/L" value={cl} onChange={setCl} />
      </div>
      <div className="result" aria-live="polite">{result}</div>
    </Calc>
  );
}

function OxygenationIndexCalc() {
  const [map, setMap] = useState("");
  const [fio2, setFio2] = useState("");
  const [pao2, setPao2] = useState("");
  const vMap = num(map), vPao2 = num(pao2);
  let vFio2 = num(fio2);
  if (vFio2 !== null && vFio2 > 1) vFio2 = vFio2 / 100; // typed as a percentage
  let result: React.ReactNode = <span className="muted">Enter MAP, FiO2 and PaO2.</span>;
  if (vMap !== null && vFio2 !== null && vPao2 !== null && vFio2 > 0 && vFio2 <= 1 && vPao2 > 0) {
    const oi = oxygenationIndex(vMap, vFio2, vPao2);
    result = (
      <>
        <div>
          Oxygenation index <strong>{oi}</strong>
        </div>
        <div>
          {oi >= 40
            ? "40 or more: severe hypoxic respiratory failure."
            : oi >= 25
              ? "25 or more: the entry level used in the NINOS trial of inhaled nitric oxide."
              : "Below 25."}
        </div>
        <div className="muted small">Say whether you used a pre- or postductal PaO2.</div>
      </>
    );
  }
  return (
    <Calc id="oi" title="Oxygenation index" formulas={["OI = MAP × FiO2 × 100 / PaO2"]}>
      <div className="fields">
        <Field label="Mean airway pressure" unit="cmH2O" value={map} onChange={setMap} />
        <Field label="FiO2" unit="0.21 to 1, or %" value={fio2} onChange={setFio2} />
        <Field label="PaO2" unit="mmHg" value={pao2} onChange={setPao2} />
      </div>
      <div className="result" aria-live="polite">{result}</div>
    </Calc>
  );
}

function DkaCalc() {
  const [na, setNa] = useState("");
  const [cl, setCl] = useState("");
  const [glucose, setGlucose] = useState("");
  const vNa = num(na), vCl = num(cl), vGlu = num(glucose);
  const lines: React.ReactNode[] = [];
  if (vNa !== null && vGlu !== null) {
    const mmol = Math.round((vGlu / MG_DL_PER_MMOL_GLUCOSE) * 10) / 10;
    lines.push(
      <div key="na">
        Corrected Na <strong>{correctedSodium(vNa, mmol)}</strong> mmol/L{" "}
        <span className="muted small">(glucose {mmol} mmol/L)</span>
      </div>,
    );
  }
  if (vNa !== null && vCl !== null) {
    lines.push(
      <div key="cl">
        Chloride effect on BE <strong>{chlorideEffectOnBE(vNa, vCl)}</strong> mmol/L
      </div>,
    );
  }
  return (
    <Calc
      id="dka"
      title="DKA: corrected sodium and chloride effect"
      formulas={[
        "Corrected Na = Na + 0.4 × (glucose mmol/L − 5.5); glucose mmol/L = mg/dL ÷ 18",
        "Chloride effect on BE = (Na − Cl) − 32",
      ]}
    >
      <div className="fields">
        <Field label="Na" unit="mmol/L" value={na} onChange={setNa} />
        <Field label="Glucose" unit="mg/dL" value={glucose} onChange={setGlucose} />
        <Field label="Cl" unit="mmol/L" value={cl} onChange={setCl} />
      </div>
      <div className="result" aria-live="polite">
        {lines.length ? lines : <span className="muted">Enter Na with glucose, or Na with Cl.</span>}
      </div>
    </Calc>
  );
}

export function Calculators() {
  return (
    <>
      <AnionGapCalc />
      <CompensationCalc />
      <ConsistencyCalc />
      <UrineGapCalc />
      <OxygenationIndexCalc />
      <DkaCalc />
    </>
  );
}
