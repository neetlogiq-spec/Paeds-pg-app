import type { Metadata } from "next";
import Link from "next/link";
import { EcgSteps } from "@/components/EcgSteps";
import { EcgCalc } from "@/components/Calculators";
import { ECG_AGE_BANDS, ECG_NORMALS, ECG_NORMALS_SOURCE, type EcgMeasure } from "../../../content/ecg-normals";

export const metadata: Metadata = { title: "Reading an ECG" };

const ROWS: { key: EcgMeasure; label: string }[] = [
  { key: "rate", label: "Heart rate" },
  { key: "pr", label: "PR (ms)" },
  { key: "qrs", label: "QRS (ms)" },
  { key: "qtcBazett", label: "QTc, Bazett (ms)" },
  { key: "axis", label: "QRS axis (°)" },
];
const minus = (n: number) => String(n).replace("-", "−");

export default function EcgGuide() {
  return (
    <div className="page guide">
      <p className="crumb">
        <Link href="/reference">Reference</Link>
      </p>
      <h1>How to read a paediatric ECG</h1>
      <p>Judge every number against the child&apos;s age. Right-sided forces that are normal at 2 days suggest right ventricular hypertrophy at 2 years.</p>
      <EcgSteps />
      <p>
        <Link className="button" href="/cases?m=ecg">
          Practise on real ECGs
        </Link>
      </p>

      <h2>Measure on the screen</h2>
      <p>Tap any ECG in a case to open it full screen. The calipers match the paper: 25 mm/s and the gain printed on the tracing.</p>
      <ul>
        <li>
          <strong>Measure time</strong> puts two calipers on the page. Drag them, or use the arrow keys for fine steps. Zoom in first: at
          full-page size one small square is only a pixel or two on a phone.
        </li>
        <li>
          <strong>March out</strong> repeats the gap along the strip. Set it on two P waves to find ones hidden in a QRS or T wave.
        </li>
        <li>
          <strong>Keep as R–R for QTc</strong> remembers the interval. Then measure the QT and the QTc appears.
        </li>
        <li>
          <strong>Voltage</strong> measures height in mV, allowing for tracings drawn at half gain.
        </li>
      </ul>

      <h2>Normal limits by age</h2>
      <p>
        Median, with the 2nd to 98th centile in brackets. There are no figures under 1 year, because
        the study had no infants: use a neonatal and infant table there.
      </p>
      <div className="table-wrap spread" tabIndex={0} role="region" aria-label="Normal ECG limits by age">
        <table className="plain">
          <thead>
            <tr>
              <th scope="col">Age</th>
              <th scope="col">Sex</th>
              {ROWS.map((r) => (
                <th scope="col" key={r.key}>
                  {r.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ECG_AGE_BANDS.map((b, i) => (
              <tr key={b.label}>
                <th scope="row" style={{ whiteSpace: "nowrap" }}>
                  {b.label}
                </th>
                <td>
                  <div>Girls</div>
                  <div>Boys</div>
                </td>
                {ROWS.map((r) => (
                  <td key={r.key} className="num">
                    {(["female", "male"] as const).map((sex) => {
                      const [lo, mid, hi] = ECG_NORMALS[r.key][sex][i];
                      return (
                        <div key={sex}>
                          <b>{minus(mid)}</b> <span className="muted">({minus(lo)} to {minus(hi)})</span>
                        </div>
                      );
                    })}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Source: <a href={ECG_NORMALS_SOURCE.url}>{ECG_NORMALS_SOURCE.text}</a>, Table 3, {ECG_NORMALS_SOURCE.licence}; reformatted. These
        were measured by computer in Brazilian primary care, so hand measurements can differ by a small square.
      </p>

      <EcgCalc />
      <p className="small muted">Written by AI (Claude) for this app. If something looks wrong, tell us from any case page.</p>
    </div>
  );
}
