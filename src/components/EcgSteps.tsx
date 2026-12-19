export const ECG_STEPS = [
  "Check the name, age, paper speed (25 mm/s) and gain (10 mm/mV) before anything else.",
  "Rate: 300 ÷ large squares between R waves, or count the beats on the 10-second strip × 6.",
  "Rhythm: is there a P wave before every QRS, upright in I and II? Is the R–R interval regular?",
  "Axis: look at leads I and aVF, and judge it against the child's age, not adult limits.",
  "Intervals: PR, QRS and QT, then QTc (Bazett: QT ÷ √R–R, both in seconds).",
  "QRS: voltages for age, bundle branch patterns, delta waves, Q waves.",
  "ST segments and T waves: inverted T in V1 is normal in childhood; an upright one may not be.",
  "Put it together with the child in front of you: what is the diagnosis, and what is the next step?",
];

export function EcgSteps() {
  return (
    <ol>
      {ECG_STEPS.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ol>
  );
}
