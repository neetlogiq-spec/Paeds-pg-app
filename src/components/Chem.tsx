import { Fragment } from "react";

/** Sets pCO2, HCO3, SpO2, cmH2O and friends with proper subscripts. */
export function Chem({ children }: { children: string }) {
  const parts = children.split(/(?<=HCO)(3)(?!\d)|(?<=[A-Za-z]O|\bO)(2)(?!\d|,\d)|(?<=H)(2)(?=O)/g).filter((p) => p !== undefined);
  return (
    <>
      {parts.map((p, i) => (i > 0 && (p === "2" || p === "3") ? <sub key={i}>{p}</sub> : <Fragment key={i}>{p}</Fragment>))}
    </>
  );
}
