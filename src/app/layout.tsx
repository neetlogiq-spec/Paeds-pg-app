import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Paeds PG", template: "%s · Paeds PG" },
  description: "Free practice cases for paediatric postgraduate residents: blood gases, X-rays and ECGs.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#121417" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <header className="site-header">
          <Link href="/" className="brand">
            Paeds PG
          </Link>
          <nav>
            <Link href="/calculators">Calculators</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <main className="page">{children}</main>
        <footer className="site-footer">
          <p>
            A free teaching tool for residents. It does not replace clinical judgement, your seniors or
            your unit protocol.
          </p>
        </footer>
      </body>
    </html>
  );
}
