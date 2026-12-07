// Run: npm run test:notify-unicoos   (node --experimental-strip-types) — Fable, 2026-09-30
// The waitlist → UnicoOS hand-off: off unless both env vars are set, https
// only, only products + emails UnicoOS accepts, never throws, gives up fast.
import { unicoosLeadsUrl, unicoosLeadBody, notifyUnicoOS, TIMEOUT_MS } from "../lib/notify-unicoos.ts";

let fails = 0;
const ok = (name, cond) => { if (!cond) { fails++; console.log(`FAIL ${name}`); } else console.log(`ok   ${name}`); };
const ON = { UNICOOS_LEADS_ENABLED: "1", UNICOOS_URL: "https://unicoos.app" };

// ── The switch ──────────────────────────────────────────────────────────
ok("off by default (no env)", unicoosLeadsUrl({}) === null);
ok("URL alone does nothing", unicoosLeadsUrl({ UNICOOS_URL: "https://unicoos.app" }) === null);
ok("flag alone does nothing", unicoosLeadsUrl({ UNICOOS_LEADS_ENABLED: "1" }) === null);
ok("flag must be exactly '1'", unicoosLeadsUrl({ ...ON, UNICOOS_LEADS_ENABLED: "true" }) === null);
ok("on → <origin>/api/leads", unicoosLeadsUrl(ON) === "https://unicoos.app/api/leads");
ok("a path or trailing slash in UNICOOS_URL is ignored", unicoosLeadsUrl({ ...ON, UNICOOS_URL: "https://unicoos.app/some/path/" }) === "https://unicoos.app/api/leads");
ok("plain http refused", unicoosLeadsUrl({ ...ON, UNICOOS_URL: "http://unicoos.app" }) === null);
ok("http://localhost allowed for development", unicoosLeadsUrl({ ...ON, UNICOOS_URL: "http://localhost:3000" }) === "http://localhost:3000/api/leads");
ok("garbage URL refused", unicoosLeadsUrl({ ...ON, UNICOOS_URL: "not a url" }) === null);

// ── What gets sent ─────────────────────────────────────────────────────
const b = unicoosLeadBody({ product: "unicojam", email: "  fan@example.com ", name: "Ana", useCase: "Use case: church", source: "unicojam-waitlist" });
ok("body: product, trimmed email, name, use case, tagged source", JSON.stringify(b) === JSON.stringify({ product: "unicojam", email: "fan@example.com", name: "Ana", useCase: "Use case: church", source: "e1unico-site:unicojam-waitlist" }));
ok("body: no name → the name key is left out (UnicoOS derives one)", !("name" in unicoosLeadBody({ product: "unicotube", email: "a@b.co" })));
ok("body: empty use case is left out", !("useCase" in unicoosLeadBody({ product: "unicotube", email: "a@b.co", useCase: "   " })));
ok("body: a phone number as the 'email' (Ask Unico) → nothing sent", unicoosLeadBody({ product: "askunico", email: "281-555-0100" }) === null);
ok("body: unknown product → nothing sent", unicoosLeadBody({ product: "unicoguard", email: "a@b.co" }) === null);
ok("body: long fields are capped", unicoosLeadBody({ product: "askunico", email: "a@b.co", name: "x".repeat(500), useCase: "y".repeat(5000) }).name.length === 120);
ok("body: nothing but these keys ever leaves the site", Object.keys(unicoosLeadBody({ product: "askunico", email: "a@b.co", name: "N", useCase: "U", source: "S", phone: "1", transcript: "t" })).sort().join() === "email,name,product,source,useCase");

// ── Sending ────────────────────────────────────────────────────────────
const calls = [];
const fakeFetch = (status) => async (url, init) => { calls.push({ url, init }); return { ok: status >= 200 && status < 300, status }; };
calls.length = 0;
ok("off → false and no request", (await notifyUnicoOS({ product: "unicojam", email: "a@b.co" }, {}, fakeFetch(200))) === false && calls.length === 0);
ok("invalid lead → false and no request", (await notifyUnicoOS({ product: "unicojam", email: "nope" }, ON, fakeFetch(200))) === false && calls.length === 0);
ok("on + valid → true on 200", (await notifyUnicoOS({ product: "unicojam", email: "a@b.co" }, ON, fakeFetch(200))) === true);
const sent = calls.at(-1);
ok("POST JSON to /api/leads with an abort signal", sent.url === "https://unicoos.app/api/leads" && sent.init.method === "POST" && sent.init.headers["Content-Type"] === "application/json" && !!sent.init.signal && JSON.parse(sent.init.body).product === "unicojam");
ok("UnicoOS 400/500 → false", (await notifyUnicoOS({ product: "unicojam", email: "a@b.co" }, ON, fakeFetch(500))) === false);
ok("network error → false, never throws", (await notifyUnicoOS({ product: "unicojam", email: "a@b.co" }, ON, async () => { throw new Error("down"); })) === false);
const hang = (url, init) => new Promise((_, reject) => init.signal.addEventListener("abort", () => reject(new Error("aborted"))));
const t0 = Date.now();
const slow = await notifyUnicoOS({ product: "unicojam", email: "a@b.co" }, ON, hang);
const took = Date.now() - t0;
ok(`a hanging UnicoOS gives up after ~${TIMEOUT_MS}ms and returns false`, slow === false && took >= TIMEOUT_MS - 50 && took < TIMEOUT_MS + 1500);

