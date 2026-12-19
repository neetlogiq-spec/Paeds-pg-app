"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SourceBanner } from "@/components/SourceBanner";
import { LoadError, Loading, useAsync } from "@/components/useAsync";
import { dataSource, getModule, listCases } from "@/lib/data";

function ModuleView() {
  const slug = useSearchParams().get("slug") ?? "";
  const state = useAsync(async () => {
    const m = await getModule(slug);
    const cases = m && m.status === "live" ? await listCases(m.slug) : [];
    return { m, cases };
  }, slug);

  if (state.status === "loading") return <Loading />;
  if (state.status === "error") return <LoadError message={state.message} />;
  const { m, cases } = state.data;

  if (!m) {
    return (
      <>
        <h1>Not found</h1>
        <p>This module isn&apos;t available.</p>
        <Link href="/">Back to modules</Link>
      </>
    );
  }

  if (m.status !== "live") {
    return (
      <>
        <h1>{m.title}</h1>
        <p>{m.description}</p>
        <p className="banner">This module is coming soon. Its first cases are being written and checked.</p>
        <Link href="/">Back to modules</Link>
      </>
    );
  }

  return (
    <>
      <p className="small">
        <Link href="/">Modules</Link> / {m.title}
      </p>
      <h1>{m.title} cases</h1>
      <p className="muted">{m.description}</p>
      {cases.length === 0 ? (
        <p>No cases are published here yet.</p>
      ) : (
        <ol className="case-list">
          {cases.map((c, i) => (
            <li key={c.slug}>
              <Link href={`/case?slug=${c.slug}`} className="card">
                <h3>
                  {i + 1}. {c.title}
                </h3>
                <p className="small">
                  <span className="chip">{c.age_label}</span>
                  {c.status === "draft" ? <span className="chip draft">Draft, not reviewed</span> : null}
                </p>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}

export default function ModulePage() {
  return (
    <>
      <SourceBanner source={dataSource()} />
      <Suspense fallback={<Loading />}>
        <ModuleView />
      </Suspense>
    </>
  );
}
