// One source of truth for what every product costs.
//
// Why this file exists (2026-12): the site and Stripe had drifted apart on 21
// of 33 products. The catalogue advertised a five-page website at $599 while
// Stripe charged $1,197, a logo at $299 while Stripe charged $597, and a Google
// Business Profile at $149 while Stripe charged $297. In the other direction it
// advertised resume writing at $249 and charged $149. Customers saw one number
// at the card and a different one at checkout.
//
// Every amount below was read from the live Stripe account (acct_1Tf2IsJS6gY9XerP,
// livemode) on 2026-12-07 and is in cents, exactly as Stripe stores it. The
// Stripe price ID sits next to each one so the two can be re-checked.
//
// RULE: never type a price into a component. Import `priceLabel` and use it.
// If a price should change, change it in Stripe, then change it here, then run
// `npm run test:pricing`.

export type Cadence = "once" | "month";

export type ProductPrice = {
  /** amount in cents, as Stripe stores it */
  cents: number;
  cadence: Cadence;
  /** live Stripe price ID this was read from */
  stripePriceId: string;
};

export const PRICING: Record<string, ProductPrice> = {
  // ── Flagship ────────────────────────────────────────────────────────────
  // Renamed from "The 2K Special" and raised $2,350 -> $2,550 on 2026-12-07 at
  // Unico's instruction. The name no longer carries the number, so the next
  // change is a one-line edit here instead of a rename across 17 files.
  // Stripe product prod_Ufxu6ckzGmlwhD was renamed and its default price moved
  // to the new one; the old $2,350 price is left active but unreferenced.
  "launch-special":         { cents: 255000, cadence: "once",  stripePriceId: "price_1Uk2SSJS6gY9XerPH81dwnkP" },

  // ── Business launch, à la carte ─────────────────────────────────────────
  "llc-formation":          { cents:  64900, cadence: "once",  stripePriceId: "price_1TgcFUJS6gY9XerPkRbsMxwI" },
  "ein-only":               { cents:  14900, cadence: "once",  stripePriceId: "price_1TgcFVJS6gY9XerP7Uz7Rs64" },
  "logo-brand-kit":         { cents:  59700, cadence: "once",  stripePriceId: "price_1TgcLeJS6gY9XerPRahFi4Xy" },
  "google-business":        { cents:  29700, cadence: "once",  stripePriceId: "price_1TgcLfJS6gY9XerP5rsiTwI5" },
  "social-media-setup":     { cents:  39700, cadence: "once",  stripePriceId: "price_1TgcLfJS6gY9XerPabWY1lKo" },
  "strategy-session":       { cents:  29700, cadence: "once",  stripePriceId: "price_1TgcLeJS6gY9XerPyeTGFkVp" },
  "consulting-retainer":    { cents:  79700, cadence: "month", stripePriceId: "price_1TgcLfJS6gY9XerPXfYdgh3w" },

  // ── Websites ────────────────────────────────────────────────────────────
  "website-starter":        { cents:  49900, cadence: "once",  stripePriceId: "price_1Tgc42JS6gY9XerPCEsJuOu1" },
  "landing-page":           { cents:  59700, cadence: "once",  stripePriceId: "price_1TgcLgJS6gY9XerPUEPsyKMr" },
  "website-5-pages":        { cents: 119700, cadence: "once",  stripePriceId: "price_1TgcLgJS6gY9XerPD7maOvFh" },
  "website-10-pages":       { cents: 199700, cadence: "once",  stripePriceId: "price_1TgcLhJS6gY9XerP3sIIs68S" },
  "ecommerce-website":      { cents: 299700, cadence: "once",  stripePriceId: "price_1TgcLhJS6gY9XerPz59ZRs17" },
  "website-redesign":       { cents: 119700, cadence: "once",  stripePriceId: "price_1TgcLiJS6gY9XerPiVORxcm1" },
  "website-copywriting":    { cents: 149700, cadence: "once",  stripePriceId: "price_1TgcLiJS6gY9XerPbedzS8wO" },
  "website-seo":            { cents: 119700, cadence: "once",  stripePriceId: "price_1TgcLiJS6gY9XerPxpehIOXg" },
  "full-digital-package":   { cents: 349700, cadence: "once",  stripePriceId: "price_1TgcLjJS6gY9XerPH9D0qqGU" },
  "unicoos-website-bundle": { cents: 249700, cadence: "once",  stripePriceId: "price_1TgcLjJS6gY9XerPCtfvNBP0" },

  // ── Hosting ─────────────────────────────────────────────────────────────
  "website-hosting":        { cents:  14700, cadence: "month", stripePriceId: "price_1TgcLlJS6gY9XerPNCwtZxf2" },
  "pro-hosting":            { cents:  19700, cadence: "month", stripePriceId: "price_1Tgc9MJS6gY9XerPg4gKEEYB" },
  "ecommerce-hosting":      { cents:  24700, cadence: "month", stripePriceId: "price_1Tgc9MJS6gY9XerPffUBXd5Y" },
  "website-care":           { cents:   9700, cadence: "month", stripePriceId: "price_1Tgc9NJS6gY9XerP3gGlWRRn" },

  // ── UnicoCare (required after the free first month) ──────────────────────
  "unicocare-essential":    { cents:   9900, cadence: "month", stripePriceId: "price_1TlXt2JS6gY9XerPydmDx2FN" },
  "unicocare-visible":      { cents:  19900, cadence: "month", stripePriceId: "price_1TlXt3JS6gY9XerPpRIjwsIa" },
  "unicocare-ai":           { cents:  29900, cadence: "month", stripePriceId: "price_1TlXt3JS6gY9XerPy8EoLo1E" },
  "unicocare-pro":          { cents:  49900, cadence: "month", stripePriceId: "price_1TlXt4JS6gY9XerPD2OQOZLN" },

  // ── Career & documents ──────────────────────────────────────────────────
  "career-bundle":          { cents:  49700, cadence: "once",  stripePriceId: "price_1TgcLkJS6gY9XerPcJg8TiGm" },
  "resume-writing":         { cents:  14900, cadence: "once",  stripePriceId: "price_1Tgc77JS6gY9XerPwg3rgHvq" },
  "cover-letter":           { cents:   7900, cadence: "once",  stripePriceId: "price_1Tgc77JS6gY9XerPSNEwvLXM" },
  "resume-cover-bundle":    { cents:  19900, cadence: "once",  stripePriceId: "price_1Tgc77JS6gY9XerP02mVtIdq" },
  "linkedin-optimization":  { cents:  12900, cadence: "once",  stripePriceId: "price_1Tgc78JS6gY9XerPydNzWEHL" },
  "thank-you-letter":       { cents:   7900, cadence: "once",  stripePriceId: "price_1TgcLkJS6gY9XerPCEFGrhBz" },
  "bio-writing":            { cents:   9900, cadence: "once",  stripePriceId: "price_1Tgc79JS6gY9XerPAsjeR928" },
  "reference-letter":       { cents:   9700, cadence: "once",  stripePriceId: "price_1TgcLlJS6gY9XerPXqiEiwpp" },
  "resume-review":          { cents:   9700, cadence: "once",  stripePriceId: "price_1TgcLkJS6gY9XerPEQTJrK7O" },
};

/** "$1,197" or "$99/mo". Throws on an unknown key so a typo fails the build. */
export function priceLabel(key: string): string {
  const p = PRICING[key];
  if (!p) throw new Error(`priceLabel: no price for "${key}". Add it to lib/pricing.ts.`);
  const dollars = p.cents / 100;
  const text = "$" + dollars.toLocaleString("en-US", {
    minimumFractionDigits: dollars % 1 ? 2 : 0,
    maximumFractionDigits: 2,
  });
  return p.cadence === "month" ? `${text}/mo` : text;
}

/** Bare amount, no cadence suffix — for cards that render "/mo" themselves. */
export function priceAmount(key: string): string {
  return priceLabel(key).replace("/mo", "");
}
