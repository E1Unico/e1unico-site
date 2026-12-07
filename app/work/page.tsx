import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WORK } from "../../lib/work";

export const metadata: Metadata = {
  title: "Work We Have Shipped — E1 Unico Corporation",
  description:
    "Live websites E1 Unico built for Texas businesses: Industrial Drip, Sabrina's Boarding & Grooming, J&L Effect and ChopiMex Bordados.",
  alternates: { canonical: "/work" },
};

const GOLD = "#ffb020";
const MUT = "#9195aa";
const MUT2 = "#6e7287";
const LINE = "rgba(255,255,255,0.10)";
const PANEL = "#0d0e16";

export default function WorkPage() {
  return (
    <main style={{ background: "#05050a", color: "white", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "40px 20px 0" }}>
        <Link href="/" style={{ color: MUT, fontSize: 14, fontWeight: 600, textDecoration: "none" }}>
          ← Back to E1Unico.com
        </Link>
      </div>

      <section style={{ padding: "clamp(48px,7vw,80px) 20px 32px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <p style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: MUT2 }}>
            Work
          </p>
          <h1 style={{ fontSize: "clamp(32px,5vw,56px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.05, marginTop: 14 }}>
            Sites we have shipped.
          </h1>
          <p style={{ color: MUT, fontSize: "clamp(17px,2vw,20px)", maxWidth: "62ch", marginTop: 18, lineHeight: 1.6 }}>
            Real business sites, live right now. Click any of them and judge for yourself. Demos and sites for businesses that have not opened yet are not on this page.
          </p>
        </div>
      </section>

      <section style={{ padding: "0 20px clamp(64px,9vw,112px)" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
          {WORK.map(w => (
            <article key={w.slug} style={{ border: `1px solid ${LINE}`, borderRadius: 18, background: PANEL, overflow: "hidden", minWidth: 0, display: "flex", flexDirection: "column" }}>
              <a href={w.url} target="_blank" rel="noreferrer" style={{ display: "block", borderBottom: `1px solid ${LINE}` }}>
                <Image
                  src={`/work/${w.slug}.jpg`}
                  alt={`${w.name} website`}
                  width={1280}
                  height={800}
                  sizes="(max-width: 700px) 100vw, 540px"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </a>
              <div style={{ padding: "22px 22px 24px", display: "flex", flexDirection: "column", flex: 1 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
                  <h2 style={{ fontSize: 21, fontWeight: 900, letterSpacing: "-0.02em" }}>{w.name}</h2>
                  {w.ownDomain && (
                    <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: GOLD, border: "1px solid rgba(255,176,32,0.4)", borderRadius: 999, padding: "3px 9px" }}>
                      Own domain
                    </span>
                  )}
                </div>
                <p style={{ color: MUT, fontSize: 15, marginTop: 6 }}>{w.what} · {w.where}</p>
                <ul style={{ listStyle: "none", padding: 0, margin: "16px 0 0", display: "flex", flexDirection: "column", gap: 9, flex: 1 }}>
                  {w.built.map(b => (
                    <li key={b} style={{ display: "flex", gap: 10, fontSize: 14.5, color: "#d3d5e0", lineHeight: 1.45 }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: 3 }} aria-hidden>
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <a href={w.url} target="_blank" rel="noreferrer"
                  style={{ marginTop: 20, color: GOLD, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
                  Visit the live site →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div style={{ maxWidth: 1120, margin: "40px auto 0", textAlign: "center" }}>
          <p style={{ color: MUT, fontSize: 16 }}>Want yours on this page?</p>
          <Link href="/#pricing" style={{ display: "inline-block", marginTop: 16, background: GOLD, color: "#120c00", fontWeight: 700, fontSize: 17, padding: "16px 28px", borderRadius: 13, textDecoration: "none" }}>
            Start your launch · $2,550
          </Link>
        </div>
      </section>
    </main>
  );
}
