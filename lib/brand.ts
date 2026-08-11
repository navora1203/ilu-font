/**
 * Central source of truth for pricing and offer copy. Keeping the numbers in
 * one place means the hero, buy section and upsell can never drift apart.
 */
export const OFFER = {
  currency: "درهم",
  currencyLatin: "MAD",
  /** Single bottle "Starter Pack". */
  singlePrice: 219,
  /** Price to add a 2nd bottle in the post-checkout 1-click upsell. */
  upsellAddOn: 130,
  /** Hero offer total once the upsell is taken (219 + 130). */
  bundlePrice: 349,
  /** Anchor price we strike through to show the saving on the bundle. */
  bundleAnchor: 438,
  /** Seconds the post-checkout upsell stays available. */
  upsellCountdownSeconds: 10,
} as const;

export const PRODUCT = {
  name: "ILU Active Recovery Serum",
  nameAr: "سيروم إيلو الفعّال لعلاج الحبوب والآثار",
  volume: "30ml",
  madeIn: "المغرب",
  ph: 5,
} as const;

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2126XXXXXXXX";
