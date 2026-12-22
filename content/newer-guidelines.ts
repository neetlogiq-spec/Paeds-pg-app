// Cases whose cited guideline has a newer edition that nobody has checked the
// case against yet. The case shows a note, and the review sheet lists it first.
// Remove an entry once the case is updated or confirmed. Keyed by short code.
// Last checked against PubMed: 22 Dec 2026.

export const NEWER_GUIDELINES: Record<string, { text: string; url: string }> = {
  bg07: {
    text: "Surviving Sepsis Campaign guidelines for children, 2026",
    url: "https://doi.org/10.1097/PCC.0000000000003927",
  },
  bg09: {
    text: "ISPAD guidelines 2026: diabetic ketoacidosis",
    url: "https://doi.org/10.1159/hrp/adaag078",
  },
};
