import { NextResponse } from "next/server";
import { store, newId } from "@/lib/store";
import { insertEnquiryNeon } from "@/lib/db-sync";
import { validate, str, stripDangerous, rateLimited, clientKey } from "@/lib/validate";

export async function POST(req: Request) {
  if (rateLimited(`contact:${clientKey(req)}`)) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const kind = str(body.kind) || "general";
  const allowed = ["general", "student", "partnership", "technical", "instructor-application"];
  if (!allowed.includes(kind)) {
    return NextResponse.json({ error: "Unknown enquiry type." }, { status: 400 });
  }

  const { ok, errors } = validate(body, [
    { field: "name", label: "Full name", required: true, min: 2, max: 120 },
    { field: "email", label: "Email", required: true, email: true, max: 254 },
    { field: "subject", label: "Subject", required: true, min: 4, max: 160 },
    { field: "message", label: "Message", required: true, min: 20, max: 4000 },
  ]);

  // organisation is required only for partnership enquiries
  const extra: Record<string, string> = {};
  if (kind === "partnership") {
    const org = str(body.organisation);
    if (org.length < 2) errors.organisation = "Organisation name is required.";
  }
  if (str(body.organisation)) extra.organisation = stripDangerous(str(body.organisation)).slice(0, 160);

  const expertise = str(body.expertise);
  const experience = str(body.experience);
  const portfolio = str(body.portfolio);
  if (kind === "instructor-application") {
    if (expertise.length < 3) errors.expertise = "Tell us your area of expertise.";
    if (portfolio && !/^https?:\/\/\S+\.\S+/.test(portfolio)) errors.portfolio = "Portfolio must be a full URL.";
    if (expertise) extra.expertise = stripDangerous(expertise).slice(0, 300);
    if (experience) extra.experience = stripDangerous(experience).slice(0, 120);
    if (portfolio) extra.portfolio = portfolio.slice(0, 400);
  }

  if (!ok || Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  const record = {
    id: newId("enq"),
    kind: kind as "general" | "student" | "partnership" | "technical" | "instructor-application",
    name: stripDangerous(str(body.name)).slice(0, 120),
    email: str(body.email).toLowerCase(),
    organisation: extra.organisation,
    subject: stripDangerous(str(body.subject)).slice(0, 160),
    message: stripDangerous(str(body.message)).slice(0, 4000),
    meta: Object.keys(extra).length ? extra : undefined,
    status: "new" as const,
    createdAt: new Date().toISOString(),
  };

  store().enquiries.unshift(record);
  await insertEnquiryNeon(record);

  return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
}
