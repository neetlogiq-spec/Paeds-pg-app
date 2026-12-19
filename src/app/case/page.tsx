"use client";

import Link from "next/link";
import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CaseImages } from "@/components/CaseImages";
import { EcgSteps } from "@/components/EcgSteps";
import { GasTable } from "@/components/GasTable";
import { MethodSteps } from "@/components/MethodSteps";
import { ReportButton } from "@/components/ReportButton";
import { SourceBanner } from "@/components/SourceBanner";
import { LoadError, Loading, useAsync } from "@/components/useAsync";
import { dataSource, getCase, getModule, listCases } from "@/lib/data";

function CaseView() {
  const slug = useSearchParams().get("slug") ?? "";
  const state = useAsync(async () => {
    const c = await getCase(slug);
    if (!c) return null;
    const [m, list] = await Promise.all([getModule(c.module), listCases(c.module)]);
    const i = list.findIndex((x) => x.slug === c.slug);
    return {
      c,
      m,
      prev: i > 0 ? list[i - 1] : null,
      next: i >= 0 && i < list.length - 1 ? list[i + 1] : null,
    };
  }, slug);

  const title = state.status === "done" && state.data ? state.data.c.title : null;
  useEffect(() => {
    if (title) document.title = `${title} · Paeds PG`;
  }, [title]);

  if (state.status === "loading") return <Loading />;
  if (state.status === "error") return <LoadError message={state.message} />;
  if (!state.data) {
    return (
      <>
        <h1>Not found</h1>
        <p>This case isn&apos;t available. It may not be published yet.</p>
        <Link href="/">Back to modules</Link>
      </>
    );
  }
  const { c, m, prev, next } = state.data;

  return (
    <article key={c.slug}>
      <p className="small">
        <Link href="/">Modules</Link> / <Link href={`/module?slug=${c.module}`}>{m?.title ?? c.module}</Link>
      </p>
      <h1>{c.title}</h1>
      <p>
        <span className="chip">{c.age_label}</span>
        {c.status === "draft" ? <span className="chip draft">Draft, not reviewed</span> : null}
      </p>

      <p className="small muted" role="note">
        {c.reviewed_by === "clinician"
          ? "Written with AI (Claude) and checked by a clinician against the sources listed below."
          : "Written and checked by AI (Claude) against the sources listed below."}{" "}
        If something looks wrong, please use the report button at the end of the case.
      </p>

      <p className="vignette">{c.vignette}</p>
      <CaseImages images={c.images} />
      {c.samples.length ? <GasTable samples={c.samples} /> : null}
      {c.extra_findings ? <p>{c.extra_findings}</p> : null}

      {c.module === "xray" ? (
        <p className="small">
          <Link href="/xray-guide">How to read a chest or abdominal film, and where tubes and lines should sit</Link>
        </p>
      ) : c.module === "ecg" ? (
        <details>
          <summary>A step-by-step ECG read</summary>
          <EcgSteps />
        </details>
      ) : (
        <details>
          <summary>The 7-step method</summary>
          <MethodSteps />
          <p className="small">
            <Link href="/calculators">Open the calculators</Link>
          </p>
        </details>
      )}

      <h2>Questions</h2>
      <ol className="questions">
        {c.questions.map((q, i) => (
          <li key={i}>
            <p>{q.prompt}</p>
            <details>
              <summary>Show answer</summary>
              <p>{q.answer}</p>
            </details>
          </li>
        ))}
      </ol>

      <p className="small muted">Teaching point: {c.teaching_point}</p>

      <section className="sources" aria-labelledby="sources-h">
        <h2 id="sources-h">Source and licence</h2>
        <p>
          <strong>Licence:</strong> {c.licence}
          <br />
          <strong>Credit:</strong> {c.credit_line}
        </p>
        {c.citations.length ? (
          <ul>
            {c.citations.map((ref) => (
              <li key={ref.text}>
                {ref.text}{" "}
                <span className="muted">
                  ({ref.checked === "full text" ? "full text read" : ref.checked === "abstract" ? "abstract read" : "not yet checked"})
                </span>
              </li>
            ))}
          </ul>
        ) : null}
        {c.status === "draft" && c.review_notes ? <p className="banner">For the reviewer: {c.review_notes}</p> : null}
      </section>

      <h2>Spotted a problem?</h2>
      <ReportButton caseId={c.id} caseTitle={c.title} />

      <nav className="row spread" style={{ marginTop: 28 }} aria-label="More cases">
        {prev ? (
          <Link className="button secondary" href={`/case?slug=${prev.slug}`}>
            ← Previous case
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link className="button" href={`/case?slug=${next.slug}`}>
            Next case →
          </Link>
        ) : (
          <Link className="button secondary" href={`/module?slug=${c.module}`}>
            All {m?.title ?? ""} cases
          </Link>
        )}
      </nav>
    </article>
  );
}

export default function CasePage() {
  return (
    <>
      <SourceBanner source={dataSource()} />
      <Suspense fallback={<Loading />}>
        <CaseView />
      </Suspense>
    </>
  );
}
