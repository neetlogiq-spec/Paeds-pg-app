import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="page">
      <h1>About this app</h1>
      <p>
        A free practice app for the paediatric postgraduate residents of our department. It has no ads, no fees and no accounts.
      </p>
      <h2>Where the cases come from</h2>
      <p>
        Blood gas cases are teaching cases. Some are written for this app and some are built from published case reports; their values are
        checked for internal consistency. X-ray cases use films from open-access papers. ECG cases use real tracings from open research
        datasets, with a story written for teaching. Every image shows its licence and credit, and every case lists its sources.
      </p>
      <p>
        <strong>The cases are written and checked by AI (Claude)</strong> against the published guidelines each one cites. A case says so
        until a clinician has checked it. They follow NMC competencies and the style of DNB and NEET-SS questions. If something looks
        wrong, please report it from the case.
      </p>
      <p>
        Are you a paediatrician who can check cases? <Link href="/review">Open the review sheet</Link>
      </p>
      <h2>How cases come back</h2>
      <p>
        You mark your own answers. If you miss anything, the case comes back the next day. If you were partly right, it comes back in 3
        days. Each time you get it all right it moves further out: 7 days, then 21, then 60.
      </p>
      <h2>Your privacy</h2>
      <p>
        Your progress, notes and exam answers stay in this browser and are never sent anywhere. Reports are anonymous: the app
        doesn&apos;t ask for your name or email and doesn&apos;t store them. <Link href="/progress">Move or clear your progress</Link>
      </p>
      <h2>Please note</h2>
      <p>
        This is a teaching tool. It does not replace clinical judgement, your seniors or your unit protocol, and it must not be used to
        make decisions about a real patient.
      </p>
    </div>
  );
}
