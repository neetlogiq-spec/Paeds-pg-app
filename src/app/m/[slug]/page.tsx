import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SourceBanner } from "@/components/SourceBanner";
import { dataSource, getModule, listCases } from "@/lib/data";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const m = await getModule(slug);
  return { title: m ? `${m.title} cases` : "Module" };
}

export default async function ModulePage({ params }: Props) {
  const { slug } = await params;
  const source = dataSource();
  const m = await getModule(slug);
  if (!m) notFound();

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

  const cases = await listCases(m.slug);

  return (
    <>
      <SourceBanner source={source} />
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
              <Link href={`/cases/${c.slug}`} className="card">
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
