// Waitlist → UnicoOS lead inbox (S14, 2026-09-30).
//
// When UNICOOS_LEADS_ENABLED=1 and UNICOOS_URL are set, a waitlist signup
// (or an Ask Unico lead that left an email) is also POSTed to UnicoOS's
// /api/leads, where it lands in the /leads inbox and — only if UnicoOS has
// LEADS_TO_CRM=1 — in E1 Unico's own CRM. Off by default: with either env
// missing this does nothing and every waitlist works exactly as before.
//
// Rules this helper keeps:
//   - never throws, never slows a signup down by more than TIMEOUT_MS;
//   - never contacts the lead (UnicoOS doesn't either — it only files it);
//   - only an https URL (http only for localhost while developing);
//   - only the products UnicoOS's /api/leads accepts, and only with an email.
// — Fable

export const UNICOOS_LEAD_PRODUCTS = ["unicojam", "unicomusic", "unicotube", "unicoclip", "unicomobile", "askunico", "unico3d"] as const;
export type UnicoOSLeadProduct = (typeof UNICOOS_LEAD_PRODUCTS)[number];

export const TIMEOUT_MS = 4000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type UnicoOSLead = {
  product: UnicoOSLeadProduct;
  email: string;
  name?: string;
  useCase?: string;
  source?: string;
};

type Env = Record<string, string | undefined>;

/** The /api/leads URL to post to, or null when the hand-off is off or misconfigured. */
export function unicoosLeadsUrl(env: Env = process.env): string | null {
  if (env.UNICOOS_LEADS_ENABLED !== "1") return null;
  const raw = (env.UNICOOS_URL || "").trim();
  if (!raw) return null;
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return null;
  }
  const local = u.hostname === "localhost" || u.hostname === "127.0.0.1";
  if (u.protocol !== "https:" && !(u.protocol === "http:" && local)) return null;
  return `${u.origin}/api/leads`;
}

/** The exact body sent to UnicoOS, or null when this lead can't be sent. */
export function unicoosLeadBody(lead: UnicoOSLead): Record<string, string> | null {
  if (!(UNICOOS_LEAD_PRODUCTS as readonly string[]).includes(lead.product)) return null;
  const email = String(lead.email || "").trim().slice(0, 160);
  if (!EMAIL_RE.test(email)) return null;
  const body: Record<string, string> = { product: lead.product, email };
  const name = String(lead.name || "").trim().slice(0, 120);
  if (name) body.name = name; // UnicoOS derives one from the email when missing
  const useCase = String(lead.useCase || "").trim().slice(0, 500);
  if (useCase) body.useCase = useCase;
  body.source = `e1unico-site:${String(lead.source || lead.product).trim().slice(0, 80)}`;
  return body;
}

/** POST the lead to UnicoOS. True only when UnicoOS answered 2xx; false when off, invalid, slow or failing. */
export async function notifyUnicoOS(lead: UnicoOSLead, env: Env = process.env, fetchImpl: typeof fetch = fetch): Promise<boolean> {
  try {
    const url = unicoosLeadsUrl(env);
    const body = url ? unicoosLeadBody(lead) : null;
    if (!url || !body) return false;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    try {
      const r = await fetchImpl(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: ctrl.signal,
      });
      return r.ok;
    } finally {
      clearTimeout(timer);
    }
  } catch {
    return false;
  }
}

// ── E1Unico.com's own events → E1 Unico's CRM (2026-12-07) ───────────────────
//
// Three things happen on this site that the waitlist hand-off above never
// carried: a visitor asks for a call back (often with only a phone number), a
// visitor sends an order form, and a visitor pays through Stripe checkout.
// notifyUnicoOSEvent sends each one to the same /api/leads, where UnicoOS files
// the person on its "E1Unico.com" board: New lead → Order placed → Paid.
//
// Same switch as above (UNICOOS_LEADS_ENABLED=1 + UNICOOS_URL). On top of it:
//   - an order, a sale, or anything with a dollar value is only sent when
//     E1UNICO_SYNC_SECRET is set here (UnicoOS holds the same value and refuses
//     money events without it), so nobody can plant a fake "paid" deal;
//   - a plain lead needs an email or a phone number with ten digits;
//   - like the waitlist hand-off: never throws, gives up after TIMEOUT_MS, and
//     never contacts the person.
// — Fable

export const E1UNICO_EVENT_PRODUCTS = ["e1unico", "e1unico-order", "e1unico-sale"] as const;
export type E1UnicoEventProduct = (typeof E1UNICO_EVENT_PRODUCTS)[number];

