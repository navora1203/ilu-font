import { OFFER } from "./brand";

/** The two customer-facing bundle states. */
export type Bundle = "single" | "double";

/** Lead information collected in the 2-field checkout form. */
export interface Lead {
  name: string;
  phone: string;
}

/**
 * The exact payload shape expected by the Google Sheets / webhook receiver.
 * Mirrors the contract documented in the task spec so a downstream Apps Script
 * can append a row without any transformation.
 */
export interface OrderPayload {
  order_id: string;
  timestamp: string;
  name: string;
  phone: string;
  selected_bundle: string;
  upsell_taken: string;
  total_paid_cod: string;
}

const BUNDLE_LABEL: Record<Bundle, string> = {
  single: `1 Bottle (${OFFER.singlePrice} ${OFFER.currencyLatin})`,
  double: `2 Bottles (${OFFER.bundlePrice} ${OFFER.currencyLatin})`,
};

/** Generate a short, human-readable order id, e.g. `ilu-8F3K9Q`. */
export function generateOrderId(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no ambiguous chars
  let suffix = "";
  for (let i = 0; i < 6; i += 1) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `ilu-${suffix}`;
}

/** Total price (in MAD, as a number) for a given bundle. */
export function bundleTotal(bundle: Bundle): number {
  return bundle === "double" ? OFFER.bundlePrice : OFFER.singlePrice;
}

/**
 * Build the webhook payload for a lead + chosen bundle. `upgraded` reflects
 * whether the customer accepted the post-checkout upsell.
 */
export function buildPayload(
  orderId: string,
  lead: Lead,
  bundle: Bundle,
): OrderPayload {
  return {
    order_id: orderId,
    timestamp: new Date().toISOString(),
    name: lead.name.trim(),
    phone: lead.phone.trim(),
    selected_bundle: BUNDLE_LABEL[bundle],
    upsell_taken:
      bundle === "double" ? `Yes (Added for +${OFFER.upsellAddOn} MAD)` : "No",
    total_paid_cod: `${bundleTotal(bundle)} ${OFFER.currencyLatin}`,
  };
}

/**
 * Best-effort, exit-safe delivery of a payload to our capture endpoint.
 *
 * We prefer `navigator.sendBeacon` so the request survives the browser being
 * closed the instant after the customer taps "confirm" — exactly the moment we
 * most want the lead. When beacon isn't available we fall back to a
 * `keepalive` fetch.
 */
export function sendLead(payload: OrderPayload): void {
  if (typeof window === "undefined") return;

  const body = JSON.stringify(payload);

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: "application/json" });
      const ok = navigator.sendBeacon("/api/lead", blob);
      if (ok) return;
    }
  } catch {
    // fall through to fetch
  }

  void fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {
    /* swallow — capture is best-effort and must never block the UI */
  });
}
