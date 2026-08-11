# ilu-font

Front-end for **ILU** (ilu.ma) — a premium Moroccan beauty brand.

A high-converting, mobile-first, **RTL Arabic** single-page storefront for the
**ILU Acne & Scar Active Recovery Serum**, built with **Next.js (App Router)**,
**Tailwind CSS**, **Framer Motion**, and **Lucide** icons.

## Highlights

- **Brand design system** baked into Tailwind: Creamy `#FAF4EA`, Ink Espresso
  `#2E2622`, Sunset Amber `#E8912D`, Soft Sage `#7A9B8E`, with Cairo / Tajawal /
  Poppins loaded via `next/font`.
- **Interactive hero** — a Day 1 → 14 → 30 timeline slider that morphs raw skin
  texture (active acne → calmed → cleared) as you drag.
- **Frictionless checkout** — a 2-field modal (full name + Moroccan phone with
  live `05/06/07 + 10 digits` validation) with cash-on-delivery.
- **10-second post-checkout upsell** — add a 2nd bottle for +130 MAD (total
  349 MAD), with an exit-safe lead capture that fires the moment the order is
  confirmed via `navigator.sendBeacon`.
- **Thank-you confirmation** with usage recap and a WhatsApp VIP support button.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional: set LEAD_WEBHOOK_URL
npm run dev                  # http://localhost:3000
```

### Production

```bash
npm run build
npm run start
```

## Configuration

| Variable | Purpose |
| --- | --- |
| `LEAD_WEBHOOK_URL` | Server-side destination (e.g. a Google Apps Script Web App) the `/api/lead` route forwards each order to. Leave empty in dev. |
| `LEAD_WEBHOOK_SECRET` | Optional shared secret sent as `x-ilu-signature` so the receiver can verify requests. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number (international, digits only) for the Thank-You VIP button. |

The webhook payload matches the documented Google Sheets contract:

```json
{
  "order_id": "ilu-XXXXXX",
  "timestamp": "ISO_DATE",
  "name": "Customer Name",
  "phone": "06XXXXXXXX",
  "selected_bundle": "1 Bottle (219 MAD) / 2 Bottles (349 MAD)",
  "upsell_taken": "Yes (Added for +130 MAD) / No",
  "total_paid_cod": "219 MAD or 349 MAD"
}
```

## Project structure

```
app/
  layout.tsx        # fonts, RTL <html dir>, metadata
  page.tsx          # renders <Landing/>
  globals.css       # Tailwind + brand base styles
  api/lead/route.ts # server-side webhook forwarder
components/         # NotificationBar, Header, Hero, BuySection, Ingredients,
                    # UsageSafety, CheckoutForm, UpsellOverlay, ThankYou, ...
lib/
  brand.ts          # pricing + product constants
  order.ts          # payload types, order-id, exit-safe sendLead()
  clsx.ts           # tiny className helper
```
