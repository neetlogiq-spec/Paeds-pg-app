import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Reference" };

const PAGES = [
  ["/gas-guide", "How to read a blood gas", "The 7-step method, compensation rules and the patterns behind each cause."],
  ["/ecg-guide", "How to read a paediatric ECG", "Eight steps, how to use the calipers, and normal limits from 1 to 19 years."],
  ["/xray-guide", "How to read a paediatric X-ray", "Chest and abdominal films, and where NICU tubes and lines should sit."],
  ["/calculators", "Calculators", "Read a whole gas, anion gap, oxygenation index, QTc and more, with the formulas."],
  ["/about", "About and sources", "How the cases are written and checked, and what happens to reports."],
];

export default function ReferencePage() {
  return (
    <div className="page">
      <h1>Reference</h1>
      <ul className="ways" style={{ gridTemplateColumns: "1fr" }}>
        {PAGES.map(([href, title, about]) => (
          <li key={href}>
            <Link href={href}>
              <strong>{title}</strong>
              <span>{about}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
