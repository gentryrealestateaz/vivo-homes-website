import { NextResponse } from "next/server";
import { site } from "@/lib/site";

const hits = new Map<string, number[]>();

export function clientIp(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "local";
  return req.headers.get("x-real-ip") ?? "local";
}

export function rateLimit(ip: string, limit = 8, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((stamp) => now - stamp < windowMs);
  if (recent.length >= limit) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  return true;
}

export function rejectCrossOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return null;
  const host = req.headers.get("host");
  try {
    if (!host || new URL(origin).host !== host) {
      return NextResponse.json(
        { ok: false, message: "This form only accepts submissions from this site." },
        { status: 403 },
      );
    }
  } catch {
    return NextResponse.json({ ok: false, message: "Bad origin." }, { status: 400 });
  }
  return null;
}

export function toStringRecord(input: unknown) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return {};
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(input)) {
    if (typeof value === "string") out[key] = value;
    else if (typeof value === "number" && Number.isFinite(value)) out[key] = String(value);
  }
  return out;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function htmlPage(title: string, body: string, status = 200) {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)} | Vivo Homes</title>
  <style>
    body { margin: 0; background: #f6f7f2; color: #181a1b; font-family: Georgia, sans-serif; }
    main { max-width: 38rem; margin: 0 auto; padding: 3rem 1.25rem; }
    a { color: #1f5c59; }
    .broker { margin-top: 2rem; font-family: sans-serif; font-size: 0.95rem; }
  </style>
</head>
<body>
  <main>
    ${body}
    <p class="broker">Joshua Stokes, PLLC · ADRE #SA714332000 · Brokered by Gentry Real Estate<br />
    ${escapeHtml(site.addressFull)}<br />
    <a href="${site.smsHref}">Text ${escapeHtml(site.phoneCompact)}</a> · text gets the fastest response ·
    <a href="${site.telHref}">Call ${escapeHtml(site.phoneDisplay)}</a> ·
    <a href="${site.emailHref}">${escapeHtml(site.email)}</a></p>
  </main>
</body>
</html>`;
  return new Response(html, {
    status,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

export function validationHtml(errors: Record<string, string>, backHref: string) {
  const items = Object.values(errors)
    .map((error) => `<li>${escapeHtml(error)}</li>`)
    .join("");
  return htmlPage(
    "Please correct the form",
    `<h1>Please correct the form</h1><ul>${items}</ul><p><a href="${escapeHtml(backHref)}">Back to the form</a></p>`,
    400,
  );
}

export async function readPayload(req: Request) {
  const contentType = req.headers.get("content-type") ?? "";
  const json = contentType.includes("application/json");
  try {
    if (json) {
      const text = await req.text();
      if (text.length > 20_000) {
        return {
          ok: false as const,
          response: NextResponse.json(
            { ok: false, message: "That submission is too large." },
            { status: 413 },
          ),
        };
      }
      return { ok: true as const, data: toStringRecord(JSON.parse(text) as unknown), json: true };
    }
    const form = await req.formData();
    const data: Record<string, string> = {};
    for (const [key, value] of form.entries()) {
      if (typeof value === "string") data[key] = value;
    }
    const size = Object.values(data).join("").length;
    if (size > 20_000) {
      return { ok: false as const, response: validationHtml({ form: "That submission is too large." }, "/") };
    }
    return { ok: true as const, data, json: false };
  } catch {
    const message = "We could not read that form.";
    if (json) {
      return {
        ok: false as const,
        response: NextResponse.json({ ok: false, message }, { status: 400 }),
      };
    }
    return { ok: false as const, response: htmlPage("Form error", `<h1>${message}</h1>`, 400) };
  }
}

export function referenceFromId(id: string) {
  return `VH-${id.replace(/-/g, "").slice(0, 8).toUpperCase()}`;
}

export function contactPayload() {
  return {
    smsHref: site.smsHref,
    telHref: site.telHref,
    email: site.email,
    emailHref: site.emailHref,
    phoneDisplay: site.phoneDisplay,
    phoneCompact: site.phoneCompact,
    address: site.addressFull,
    broker: site.broker,
    license: site.licenseLabel,
    licensee: site.licensee,
    fastest: "Text gets the fastest response.",
  };
}
