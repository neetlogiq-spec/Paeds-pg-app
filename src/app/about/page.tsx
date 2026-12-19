import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <h1>About this app</h1>
      <p>
        A free practice app for the paediatric postgraduate residents of our department. It has no ads and
        no fees.
      </p>
      <h2>Where the cases come from</h2>
      <p>
        Blood gas cases are teaching cases written for this app. Their values are built from published
        cases and guidelines and checked for internal consistency; each case lists its sources. X-ray and
        ECG cases will use openly licensed images, each shown with its licence and credit.
      </p>
      <p>
        Cases are written and checked by AI (Claude) against the published guidelines each case cites,
        before they are published. The cases follow NMC competencies and the style of DNB and NEET-SS
        questions. Please use the report button on any case that looks wrong or unclear.
      </p>
      <h2>Reporting a problem</h2>
      <p>
        Every case has a report button. Reports are anonymous: the app doesn&apos;t ask for your name or
        email and doesn&apos;t store them with the report.
      </p>
      <h2>Please note</h2>
      <p>
        This is a teaching tool. It does not replace clinical judgement, your seniors or your unit
        protocol, and it must not be used to make decisions about a real patient.
      </p>
    </>
  );
}
