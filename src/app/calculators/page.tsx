import type { Metadata } from "next";
import { Calculators } from "@/components/Calculators";

export const metadata: Metadata = { title: "Calculators" };

export default function CalculatorsPage() {
  return (
    <>
      <h1>Acid–base calculators</h1>
      <p className="muted">
        Units: pCO2 and pO2 in mmHg; HCO3 and electrolytes in mmol/L; albumin in g/dL; glucose in mg/dL.
        Normal arterial values for children are about pH 7.35 to 7.45, pCO2 35 to 45 and HCO3 22 to 26;
        newborns, and preterm babies most of all, run a lower HCO3 (about 19 to 22).
      </p>
      <Calculators />
    </>
  );
}
