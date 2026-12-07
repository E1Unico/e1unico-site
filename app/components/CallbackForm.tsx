"use client";

import { useState } from "react";

// Callback request for the homepage contact band (2026-12).
// The published phone line is staffed 7:30–9:30 PM only, which left anyone
// calling during the workday with no path. This posts to the same
// /api/assistant/lead route the Ask Unico widget uses, so a callback request
// reaches Unico by Telegram, email and SMS exactly like every other lead —
// no new inbox to watch.

// Only windows we can keep. The line is staffed 7:30–9:30 PM, seven days a
// week, so we do not offer daytime call-backs (Unico, 2026-12-07).
const WINDOWS = [
  "Weekday evening, 7:30–9:30 PM",
  "Weekend evening, 7:30–9:30 PM",
  "Text me first, any time",
];

const inputStyle: React.CSSProperties = {
  background: "#12131d",
  border: "1px solid rgba(255,255,255,0.16)",
  borderRadius: 11,
  color: "white",
  padding: "13px 14px",
  fontSize: 16,
  width: "100%",
  fontFamily: "inherit",
};

const labelStyle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 700,
  color: "#c8cad6",
  letterSpacing: "0.03em",
  marginBottom: 7,
  display: "block",
};

export default function CallbackForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [biz, setBiz] = useState("");
  const [when, setWhen] = useState(WINDOWS[0]);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/assistant/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contact: phone.trim(),
          problem: `Callback requested — ${when}${biz.trim() ? ` · Starting: ${biz.trim()}` : ""}`,
          source: "homepage-callback",
          page: "/",
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Could not send");
      }
      setState("sent");
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Could not send");
    }
  };

  if (state === "sent") {
    return (
      <div
        style={{
          border: "1px solid #22c07e",
          background: "rgba(34,192,126,0.10)",
          color: "#9ee9c6",
          borderRadius: 14,
          padding: "26px 24px",
          fontSize: 16,
          fontWeight: 600,
          lineHeight: 1.55,
        }}
      >
        Got it, {name.trim().split(" ")[0]}. {when.startsWith("Text") ? `We will text ${phone.trim()} first, then call in the 7:30–9:30 PM window.` : `We will call ${phone.trim()} on a ${when.startsWith("Weekend") ? "weekend" : "weekday"} evening between 7:30 and 9:30 PM.`}
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
        <div>
          <label htmlFor="cb-name" style={labelStyle}>Your name</label>
          <input id="cb-name" name="name" type="text" autoComplete="name" required
            value={name} onChange={e => setName(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label htmlFor="cb-phone" style={labelStyle}>Phone</label>
          <input id="cb-phone" name="phone" type="tel" autoComplete="tel" required
            value={phone} onChange={e => setPhone(e.target.value)} style={inputStyle} />
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14, marginTop: 14 }}>
        <div>
          <label htmlFor="cb-biz" style={labelStyle}>What are you starting?</label>
          <input id="cb-biz" name="biz" type="text" placeholder="Roofing, taqueria, lawn care…"
            value={biz} onChange={e => setBiz(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label htmlFor="cb-when" style={labelStyle}>When should we reach you?</label>
          <select id="cb-when" name="when" value={when} onChange={e => setWhen(e.target.value)} style={inputStyle}>
            {WINDOWS.map(w => <option key={w}>{w}</option>)}
          </select>
        </div>
      </div>
      <button
        type="submit"
        disabled={state === "sending"}
        style={{
          width: "100%", marginTop: 20, padding: "16px 28px", borderRadius: 13, border: "none",
          background: "#ffb020", color: "#120c00", fontSize: 17, fontWeight: 700,
          cursor: state === "sending" ? "default" : "pointer", opacity: state === "sending" ? 0.7 : 1,
          fontFamily: "inherit",
        }}
      >
        {state === "sending" ? "Sending…" : "Request my callback"}
      </button>
      {state === "error" && (
        <p style={{ color: "#f87171", fontSize: 14, marginTop: 12 }}>
          {error}. Call 1-833-318-6426 or email support@e1unico.com.
        </p>
      )}
    </form>
  );
}
