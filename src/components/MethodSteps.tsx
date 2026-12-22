import { Chem } from "./Chem";

export const METHOD_STEPS = [
  "Is the pH acidaemic, alkalaemic or normal?",
  "Is the primary process respiratory (pCO2) or metabolic (HCO3)?",
  "Is compensation what the formula predicts? If not, there is a second disorder.",
  "In metabolic acidosis, what is the anion gap, corrected for albumin?",
  "If the gap is high, does the delta ratio hide a second metabolic process?",
  "How is oxygenation, for the age and the FiO2?",
  "What is the likely cause, and what is the next step on the ward?",
];

export function MethodSteps() {
  return (
    <ol>
      {METHOD_STEPS.map((s) => (
        <li key={s}>
          <Chem>{s}</Chem>
        </li>
      ))}
    </ol>
  );
}
