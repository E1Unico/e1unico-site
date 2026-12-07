import { NextRequest, NextResponse } from "next/server";
import { SUPPORT_EMAIL } from "../../../lib/contact";
import { notifyUnicoOSEvent, dollarsFrom } from "../../../lib/notify-unicoos";

export const runtime = "nodejs";

// An order form used to reach the team only by email, and only when
// RESEND_API_KEY was set. With the key missing the visitor saw "Order
// Received!" and nobody was told. 2026-12-07: the same Telegram alert the
// lead form and the Stripe webhook use now fires here too, the order is filed
// in the CRM (E1Unico.com board, "Order placed"), and it is always written to
// the runtime log. Plain text on purpose: a name with * or _ in it would make
// Telegram reject a Markdown message. — Fable
async function notifyTelegram(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.UNICO_TELEGRAM_CHAT_ID;
  if (!token || !chatId) return false;
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: text.slice(0, 3500), disable_web_page_preview: true }),
    });
    return r.ok;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, phone, business, notes, product, price } = body;

  if (!name || !email || !phone) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const str = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
  const alert =
`🛒 New E1Unico.com order form
Product: ${str(product, 120) || "(not given)"}${price ? ` — ${str(price, 40)}` : ""}
Name: ${str(name, 120)}
Email: ${str(email, 160)}
Phone: ${str(phone, 40)}${business ? `\nBusiness: ${str(business, 160)}` : ""}${notes ? `\nNotes: ${str(notes, 800)}` : ""}
Reach out within 24 hours.`;

  const [alerted, filed] = await Promise.all([
    notifyTelegram(alert),
    notifyUnicoOSEvent({
      product: "e1unico-order",
      name: str(name, 120),
      email: str(email, 160),
      phone: str(phone, 40),
      business: str(business, 160),
      interest: str(product, 120),
      details: str(notes, 1000),
      value: dollarsFrom(price),
      source: "order-form",
    }),
  ]);
  // Always in the runtime log, so an order is never silently dropped.
  console.log("[order]", { product: str(product, 120), email: str(email, 160), alerted, filed });

  // Send email via Resend
  const RESEND_KEY = process.env.RESEND_API_KEY;
  if (RESEND_KEY) {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${RESEND_KEY}` },
      body: JSON.stringify({
        from: "orders@e1unico.com",
        to: [SUPPORT_EMAIL],
        subject: `🛒 New Order: ${product} — ${price}`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#05050a;color:white;padding:32px;border-radius:16px;">
            <h2 style="color:#c9a84c;margin-bottom:8px;">🎉 New Order Received!</h2>
            <p style="color:#9ca3af;margin-bottom:24px;">Someone just ordered <strong style="color:white;">${product}</strong> from E1Unico.com</p>
            
            <div style="background:rgba(255,255,255,0.05);border-radius:12px;padding:20px;margin-bottom:16px;">
              <h3 style="color:white;margin:0 0 16px;">Customer Info</h3>
              <p style="margin:4px 0;"><strong style="color:#c9a84c;">Name:</strong> <span style="color:white;">${name}</span></p>
              <p style="margin:4px 0;"><strong style="color:#c9a84c;">Email:</strong> <span style="color:white;">${email}</span></p>
              <p style="margin:4px 0;"><strong style="color:#c9a84c;">Phone:</strong> <span style="color:white;">${phone}</span></p>
              ${business ? `<p style="margin:4px 0;"><strong style="color:#c9a84c;">Business:</strong> <span style="color:white;">${business}</span></p>` : ""}
              ${notes ? `<p style="margin:4px 0;"><strong style="color:#c9a84c;">Notes:</strong> <span style="color:white;">${notes}</span></p>` : ""}
            </div>

            <div style="background:rgba(201,168,76,0.1);border:1px solid rgba(201,168,76,0.3);border-radius:12px;padding:20px;">
              <h3 style="color:#c9a84c;margin:0 0 8px;">Order Details</h3>
              <p style="margin:4px 0;color:white;"><strong>${product}</strong> — ${price}</p>
            </div>

            <p style="color:#6b7280;font-size:12px;margin-top:24px;">
              Reach out to ${name} within 24 hours at <a href="mailto:${email}" style="color:#c9a84c;">${email}</a> or <a href="tel:${phone.replace(/\D/g,"")}" style="color:#c9a84c;">${phone}</a>
            </p>
          </div>
        `,
      }),
    });
  }

  return NextResponse.json({ success: true });
}
