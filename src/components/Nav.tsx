"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLibrary } from "@/lib/library";
import { useProgress } from "@/lib/store";

const ICON = {
  home: "M4 11 12 4l8 7v9h-5v-6H9v6H4z",
  cases: "M5 4h14v16H5zM8.5 8.5h7M8.5 12h7M8.5 15.5h4",
  drill: "M9 3h6M10 3v6l-5 9.5A1.7 1.7 0 0 0 6.5 21h11a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9",
  exam: "M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4.5l3 2M9.5 2.5h5",
  reference: "M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14",
};

const LINKS: { href: string; label: string; icon: keyof typeof ICON; also: string[] }[] = [
  { href: "/", label: "Home", icon: "home", also: [] },
  { href: "/cases", label: "Cases", icon: "cases", also: ["/case", "/module"] },
  { href: "/drill", label: "Drill", icon: "drill", also: ["/ecg-drill"] },
  { href: "/exam", label: "Exam", icon: "exam", also: [] },
  { href: "/reference", label: "Reference", icon: "reference", also: ["/calculators", "/gas-guide", "/ecg-guide", "/xray-guide"] },
];

export function Header() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const library = useLibrary();
  const progress = useProgress();
  const total = library.status === "ready" ? library.cases.length : 0;
  const done = library.status === "ready" ? library.cases.filter((c) => (progress.cases[c.slug]?.runs ?? 0) > 0).length : 0;
  return (
    <header className="site-header">
      <Link href="/" className="brand">
        Paeds PG
      </Link>
      <nav className="nav" aria-label="Main">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} aria-current={path === l.href || l.also.includes(path) ? "page" : undefined}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
              <path d={ICON[l.icon]} />
            </svg>
            {l.label}
          </Link>
        ))}
      </nav>
      <Link href="/progress" className="header-progress">
        {total ? `${done} of ${total} done` : "Progress"}
      </Link>
    </header>
  );
}
