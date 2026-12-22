import type { Metadata } from "next";
import { Suspense } from "react";
import { CaseBrowser } from "@/components/CaseBrowser";

export const metadata: Metadata = { title: "Cases" };

export default function CasesPage() {
  return (
    <div className="page">
      <Suspense>
        <CaseBrowser />
      </Suspense>
    </div>
  );
}
