"use client";

import { useId, useState } from "react";
import {
  alveolarArterialGradient,
  anionGap,
  chlorideEffectOnBE,
  compareToRange,
  correctedAnionGap,
  correctedSodium,
  deltaRatio,
  metabolicAlkalosisExpectedPco2,
  MG_DL_PER_MMOL_GLUCOSE,
  oxygenationIndex,
  pfRatio,
  respiratoryAcidosisExpectedHco3,
  respiratoryAlkalosisExpectedHco3,
  urineAnionGap,
  wintersExpectedPco2,
  type Range,
} from "@/lib/acidbase";
import { ECG_AGE_BANDS, ECG_NORMALS_SOURCE, type EcgMeasure, type EcgSex } from "../../content/ecg-normals";
import { parseNumber as num } from "@/lib/drill";
import { normalLimits, placeAgainst, qtc, rateFromRR } from "@/lib/ecg";
import { readGas } from "@/lib/gas";
import { Chem } from "./Chem";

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
        <Chem>{label}</Chem> {unit ? <span className="muted"><Chem>{`(${unit})`}</Chem></span> : null}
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
    <section className="calc" id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>
        <Chem>{title}</Chem>
      </h2>
      {formulas.map((f) => (
        <p className="formula" key={f}>
          <Chem>{f}</Chem>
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

  let result: React.ReactNode = <span className="muted">
      <Chem>Enter Na, Cl and HCO3.</Chem>
    </span>;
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
    <span className="muted">
      <Chem>{metabolic ? "Enter HCO3, and the measured pCO2 to compare." : "Enter pCO2, and the measured HCO3 to compare."}</Chem>
    </span>
  );

  const wrongWay =
    (disorder === "metabolic-acidosis" && vHco3 !== null && vHco3 >= 24 && "Winter's formula is for a low HCO3. This one isn't low.") ||
    (disorder === "metabolic-alkalosis" && vHco3 !== null && vHco3 <= 24 && "This formula is for a high HCO3. This one isn't high.") ||
    (disorder.startsWith("respiratory-acidosis") && vPco2 !== null && vPco2 <= 40 && "A respiratory acidosis needs a pCO2 above 40.") ||
    (disorder.startsWith("respiratory-alkalosis") && vPco2 !== null && vPco2 >= 40 && "A respiratory alkalosis needs a pCO2 below 40.");

  if (wrongWay) {
    result = <Chem>{wrongWay}</Chem>;
  } else if (metabolic && vHco3 !== null) {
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
    const r: Range = { expected, low: Math.round((expected - 2) * 10) / 10, high: Math.round((expected + 2) * 10) / 10 };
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
  let result: React.ReactNode = <span className="muted">
      <Chem>Enter MAP, FiO2 and PaO2.</Chem>
    </span>;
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

const EXAMPLE = { ph: "7.25", pco2: "28", hco3: "12", na: "136", cl: "110", alb: "2.4", lactate: "5.5" };

/** Reads a whole gas by the 7-step method and shows the reasoning. */
function WholeGas() {
  const blank = { ph: "", pco2: "", hco3: "", na: "", cl: "", alb: "", lactate: "" };
  const [v, setV] = useState(blank);
  const [newborn, setNewborn] = useState(false);
  const [venous, setVenous] = useState(false);
  const set = (k: keyof typeof blank) => (x: string) => setV({ ...v, [k]: x });
  const ph = num(v.ph), pco2 = num(v.pco2), hco3 = num(v.hco3);

  let result: React.ReactNode = (
    <p className="muted" style={{ margin: 0 }}>
      Enter pH, <Chem>pCO2 and HCO3</Chem>.{" "}
      <button type="button" className="link" onClick={() => setV(EXAMPLE)}>
        Try an example
      </button>
    </p>
  );
  if (ph !== null && pco2 !== null && hco3 !== null) {
    if (ph < 6.5 || ph > 8 || pco2 < 5 || pco2 > 200 || hco3 < 1 || hco3 > 70) {
      result = "Check the units: one of these values is outside what a blood gas can show. pCO2 is in mmHg, not kPa.";
    } else {
      const g = readGas({ ph, pco2, hco3, na: num(v.na), cl: num(v.cl), albumin: num(v.alb), lactate: num(v.lactate), newborn, venous });
      result = (
        <>
          {g.warning ? (
            <p className="banner">
              <Chem>{g.warning}</Chem>
            </p>
          ) : null}
          <p className="reading">
            {g.disorders.length ? g.disorders.join(" + ") : g.primary === "none" && g.ph === "normal" ? "No acid–base disorder found" : "No clear reading"}
          </p>
          <ol className="steps">
            {g.steps.map((s) => (
              <li key={s.title}>
                <span className="what">{s.title}</span>
                <p>
                  <b>
                    <Chem>{s.finding}</Chem>
                  </b>
                </p>
                <p>
                  <Chem>{s.why}</Chem>
                </p>
              </li>
            ))}
          </ol>
          <p className="small muted" style={{ margin: 0 }}>
            The formulas can&apos;t see the child. Fit this to the history before you believe it.
          </p>
        </>
      );
    }
  }
  return (
    <section className="calc main" id="whole-gas" aria-labelledby="whole-gas-h">
      <h2 id="whole-gas-h">Read a whole gas</h2>
      <p className="muted">Enter what you have. Na and Cl add the anion gap; albumin corrects it.</p>
      <div className="fields">
        <Field label="pH" value={v.ph} onChange={set("ph")} />
        <Field label="pCO2" unit="mmHg" value={v.pco2} onChange={set("pco2")} />
        <Field label="HCO3" unit="mmol/L" value={v.hco3} onChange={set("hco3")} />
        <Field label="Na" unit="mmol/L" value={v.na} onChange={set("na")} />
        <Field label="Cl" unit="mmol/L" value={v.cl} onChange={set("cl")} />
        <Field label="Albumin" unit="g/dL" value={v.alb} onChange={set("alb")} />
        <Field label="Lactate" unit="mmol/L" value={v.lactate} onChange={set("lactate")} />
      </div>
      <div className="row" style={{ gap: "0 24px", marginTop: 8 }}>
        <label className="check">
          <input type="checkbox" checked={newborn} onChange={(e) => setNewborn(e.target.checked)} />
          Newborn
        </label>
        <label className="check">
          <input type="checkbox" checked={venous} onChange={(e) => setVenous(e.target.checked)} />
          Venous or capillary
        </label>
        <button type="button" className="link" onClick={() => setV(blank)}>
          Clear
        </button>
      </div>
      <div className="result" aria-live="polite">
        {result}
      </div>
    </section>
  );
}

function OxygenCalc() {
  const [fio2, setFio2] = useState("0.21");
  const [paco2, setPaco2] = useState("");
  const [pao2, setPao2] = useState("");
  let f = num(fio2);
  if (f !== null && f > 1) f = f / 100;
  const c = num(paco2), o = num(pao2);
  let result: React.ReactNode = (
    <span className="muted">
      Enter <Chem>FiO2, PaCO2 and PaO2</Chem>.
    </span>
  );
  if (f !== null && f >= 0.2 && f <= 1 && o !== null && o > 0) {
    result = (
      <>
        {c !== null && c > 0 ? (
          <div>
            A–a gradient <strong>{alveolarArterialGradient(f, c, o)}</strong> mmHg
          </div>
        ) : null}
        <div>
          P/F ratio <strong>{pfRatio(o, f)}</strong>
        </div>
        <div className="muted small">
          A low <Chem>PaO2</Chem> with a high <Chem>PaCO2</Chem> and a normal gradient means hypoventilation. A wide gradient means the
          lungs or a shunt. The gradient widens as <Chem>FiO2</Chem> rises, so compare like with like.
        </div>
      </>
    );
  }
  return (
    <Calc
      id="aa"
      title="A–a gradient and P/F ratio"
      formulas={["A–a = FiO2 × (760 − 47) − PaCO2 / 0.8 − PaO2, at sea level", "P/F = PaO2 / FiO2"]}
    >
      <div className="fields">
        <Field label="FiO2" unit="0.21 to 1, or %" value={fio2} onChange={setFio2} />
        <Field label="PaCO2" unit="mmHg" value={paco2} onChange={setPaco2} />
        <Field label="PaO2" unit="mmHg" value={pao2} onChange={setPao2} />
      </div>
      <div className="result" aria-live="polite">{result}</div>
    </Calc>
  );
}

const WHERE = { below: "below the 2nd centile", within: "within normal limits", above: "above the 98th centile" };

/** Rate, QTc and whether each interval is normal for the child's age. */
export function EcgCalc() {
  const ids = { age: useId(), sex: useId() };
  const [rr, setRr] = useState("");
  const [qt, setQt] = useState("");
  const [pr, setPr] = useState("");
  const [qrs, setQrs] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState<EcgSex>("female");
  // Residents read either 0.36 s or 360 ms off the paper.
  const ms = (s: string) => {
    const n = num(s);
    return n === null || n <= 0 ? null : n < 5 ? n * 1000 : n;
  };
  const vRr = ms(rr), vQt = ms(qt);
  const from = age === "" ? null : Number(age);
  const rows: { label: string; value: number; unit: string; measure: EcgMeasure }[] = [];
  if (vRr) rows.push({ label: "Heart rate", value: rateFromRR(vRr), unit: "per minute", measure: "rate" });
  if (ms(pr)) rows.push({ label: "PR", value: Math.round(ms(pr)!), unit: "ms", measure: "pr" });
  if (ms(qrs)) rows.push({ label: "QRS", value: Math.round(ms(qrs)!), unit: "ms", measure: "qrs" });
  if (vRr && vQt) {
    rows.push({ label: "QTc, Bazett", value: qtc(vQt, vRr), unit: "ms", measure: "qtcBazett" });
    rows.push({ label: "QTc, Fridericia", value: qtc(vQt, vRr, "fridericia"), unit: "ms", measure: "qtcFridericia" });
  }
  return (
    <Calc id="ecg" title="ECG intervals: rate, QTc and limits for age" formulas={["Rate = 60 / R–R", "Bazett: QTc = QT / √R–R. Fridericia: QTc = QT / ∛R–R (seconds)"]}>
      <div className="fields">
        <Field label="R–R" unit="s or ms" value={rr} onChange={setRr} />
        <Field label="QT" unit="s or ms" value={qt} onChange={setQt} />
        <Field label="PR" unit="s or ms" value={pr} onChange={setPr} />
        <Field label="QRS" unit="s or ms" value={qrs} onChange={setQrs} />
        <div>
          <label htmlFor={ids.age}>Age</label>
          <select id={ids.age} value={age} onChange={(e) => setAge(e.target.value)}>
            <option value="">Not chosen</option>
            <option value="0">Under 1 year</option>
            {ECG_AGE_BANDS.map((b) => (
              <option key={b.from} value={b.from}>
                {b.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={ids.sex}>Sex</label>
          <select id={ids.sex} value={sex} onChange={(e) => setSex(e.target.value as EcgSex)}>
            <option value="female">Girl</option>
            <option value="male">Boy</option>
          </select>
        </div>
      </div>
      <div className="result" aria-live="polite">
        {rows.length ? (
          rows.map((r) => {
            const l = from ? normalLimits(r.measure, sex, from) : null;
            return (
              <div key={r.label}>
                {r.label} <strong>{r.value}</strong> {r.unit}
                {l ? (
                  <span className="small">
                    {" "}
                    {WHERE[placeAgainst(r.value, l)]} ({l[0]} to {l[2]})
                  </span>
                ) : null}
              </div>
            );
          })
        ) : (
          <span className="muted">Enter an R–R interval, and the QT for a QTc.</span>
        )}
        {rows.length && from === 0 ? <div className="small muted">The study behind these limits has no infants, so nothing is compared.</div> : null}
        {rows.length && from ? (
          <div className="small muted" style={{ marginTop: 6 }}>
            Limits: 2nd to 98th centile, <a href={ECG_NORMALS_SOURCE.url}>Palhares et al. 2017</a>. Bazett over-corrects at fast rates.
          </div>
        ) : null}
      </div>
    </Calc>
  );
}

const CALCS = [
  ["whole-gas", "Whole gas"],
  ["anion-gap", "Anion gap"],
  ["compensation", "Compensation"],
  ["urine-gap", "Urine gap"],
  ["oi", "Oxygenation index"],
  ["aa", "A–a gradient"],
  ["dka", "DKA"],
  ["ecg", "ECG and QTc"],
];

export function Calculators() {
  return (
    <>
      <nav className="toc" aria-label="Calculators">
        {CALCS.map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
      <WholeGas />
      <AnionGapCalc />
      <CompensationCalc />
      <UrineGapCalc />
      <OxygenationIndexCalc />
      <OxygenCalc />
      <DkaCalc />
      <EcgCalc />
    </>
  );
}
