// Guards the thing that broke in December 2026: the site advertising one price
// and Stripe charging another. Run with `npm run test:pricing`.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const pricing = readFileSync("lib/pricing.ts", "utf8");
const route = readFileSync("app/api/checkout/route.ts", "utf8");
const catalog = readFileSync("app/components/ServicesCatalog.tsx", "utf8");

// key -> stripePriceId, from lib/pricing.ts
const table = {};
for (const m of pricing.matchAll(/"([a-z0-9-]+)":\s*\{ cents:\s*(\d+),\s*cadence:\s*"(once|month)",\s*stripePriceId:\s*"(price_[A-Za-z0-9]+)"/g)) {
  table[m[1]] = { cents: Number(m[2]), cadence: m[3], id: m[4] };
}
assert.ok(Object.keys(table).length > 25, "pricing table looks empty");

// key -> price IDs actually charged, from the checkout route
const charged = {};
for (const m of route.matchAll(/"([a-z0-9-]+)":\s*\{\s*mode:\s*"(\w+)",\s*line_items:\s*\[(.*?)\]\s*\}/gs)) {
  charged[m[1]] = [...m[3].matchAll(/price:\s*"(price_[A-Za-z0-9]+)"/g)].map(x => x[1]);
}

let checked = 0;
for (const [key, entry] of Object.entries(table)) {
  const ids = charged[key];
  if (!ids) continue; // table may describe things the route does not sell directly
  assert.equal(ids.length, 1, `${key}: expected one Stripe price, got ${ids.length}`);
  assert.equal(ids[0], entry.id,
    `${key}: lib/pricing.ts says ${entry.id} but checkout charges ${ids[0]}`);
  checked++;
}
assert.ok(checked > 25, `only ${checked} keys cross-checked`);

// Quote-request cards: these two send the visitor to an order page that asks
// us to scope the build, instead of charging a Stripe price. Their figures are
// quotes, so they are allowed to be literals. Everything that actually charges
// a card must come from lib/pricing.ts.
const QUOTE_ONLY = new Set(["lite-website-app", "custom-website-app"]);
for (const key of QUOTE_ONLY) {
  assert.ok(!charged[key],
    `${key} is in QUOTE_ONLY but the checkout route now sells it; move it into lib/pricing.ts`);
}

// no hand-typed dollar amount may sit next to a product key in the catalogue
const hardcoded = [...catalog.matchAll(/product: "([a-z0-9-]+)",[^\n]*?price:\s*"(\$[^"]+)"/g)]
  .filter(m => !QUOTE_ONLY.has(m[1]))
  .map(m => `${m[1]} = ${m[2]}`);
assert.deepEqual(hardcoded, [],
  `catalogue has hand-typed prices; use priceLabel() instead:\n  ${hardcoded.join("\n  ")}`);

// Legacy slugs must charge the same price as the slug that replaced them, so a
// stale link never checks out at a retired price.
const ALIASES = { "2k-special": "launch-special" };
for (const [oldKey, newKey] of Object.entries(ALIASES)) {
  if (!charged[oldKey]) continue;
  assert.deepEqual(charged[oldKey], charged[newKey],
    `legacy slug "${oldKey}" charges ${charged[oldKey]} but "${newKey}" charges ${charged[newKey]}`);
}

console.log(`pricing OK — ${checked} products agree with the checkout route, no hand-typed prices`);
