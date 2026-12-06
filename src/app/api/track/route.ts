import { NextResponse } from "next/server";
import { str } from "@/lib/validate";

/**
 * Page-view beacon. Bounded ring buffer of recent views; the admin dashboard
 * reads it for the "recent activity" panel. No cookies, no identifiers stored.
 */
interface View {
  path: string;
  at: string;
}

const g = globalThis as unknown as { __larc_views?: View[] };
const views = (g.__larc_views ??= []);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return new Response(null, { status: 204 });
  }
  const path = str(body.path).slice(0, 200);
  if (!path) return new Response(null, { status: 204 });

  views.unshift({ path, at: new Date().toISOString() });
  if (views.length > 200) views.length = 200;

  return new Response(null, { status: 204 });
}

export async function GET() {
  return NextResponse.json({ views: views.slice(0, 20) });
}
