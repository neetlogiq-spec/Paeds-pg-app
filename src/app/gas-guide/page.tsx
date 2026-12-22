import type { Metadata } from "next";
import Link from "next/link";
import { Chem } from "@/components/Chem";
import { MethodSteps } from "@/components/MethodSteps";
import { caseHref } from "@/lib/data";

export const metadata: Metadata = { title: "Reading a blood gas" };

const COMPENSATION: [string, string][] = [
  ["Metabolic acidosis", "pCO2 = 1.5 × HCO3 + 8 ± 2 (Winter's)"],
  ["Metabolic alkalosis", "pCO2 = 0.7 × HCO3 + 21 ± 2"],
  ["Respiratory acidosis, acute", "HCO3 rises 1 for each 10 mmHg pCO2 above 40"],
  ["Respiratory acidosis, chronic", "HCO3 rises 3.5 for each 10 mmHg pCO2 above 40"],
  ["Respiratory alkalosis, acute", "HCO3 falls 2 for each 10 mmHg pCO2 below 40"],
  ["Respiratory alkalosis, chronic", "HCO3 falls 5 for each 10 mmHg pCO2 below 40"],
];

// Each pattern links to cases by number only, so the link doesn't name the answer.
const PATTERNS: [string, string, string[]][] = [
  ["High gap acidosis", "An acid has been added: lactate, ketones, organic acids, salicylate, or retained acids in kidney failure.", ["bg04", "bg09", "bg19"]],
  ["Normal gap acidosis", "Bicarbonate has been lost or diluted: diarrhoea, renal tubular acidosis, a lot of 0.9% saline. The urine anion gap separates gut from kidney.", ["bg06", "bg16"]],
  ["Metabolic alkalosis, low urine chloride", "Chloride lost outside the kidney: vomiting, or sweat in cystic fibrosis. It corrects with chloride and volume.", ["bg05", "bg15"]],
  ["pCO2 too high for the HCO3", "Breathing can't keep up. A “normal” pCO2 in a child who should be breathing it down is a warning.", ["bg08", "bg07", "bg01"]],
  ["Normal pH, abnormal pCO2 and HCO3", "Two disorders cancelling out. Always look past the pH.", ["bg10", "bg18"]],
  ["A gas that doesn't fit the child", "Suspect the sample first: air bubble, delay, venous or diluted blood.", ["bg17"]],
];

export default function GasGuide() {
  return (
    <div className="page guide">
      <p className="crumb">
        <Link href="/reference">Reference</Link>
      </p>
      <h1>How to read a blood gas</h1>
      <p>Use the same seven steps every time, even when the answer looks obvious. The second disorder is the one that gets missed.</p>
      <MethodSteps />
      <p className="row">
        <Link className="button" href="/drill">
          Practise in the gas drill
        </Link>
        <Link className="button quiet" href="/calculators">
          Read a gas step by step
        </Link>
      </p>

      <h2>Expected compensation</h2>
      <div className="table-wrap">
        <table className="plain">
          <thead>
            <tr>
              <th scope="col">Disorder</th>
              <th scope="col">What to expect</th>
            </tr>
          </thead>
          <tbody>
            {COMPENSATION.map(([d, rule]) => (
              <tr key={d}>
                <th scope="row">{d}</th>
                <td>
                  <Chem>{rule}</Chem>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        <Chem>
          Compensation never fully corrects the pH in an acute disorder. In newborns, start from a HCO3 of about 20 to 22 instead of
          24. On a venous sample, pCO2 runs a few mmHg above arterial, and pO2 tells you nothing about oxygenation.
        </Chem>
      </p>

      <h2>The gap</h2>
      <ul>
        <li>
          <Chem>Anion gap = Na − (Cl + HCO3); about 8 to 12 is normal without potassium.</Chem>
        </li>
        <li>Add 2.5 for every 1 g/dL that albumin is below 4. Sick children often have a low albumin, and it hides a high gap.</li>
        <li>
          <Chem>
            Delta ratio = (gap − 12) / (24 − HCO3). Below 0.4: normal gap acidosis. 0.4 to 0.8: high and normal gap together. 0.8 to 2:
            high gap only. Above 2: an added metabolic alkalosis.
          </Chem>
        </li>
      </ul>

      <h2>Patterns to recognise</h2>
      <p className="muted">Each has example cases. Opening one from here gives away part of the answer.</p>
      {PATTERNS.map(([name, about, codes]) => (
        <section key={name}>
          <h3>
            <Chem>{name}</Chem>
          </h3>
          <p>
            {about}{" "}
            {codes.map((c, i) => (
              <span key={c}>
                {i ? ", " : ""}
                <Link href={caseHref(c)}>{i ? `example ${i + 1}` : "Example 1"}</Link>
              </span>
            ))}
          </p>
        </section>
      ))}
      <p className="small muted" style={{ marginTop: 28 }}>
        Written by AI (Claude) from the reviewed cases and formulas in this app. If something looks wrong, tell us from any case page.
      </p>
    </div>
  );
}
