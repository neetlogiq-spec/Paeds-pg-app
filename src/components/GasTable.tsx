import { ANALYTES, formatValue } from "@/lib/analytes";
import type { Sample } from "@/lib/types";
import { Chem } from "./Chem";

const SAMPLE_TYPE_LABEL: Record<Sample["sample_type"], string> = {
  ABG: "Arterial",
  VBG: "Venous",
  cord: "Cord",
  capillary: "Capillary",
};

/** The gas as the analyser prints it: one row per analyte, one column per sample. */
export function GasTable({ samples }: { samples: Sample[] }) {
  const rows = ANALYTES.filter((a) => samples.some((s) => s.values[a.key] !== undefined));
  const otherLabels = Array.from(new Set(samples.flatMap((s) => (s.values.other ?? []).map((o) => o.label))));
  const firstOther = rows.findIndex((a) => !["ph", "pco2", "po2", "hco3", "be"].includes(a.key));

  return (
    <div className="slip" role="region" aria-label="Blood gas" tabIndex={0}>
      <table>
        <thead>
          <tr>
            <td>
              <span className="sr-only">Test</span>
            </td>
            {samples.map((s) => (
              <th scope="col" key={s.label}>
                {s.label}
                {s.label.toLowerCase().includes(SAMPLE_TYPE_LABEL[s.sample_type].toLowerCase()) ? null : (
                  <span className="unit"> ({s.sample_type === "cord" ? "cord sample" : s.sample_type})</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((a, i) => (
            <tr key={a.key} className={[a.key === "ph" ? "key" : "", i === firstOther ? "gap" : ""].join(" ").trim() || undefined}>
              <th scope="row">
                <Chem>{a.label}</Chem> {a.unit ? <span className="unit">{a.unit}</span> : null}
              </th>
              {samples.map((s) => {
                const v = s.values[a.key];
                return <td key={s.label}>{v === undefined ? "–" : formatValue(a.key, v)}</td>;
              })}
            </tr>
          ))}
          {otherLabels.map((label) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {samples.map((s) => {
                const o = (s.values.other ?? []).find((x) => x.label === label);
                return (
                  <td key={s.label}>
                    {o ? (
                      <>
                        {o.value} {o.unit ? <span className="unit">{o.unit}</span> : null}
                      </>
                    ) : (
                      "–"
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
