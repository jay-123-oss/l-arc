import { NextResponse } from "next/server";
import { store, newId, getEventBySlug } from "@/lib/store";
import { insertRegistrationNeon } from "@/lib/db-sync";
import { validate, str, stripDangerous, rateLimited, clientKey } from "@/lib/validate";

export async function POST(req: Request) {
  if (rateLimited(`register:${clientKey(req)}`)) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const slug = str(body.eventSlug);
  const event = getEventBySlug(slug);
  if (!event || event.status === "draft") {
    return NextResponse.json({ error: "Event not found." }, { status: 404 });
  }

  if (new Date(event.registrationDeadline).getTime() < Date.now()) {
    return NextResponse.json(
      { error: "Registration for this event has closed." },
      { status: 409 },
    );
  }

  const { ok, errors } = validate(body, [
    { field: "name", label: "Full name", required: true, min: 2, max: 120 },
    { field: "email", label: "Email", required: true, email: true, max: 254 },
  ]);

  if (event.teamBased && str(body.teamName).length < 2) {
    errors.teamName = "Team name is required for this event.";
  }

  if (!ok || Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  const email = str(body.email).toLowerCase();
  const already = store().registrations.some((r) => r.eventId === event.id && r.email.toLowerCase() === email);
  if (already) {
    return NextResponse.json({ errors: { email: "This email is already registered for this event." } }, { status: 409 });
  }

  if (event.seats) {
    const taken = store().registrations.filter((r) => r.eventId === event.id).length;
    if (taken >= event.seats) {
      return NextResponse.json({ error: "This event is full." }, { status: 409 });
    }
  }

  const record = {
    id: newId("reg"),
    eventId: event.id,
    name: stripDangerous(str(body.name)).slice(0, 120),
    email,
    teamName: str(body.teamName) ? stripDangerous(str(body.teamName)).slice(0, 80) : undefined,
    organisation: str(body.organisation) ? stripDangerous(str(body.organisation)).slice(0, 160) : undefined,
    createdAt: new Date().toISOString(),
  };
  store().registrations.push(record);
  await insertRegistrationNeon(record);

  return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
}