export const MIN_SYNC_SECRET_LENGTH = 16;
export const MAX_EVENT_VALUE = 1_000_000;

export type E1UnicoEvent = {
  product: E1UnicoEventProduct;
  name?: string;
  email?: string;
  phone?: string;
  business?: string;
  /** What they asked about or bought, e.g. "The Launch Special". */
  interest?: string;
  details?: string;
  /** Dollars. Sent only with the shared secret. */
  value?: number;
  /** This site's own id for the event (the Stripe checkout session id), so a retry is not filed twice. */
  ref?: string;
  source?: string;
};

/** The shared secret, or null when it is missing or too short to use. */
export function e1unicoSyncSecret(env: Env = process.env): string | null {
  const s = (env.E1UNICO_SYNC_SECRET || "").trim();
  return s.length >= MIN_SYNC_SECRET_LENGTH ? s : null;
}

/** "$2,550", "$99/mo" or 2550 → dollars. Anything unclear → 0. */
export function dollarsFrom(raw: unknown): number {
  const n = typeof raw === "number" ? raw : typeof raw === "string" ? Number((raw.match(/\d[\d,]*(\.\d+)?/)?.[0] || "").replace(/,/g, "")) : NaN;
  if (!Number.isFinite(n) || n <= 0 || n > MAX_EVENT_VALUE) return 0;
  return Math.round(n * 100) / 100;
}

/** The exact body sent to UnicoOS, or null when this event can't be sent. */
export function e1unicoEventBody(ev: E1UnicoEvent, hasSecret: boolean): Record<string, string | number> | null {
  if (!(E1UNICO_EVENT_PRODUCTS as readonly string[]).includes(ev.product)) return null;
  const moneyEvent = ev.product !== "e1unico";
  if (moneyEvent && !hasSecret) return null;
  const email = String(ev.email || "").trim().slice(0, 160);
  const phone = String(ev.phone || "").trim().slice(0, 40);
  const okEmail = EMAIL_RE.test(email);
  const okPhone = phone.replace(/\D/g, "").length >= 10;
  if (!okEmail && !okPhone) return null;
  const body: Record<string, string | number> = { product: ev.product };
  if (okEmail) body.email = email;
  if (okPhone) body.phone = phone;
  const put = (key: string, raw: unknown, max: number) => {
    const v = String(raw || "").trim().slice(0, max);
    if (v) body[key] = v;
  };
  put("name", ev.name, 120);
  put("business", ev.business, 160);
  put("interest", ev.interest, 120);
  put("useCase", ev.details, 1000);
  const value = dollarsFrom(ev.value);
  if (value > 0 && hasSecret) body.value = value; // a value without the secret would be refused
  const ref = String(ev.ref || "").trim();
  if (/^[A-Za-z0-9_-]{6,120}$/.test(ref)) body.ref = ref;
  body.source = `e1unico-site:${String(ev.source || ev.product).trim().slice(0, 80)}`;
  return body;
}

/** POST the event to UnicoOS. True only when UnicoOS answered 2xx; false when off, invalid, slow or failing. */
export async function notifyUnicoOSEvent(ev: E1UnicoEvent, env: Env = process.env, fetchImpl: typeof fetch = fetch): Promise<boolean> {
  try {
    const url = unicoosLeadsUrl(env);
    const secret = e1unicoSyncSecret(env);
    const body = url ? e1unicoEventBody(ev, !!secret) : null;
    if (!url || !body) return false;
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (secret) headers["x-e1unico-secret"] = secret;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    try {
      const r = await fetchImpl(url, { method: "POST", headers, body: JSON.stringify(body), signal: ctrl.signal });
      return r.ok;
    } finally {
      clearTimeout(timer);
    }
  } catch {
    return false;
  }
}

/** True when the text is an email address (the Ask Unico "contact" box takes either). */
export function looksLikeEmail(raw: unknown): boolean {
  return typeof raw === "string" && EMAIL_RE.test(raw.trim());
}

const TITLE_WORDS: Record<string, string> = { llc: "LLC", ein: "EIN", dba: "DBA", seo: "SEO", ai: "AI", unicoos: "UnicoOS", unicocare: "UnicoCare", unicotrust: "UnicoTrust" };

/** "launch-special" → "Launch Special", "llc-formation" → "LLC Formation": a checkout slug as a person would read it. */
export function productTitle(slug: unknown): string {
  return String(slug || "")
    .trim()
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((w) => TITLE_WORDS[w.toLowerCase()] || w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ")
    .slice(0, 120);
}
