import { NextResponse } from "next/server";
import { listLeads, runtimeEnv } from "@/lib/leads";

export async function GET(request: Request) {
  const env = await runtimeEnv();

  if (!env.ADMIN_KEY) {
    return NextResponse.json(
      { error: "Admin access is not configured." },
      { status: 503 },
    );
  }

  const headerKey = request.headers.get("x-admin-key") ?? "";
  if (headerKey !== env.ADMIN_KEY) {
    return NextResponse.json({ error: "Not authorised." }, { status: 401 });
  }

  if (!env.DB) {
    return NextResponse.json(
      { error: "Database is not available." },
      { status: 503 },
    );
  }

  const leads = await listLeads(env.DB);
  return NextResponse.json(
    { leads },
    { headers: { "Cache-Control": "no-store" } },
  );
}
