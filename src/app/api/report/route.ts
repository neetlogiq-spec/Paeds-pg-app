import { NextResponse } from "next/server";
import { dataSource, supabase } from "@/lib/data";
import { validateReport } from "@/lib/report";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "The report could not be read." }, { status: 400 });
  }

  const checked = validateReport(body);
  if (!checked.ok) {
    return NextResponse.json({ error: checked.error }, { status: checked.status });
  }
  if (checked.spam) {
    // Pretend it worked so bots don't learn anything.
    return NextResponse.json({ ok: true });
  }

  if (dataSource() !== "supabase") {
    return NextResponse.json(
      { error: "Reports aren't connected in this preview. They work once Supabase is set up." },
      { status: 503 },
    );
  }

  const db = supabase();
  const { data: found, error: findError } = await db
    .from("cases")
    .select("id")
    .eq("slug", checked.caseSlug)
    .maybeSingle();
  if (findError) {
    return NextResponse.json({ error: "The report didn't go through. Please try again." }, { status: 502 });
  }
  if (!found) {
    return NextResponse.json({ error: "That case isn't available." }, { status: 404 });
  }

  const { error } = await db.from("reports").insert({ case_id: found.id, message: checked.message });
  if (error) {
    return NextResponse.json({ error: "The report didn't go through. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