// ── E1Unico.com events → the CRM board (2026-12-07) ──────────────────────
{
  const { e1unicoEventBody, e1unicoSyncSecret, dollarsFrom, notifyUnicoOSEvent, looksLikeEmail } = await import("../lib/notify-unicoos.ts");
  const SECRET = "s3cret-s3cret-s3cret-1234";
  const ON2 = { ...ON, E1UNICO_SYNC_SECRET: SECRET };

  ok("secret: missing or short → null; long enough → trimmed", e1unicoSyncSecret({}) === null && e1unicoSyncSecret({ E1UNICO_SYNC_SECRET: "short" }) === null && e1unicoSyncSecret({ E1UNICO_SYNC_SECRET: ` ${SECRET}\n` }) === SECRET);
  ok("dollarsFrom: '$2,550' → 2550, '$99/mo' → 99, 149.5 → 149.5", dollarsFrom("$2,550") === 2550 && dollarsFrom("$99/mo") === 99 && dollarsFrom(149.5) === 149.5);
  ok("dollarsFrom: junk, zero, negative, huge → 0", [undefined, null, "", "free", 0, -5, 1e9, NaN, {}].every((v) => dollarsFrom(v) === 0));
  ok("looksLikeEmail", looksLikeEmail(" a@b.co ") && !looksLikeEmail("361-555-0100") && !looksLikeEmail(undefined));

  const lead = e1unicoEventBody({ product: "e1unico", name: "Maria", phone: "(361) 555-0100", interest: "Call back", details: "Weekday evening", source: "homepage-callback" }, false);
  ok("call-back with only a phone is sent, no secret needed", JSON.stringify(lead) === JSON.stringify({ product: "e1unico", phone: "(361) 555-0100", name: "Maria", interest: "Call back", useCase: "Weekday evening", source: "e1unico-site:homepage-callback" }));
  ok("a lead with neither an email nor a ten-digit phone → nothing sent", e1unicoEventBody({ product: "e1unico", name: "X", phone: "555-0100" }, true) === null && e1unicoEventBody({ product: "e1unico", email: "nope" }, true) === null);
  ok("a plain lead never carries a value without the secret", !("value" in e1unicoEventBody({ product: "e1unico", email: "a@b.co", value: 500 }, false)));
  ok("an order without the secret → nothing sent", e1unicoEventBody({ product: "e1unico-order", email: "a@b.co", phone: "3615550100" }, false) === null);
  ok("a sale without the secret → nothing sent", e1unicoEventBody({ product: "e1unico-sale", email: "a@b.co", value: 2550 }, false) === null);
  const sale = e1unicoEventBody({ product: "e1unico-sale", name: "Maria Lopez", email: "m@example.com", interest: "launch-special", value: 2550, ref: "cs_live_a1B2c3D4", source: "checkout" }, true);
  ok("a sale with the secret: amount, ref and tagged source", sale.value === 2550 && sale.ref === "cs_live_a1B2c3D4" && sale.source === "e1unico-site:checkout" && sale.email === "m@example.com" && !("phone" in sale));
  ok("a bad ref is dropped, not sent", !("ref" in e1unicoEventBody({ product: "e1unico-sale", email: "a@b.co", ref: "has space" }, true)));
  ok("unknown product → nothing sent", e1unicoEventBody({ product: "unicojam", email: "a@b.co" }, true) === null);
  ok("long fields are capped", e1unicoEventBody({ product: "e1unico", email: "a@b.co", name: "x".repeat(500), details: "y".repeat(5000) }, false).useCase.length === 1000);

  const { productTitle } = await import("../lib/notify-unicoos.ts");
  ok("productTitle: slugs read like names", productTitle("launch-special") === "Launch Special" && productTitle("llc-formation") === "LLC Formation" && productTitle("unicocare-essential") === "UnicoCare Essential" && productTitle("custom-unicoos") === "Custom UnicoOS" && productTitle(undefined) === "");

  calls.length = 0;
  ok("events: off → false and no request", (await notifyUnicoOSEvent({ product: "e1unico", email: "a@b.co" }, { E1UNICO_SYNC_SECRET: SECRET }, fakeFetch(200))) === false && calls.length === 0);
  ok("on, no secret: a lead goes out without the secret header", (await notifyUnicoOSEvent({ product: "e1unico", phone: "3615550100" }, ON, fakeFetch(200))) === true && !("x-e1unico-secret" in calls.at(-1).init.headers));
  calls.length = 0;
  ok("on, no secret: a sale is not sent at all", (await notifyUnicoOSEvent({ product: "e1unico-sale", email: "a@b.co", value: 2550 }, ON, fakeFetch(200))) === false && calls.length === 0);
  ok("on + secret: the sale goes out with the header", (await notifyUnicoOSEvent({ product: "e1unico-sale", email: "a@b.co", value: 2550, ref: "cs_live_a1B2c3D4" }, ON2, fakeFetch(200))) === true && calls.at(-1).init.headers["x-e1unico-secret"] === SECRET && calls.at(-1).url === "https://unicoos.app/api/leads" && JSON.parse(calls.at(-1).init.body).value === 2550);
  ok("the secret is never in the body", !calls.at(-1).init.body.includes(SECRET));
  ok("events: UnicoOS 403/500 → false", (await notifyUnicoOSEvent({ product: "e1unico-sale", email: "a@b.co" }, ON2, fakeFetch(403))) === false);
  ok("events: fetch throwing → false, never throws", (await notifyUnicoOSEvent({ product: "e1unico", email: "a@b.co" }, ON, async () => { throw new Error("down"); })) === false);
}

if (fails) { console.log(`\n${fails} notify-unicoos test(s) failed`); process.exit(1); }
console.log("\nall notify-unicoos tests passed");
