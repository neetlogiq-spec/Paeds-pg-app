import type { Metadata } from "next";
import Link from "next/link";
import { Calculators } from "@/components/Calculators";
import { Chem } from "@/components/Chem";

export const metadata: Metadata = { title: "Calculators" };

export default function CalculatorsPage() {
  return (
    <div className="page">
      <p className="crumb">
        <Link href="/reference">Reference</Link>
      </p>
      <h1>Calculators</h1>
      <p className="muted">
        <Chem>
          Normal arterial values in children are about pH 7.35 to 7.45, pCO2 35 to 45 mmHg and HCO3 22 to 26 mmol/L. Newborns, and
          preterm babies most of all, run a lower HCO3 (about 19 to 22).
        </Chem>
      </p>
      <Calculators />
    </div>
  );
}
