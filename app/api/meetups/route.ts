import { NextResponse } from "next/server";
import {
  clientIp,
  contactPayload,
  htmlPage,
  rateLimit,
  readPayload,
  referenceFromId,
  rejectCrossOrigin,
  validationHtml,
} from "@/lib/http";
import { appendRecord } from "@/lib/store";
import { honeypotTripped, parseMeetup } from "@/lib/validate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const tooMany =
  "Too many submissions. Text Josh at (602) 557-4479. Text gets the fastest response.";
const saveFailed =
  "We could not save that. Text Josh at (602) 557-4479. Text gets the fastest response.";

export async function POST(req: Request) {
  const wantsJson = (req.headers.get("content-type") ?? "").includes("application/json");
  const blocked = rejectCrossOrigin(req);
  if (blocked) return blocked;

  if (!rateLimit(clientIp(req), 20)) {
    if (!wantsJson) return htmlPage("Slow down", `<h1>${tooMany}</h1>`, 429);
    return NextResponse.json({ ok: false, message: tooMany }, { status: 429 });
  }

  const payload = await readPayload(req);
  if (!payload.ok) return payload.response;

  if (honeypotTripped(payload.data)) {
    const reference = referenceFromId(crypto.randomUUID());
    if (!payload.json) {
      return NextResponse.redirect(
        new URL(`/?submitted=meetup&ref=${reference}#meetups`, req.url),
        303,
      );
    }
    return NextResponse.json({ ok: true, reference, contact: contactPayload() });
  }

  const parsed = parseMeetup(payload.data);
  if (!parsed.ok) {
    if (!payload.json) return validationHtml(parsed.errors, "/#meetups");
    return NextResponse.json(
      { ok: false, message: "Please correct the highlighted fields.", errors: parsed.errors },
      { status: 400 },
    );
  }

  const id = crypto.randomUUID();
  const reference = referenceFromId(id);
  try {
    await appendRecord("meetups.json", {
      id,
      reference,
      createdAt: new Date().toISOString(),
      ...parsed.value,
    });
  } catch {
    console.error("Failed to store meetup RSVP");
    if (!payload.json) return htmlPage("Try a text instead", `<h1>${saveFailed}</h1>`, 500);
    return NextResponse.json({ ok: false, message: saveFailed }, { status: 500 });
  }

  if (!payload.json) {
    return NextResponse.redirect(
      new URL(`/?submitted=meetup&ref=${reference}#meetups`, req.url),
      303,
    );
  }

  return NextResponse.json({ ok: true, id, reference, contact: contactPayload() });
}
