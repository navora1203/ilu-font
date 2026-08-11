import { NextResponse } from "next/server";

export const runtime = "nodejs";
// Never cache — every request is a distinct lead.
export const dynamic = "force-dynamic";

interface IncomingPayload {
  order_id?: unknown;
  name?: unknown;
  phone?: unknown;
}

/**
 * POST /api/lead
 *
 * Receives an order/lead payload from the storefront and forwards it to the
 * configured `LEAD_WEBHOOK_URL` (e.g. a Google Apps Script Web App writing to a
 * Sheet). The webhook URL and optional signing secret live only on the server,
 * so they are never shipped to the browser.
 *
 * If no webhook is configured (typical in local dev) the route still returns
 * `200 { ok: true, forwarded: false }` so the checkout UX is never blocked.
 */
export async function POST(request: Request) {
  let payload: IncomingPayload;

  try {
    payload = (await request.json()) as IncomingPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "invalid_json" },
      { status: 400 },
    );
  }

  // Minimal boundary validation — we only trust what looks like a lead.
  if (typeof payload.name !== "string" || typeof payload.phone !== "string") {
    return NextResponse.json(
      { ok: false, error: "missing_fields" },
      { status: 422 },
    );
  }

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (!webhookUrl) {
    // No destination configured — accept the lead but skip forwarding.
    return NextResponse.json({ ok: true, forwarded: false });
  }

  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (process.env.LEAD_WEBHOOK_SECRET) {
      headers["x-ilu-signature"] = process.env.LEAD_WEBHOOK_SECRET;
    }

    await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });

    return NextResponse.json({ ok: true, forwarded: true });
  } catch {
    // Forwarding failed, but we don't want the client to retry-loop; the lead
    // is best-effort and the storefront has already moved on.
    return NextResponse.json({ ok: true, forwarded: false }, { status: 202 });
  }
}
