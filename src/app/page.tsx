import Link from "next/link";
import { MethodSteps } from "@/components/MethodSteps";
import { SourceBanner } from "@/components/SourceBanner";
import { dataSource, listModules } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const source = dataSource();
  const modules = await listModules();

  return (
    <>
      <SourceBanner source={source} />
      <h1>Practice cases for paediatric residents</h1>
      <p className="muted">
        Work through real-world blood gases, X-rays and ECGs, from the labour room to the PICU. Every
        case is checked by a clinician before it goes live.
      </p>

      <h2>Modules</h2>
      <div className="grid">
        {modules.map((m) =>
          m.status === "live" ? (
            <Link key={m.slug} href={`/m/${m.slug}`} className="card">
              <h3>{m.title}</h3>
              <p className="muted small">{m.description}</p>
            </Link>
          ) : (
            <div key={m.slug} className="card disabled" aria-disabled="true">
              <h3>
                {m.title} <span className="chip">Coming soon</span>
              </h3>
              <p className="muted small">{m.description}</p>
            </div>
          ),
        )}
      </div>

      <h2>Calculators</h2>
      <Link href="/calculators" className="card">
        <h3>Acid–base calculators</h3>
        <p className="muted small">
          Anion gap, albumin correction, delta ratio, expected compensation, oxygenation index and more,
          with the formula shown.
        </p>
      </Link>

      <h2>One method for every gas</h2>
      <MethodSteps />
    </>
  );
}
