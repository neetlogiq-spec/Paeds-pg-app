import type { Metadata, Viewport } from "next";
import "@fontsource-variable/atkinson-hyperlegible-next";
import "@fontsource-variable/atkinson-hyperlegible-mono";
import "./globals.css";
import { Header } from "@/components/Nav";
import { Offline } from "@/components/Offline";
import { LibraryProvider } from "@/lib/library";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: { default: "Paeds PG", template: "%s · Paeds PG" },
  description: "Free practice cases for paediatric postgraduate residents: blood gases, X-rays and ECGs.",
  robots: { index: false, follow: false },
  manifest: `${BASE}/manifest.webmanifest`,
  icons: { icon: `${BASE}/icons/icon.svg`, apple: `${BASE}/icons/icon-180.png` },
  appleWebApp: { capable: true, title: "Paeds PG" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1216" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <LibraryProvider>
          <Header />
          <main id="main">{children}</main>
        </LibraryProvider>
        <footer className="site-footer">
          <p>
            A free teaching tool for residents. It does not replace clinical judgement, your seniors or your unit
            protocol. <a href={`${BASE}/about/`}>About and sources</a>
          </p>
        </footer>
        <Offline />
      </body>
    </html>
  );
}
