import { ANALYTES, formatValue } from "@/lib/analytes";
import type { Sample } from "@/lib/types";

const SAMPLE_TYPE_LABEL: Record<Sample["sample_type"], string> = {
  ABG: "Arterial",
  VBG: "Venous",
  cord: "Cord",
  capillary: "Capillary",
};

/** One row per analyte, one column per sample, so paired gases line up on a phone. */
export function GasTable({ samples }: { samples: Sample[] }) {
  const rows = ANALYTES.filter((a) => samples.some((s) => s.values[a.key] !== undefined));
  const otherLabels = Array.from(
    new Set(samples.flatMap((s) => (s.values.other ?? []).map((o) => o.label))),
  );

  return (
    <div className="table-wrap">
      <table className="gas">
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">Test</span>
            </th>
            {samples.map((s) => (
              <th scope="col" key={s.label} style={{ textAlign: "right" }}>
                {s.label}
                {s.label.toLowerCase().includes(SAMPLE_TYPE_LABEL[s.sample_type].toLowerCase()) ? null : (
                  <div className="unit">{s.sample_type === "cord" ? "Cord sample" : s.sample_type}</div>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((a) => (
            <tr key={a.key}>
              <th scope="row">
                {a.label} {a.unit ? <span className="unit">{a.unit}</span> : null}
              </th>
              {samples.map((s) => {
                const v = s.values[a.key];
                return (
                  <td className="num" key={s.label}>
                    {v === undefined ? "—" : formatValue(a.key, v)}
                  </td>
                );
              })}
            </tr>
          ))}
          {otherLabels.map((label) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {samples.map((s) => {
                const o = (s.values.other ?? []).find((x) => x.label === label);
                return (
                  <td className="num" key={s.label}>
                    {o ? (
                      <>
                        {o.value} {o.unit ? <span className="unit">{o.unit}</span> : null}
                      </>
                    ) : (
                      "—"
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
