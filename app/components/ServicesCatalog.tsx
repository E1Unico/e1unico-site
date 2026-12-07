import BuyButton from "./BuyButton";
import { priceLabel, priceAmount } from "../../lib/pricing";

// The full à la carte catalogue. Rendered on BOTH the homepage (where it has
// always lived) and on /services, from this one file, so the two cannot drift
// apart and no checkout link can go missing from one of them.
//
// `anchorId` exists because the homepage has always used #services-store;
// /services passes its own so the two pages do not both claim the same id.
export default function ServicesCatalog({ anchorId = "services-store" }: { anchorId?: string }) {
  return (
      <section id={anchorId} style={{ padding: "100px 20px", background: "linear-gradient(180deg, rgba(201,168,76,0.03) 0%, transparent 100%)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: "#c9a84c", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12 }}>Everything We Offer</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 900, letterSpacing: "-0.02em", marginBottom: 12 }}>
              Our <span style={{ background: "linear-gradient(135deg, #f0c96e, #c9a84c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Services</span>
            </h2>
            <p style={{ color: "#6b7280", fontSize: 14, maxWidth: 440, margin: "0 auto" }}>Order online instantly. We get to work within 24 hours.</p>
          </div>

          {/* Flagship row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20, marginBottom: 20 }}>
            {[
              { product: "launch-special", emoji: "🚀", title: "The Launch Special", tag: "Most Popular", price: priceLabel("launch-special"), sub: "State fee included", desc: "Entity formation, EIN, registered agent, logo, email, Google profile, UnicoOS + strategy session. Everything to launch.", highlight: true, orderPage: null },
              { product: "lite-website-app", emoji: "💻", title: "Lite Website / App", tag: "Get Online", price: "$2,000/mo", sub: "+ $2,500 setup", desc: "Professional website or mobile-ready web app. Clean design, fast, SEO-ready. Perfect for businesses that need a strong online presence fast.", highlight: false, orderPage: "/order/lite-website-app" },
              { product: "custom-website-app", emoji: "⚡", title: "Custom Website / App", tag: "Premium Build", price: "$10,000", sub: "+ $2,500/mo maintenance", desc: "Fully custom-built website or web app. Unique design, advanced features, built to scale. We maintain it every month so it stays sharp.", highlight: false, orderPage: "/order/custom-website-app" },
            ].map(s => (
              <div key={s.product} style={{ background: s.highlight ? "linear-gradient(145deg, rgba(201,168,76,0.15), rgba(79,70,229,0.1))" : "rgba(255,255,255,0.03)", border: `1px solid ${s.highlight ? "rgba(201,168,76,0.35)" : "rgba(255,255,255,0.08)"}`, borderRadius: 20, padding: "28px 24px" }} className="card-lift">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <span style={{ fontSize: 32 }}>{s.emoji}</span>
                  <span style={{ fontSize: 10, fontWeight: 700, background: s.highlight ? "rgba(201,168,76,0.2)" : "rgba(255,255,255,0.08)", color: s.highlight ? "#c9a84c" : "#9ca3af", padding: "3px 10px", borderRadius: 999, letterSpacing: "0.1em", textTransform: "uppercase" }}>{s.tag}</span>
                </div>
                <p style={{ fontWeight: 900, fontSize: 18, color: "white", marginBottom: 4 }}>{s.title}</p>
                <p style={{ fontSize: 22, fontWeight: 900, color: s.highlight ? "#c9a84c" : "#818cf8", lineHeight: 1, marginBottom: 2 }}>{s.price}</p>
                <p style={{ fontSize: 11, color: "#6b7280", marginBottom: 14 }}>{s.sub}</p>
                <p style={{ color: "#9ca3af", fontSize: 12, lineHeight: 1.6, marginBottom: 20 }}>{s.desc}</p>
                {s.orderPage ? (
                  <a href={s.orderPage} className={s.highlight ? "btn-gold" : "btn-indigo"}
                    style={{ display: "block", width: "100%", boxSizing: "border-box", textAlign: "center", color: "white", fontWeight: 700, fontSize: 14, padding: "12px", borderRadius: 12, border: "none", cursor: "pointer", textDecoration: "none" }}>
                    🛒 Order Now
                  </a>
                ) : (
                  <BuyButton product={s.product} label="🛒 Order Now" className={s.highlight ? "btn-gold" : "btn-indigo"}
                    style={{ display: "block", width: "100%", color: "white", fontWeight: 700, fontSize: 14, padding: "12px", borderRadius: 12, border: "none", cursor: "pointer" }} />
                )}
              </div>
            ))}
          </div>

          {/* UnicoCare — required monthly care */}
          <div id="unicocare" style={{ marginTop: 40, marginBottom: 40, padding: "32px 24px", borderRadius: 24, background: "linear-gradient(155deg, rgba(99,102,241,0.12), rgba(201,168,76,0.08))", border: "1px solid rgba(99,102,241,0.30)" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 12, marginBottom: 20 }}>
              <div>
                <p style={{ fontSize: 11, fontWeight: 700, color: "#a5b4fc", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>Required Monthly Care</p>
                <h3 style={{ fontSize: "clamp(22px, 3vw, 30px)", fontWeight: 900, color: "white", marginBottom: 6 }}>
                  <span style={{ background: "linear-gradient(135deg, #f0c96e, #c9a84c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>UnicoCare</span>
                  <span style={{ color: "white" }}> — keep your business alive online</span>
                </h3>
                <p style={{ color: "#9ca3af", fontSize: 13, maxWidth: 640 }}>
                  Every E1 Unico launch includes <strong style={{ color: "#f0c96e" }}>1 month UnicoCare Essential free</strong>. After that, an active plan ($99/mo+) keeps your email + website hosted, secure, and supported. Upgrade for visibility, AI/AEO, or full done-for-you growth.
                </p>
              </div>
              <a href="/order/unicocare" style={{ background: "linear-gradient(135deg, #6366f1, #c9a84c)", color: "white", fontWeight: 700, fontSize: 13, padding: "10px 18px", borderRadius: 999, textDecoration: "none", whiteSpace: "nowrap" }}>Compare All Plans →</a>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
              {[
                { product: "unicocare-essential", emoji: "🛟", title: "Essential", tag: "Required Floor", price: priceAmount("unicocare-essential"),  desc: "Email + website hosting, SSL, backups, support." },
                { product: "unicocare-visible",   emoji: "🔎", title: "Visible",   tag: "Add Visibility",  price: priceAmount("unicocare-visible"), desc: "Local SEO, GBP mgmt, monthly content, reviews." },
                { product: "unicocare-ai",        emoji: "🤖", title: "AI",        tag: "Recommended",     price: priceAmount("unicocare-ai"), desc: "AEO — be cited by ChatGPT, Claude, Perplexity, Gemini.", highlight: true },
                { product: "unicocare-pro",       emoji: "👑", title: "Pro",       tag: "Done For You",   price: priceAmount("unicocare-pro"), desc: "Ads + social + 4hr updates + dedicated AM." },
              ].map(t => (
                <div key={t.product} style={{ position: "relative", background: t.highlight ? "linear-gradient(155deg, rgba(99,102,241,0.22), rgba(201,168,76,0.12))" : "rgba(255,255,255,0.04)", border: t.highlight ? "1px solid rgba(99,102,241,0.55)" : "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "18px 16px", display: "flex", flexDirection: "column" }} className="card-lift">
                  <span style={{ fontSize: 10, fontWeight: 700, color: t.highlight ? "#a5b4fc" : "#9ca3af", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>{t.tag}</span>
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 6 }}>
                    <p style={{ fontWeight: 900, fontSize: 16, color: "white" }}>{t.emoji} UnicoCare {t.title}</p>
                  </div>
                  <p style={{ fontSize: 26, fontWeight: 900, color: t.highlight ? "#a5b4fc" : "#c9a84c", lineHeight: 1 }}>{t.price}<span style={{ fontSize: 11, color: "#6b7280", fontWeight: 600 }}> /mo</span></p>
                  <p style={{ color: "#9ca3af", fontSize: 11.5, lineHeight: 1.5, flex: 1, margin: "10px 0 14px" }}>{t.desc}</p>
                  <BuyButton product={t.product} label={`Start — $${t.price.replace("$", "")}/mo`} className={t.highlight ? "btn-indigo" : "btn-gold"}
                    style={{ display: "block", width: "100%", color: "white", fontWeight: 700, fontSize: 12, padding: "9px", borderRadius: 10, border: "none", cursor: "pointer" }} />
                </div>
              ))}
            </div>
          </div>

          {/* À la carte grid */}
          <p style={{ color: "#6b7280", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 16 }}>À La Carte Services</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
            {[
              { product: "llc-formation",       emoji: "📋", title: "LLC Formation",              price: priceLabel("llc-formation"),      sub: "state fee included",  desc: "Business name search, state filing, EIN + registered agent (1 yr) — we pay the state fee for you" },
              { product: "ein-only",             emoji: "🔢", title: "EIN / Federal Tax ID",        price: priceLabel("ein-only"),      sub: "one-time",  desc: "Get your Federal Tax ID fast. Required to open business accounts, hire, and operate legally. Usually same business day." },
              { product: "logo-brand-kit",       emoji: "🎨", title: "Logo + Brand Kit",           price: priceLabel("logo-brand-kit"),      sub: "one-time",  desc: "Logo, colors, fonts, brand guidelines" },
              { product: "google-business",      emoji: "🗺️", title: "Google Business Setup",     price: priceLabel("google-business"),      sub: "one-time",  desc: "Full profile setup + optimization for local search" },
              { product: "social-media-setup",   emoji: "📱", title: "Social Media Setup",         price: priceLabel("social-media-setup"),      sub: "+ $200/mo management",  desc: "Facebook, Instagram, LinkedIn — fully branded, set up, and managed for you every month." },
              { product: "website-starter",      emoji: "💻", title: "Business Website",           price: priceLabel("website-starter"),      sub: "one-time",  desc: "5-page professional site, mobile-ready, SEO-optimized" },
              { product: "strategy-session",     emoji: "🧠", title: "Strategy Session (1hr)",     price: priceLabel("strategy-session"),      sub: "one-time",  desc: "1-on-1 with Unico — business plan, marketing, next steps" },
              { product: "consulting-retainer",  emoji: "📈", title: "Monthly Consulting",         price: priceLabel("consulting-retainer"),      sub: "per month", desc: "Weekly meetings, number reviews, growth guidance" },
              { product: "unicoos-website-bundle",emoji: "⚡", title: "UnicoOS + Website Bundle", price: priceLabel("unicoos-website-bundle"),    sub: "one-time",  desc: "UnicoOS Pro (1 year) + custom business website" },
            ].map(s => (
              <div key={s.product} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "20px 18px", display: "flex", flexDirection: "column" }} className="card-lift">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                  <span style={{ fontSize: 26 }}>{s.emoji}</span>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontSize: 18, fontWeight: 900, color: "#c9a84c", lineHeight: 1 }}>{s.price}</p>
                    <p style={{ fontSize: 10, color: "#4b5563" }}>{s.sub}</p>
                  </div>
                </div>
                <p style={{ fontWeight: 700, fontSize: 13, color: "white", marginBottom: 6 }}>{s.title}</p>
                <p style={{ color: "#6b7280", fontSize: 11, lineHeight: 1.5, flex: 1, marginBottom: 14 }}>{s.desc}</p>
                <BuyButton product={s.product} label="🛒 Order" className="btn-gold"
                  style={{ display: "block", width: "100%", color: "white", fontWeight: 700, fontSize: 12, padding: "9px", borderRadius: 10, border: "none", cursor: "pointer" }} />
              </div>
            ))}

          {/* Career & Document Services */}
          <p style={{ color: "#6b7280", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 16, marginTop: 40 }}>📄 Career & Document Services</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
            {[
              { product: "career-bundle",        emoji: "⭐", title: "Career Bundle",            price: priceLabel("career-bundle"), sub: "best value", desc: "Resume + Cover Letter + LinkedIn + Thank You Letter — full package", badge: "Best Value" },
              { product: "resume-writing",        emoji: "📄", title: "Resume Writing",           price: priceLabel("resume-writing"), sub: "one-time",   desc: "ATS-optimized, professionally written. Delivered in Word + PDF", badge: "" },
              { product: "resume-cover-bundle",   emoji: "📎", title: "Resume + Cover Letter",    price: priceLabel("resume-cover-bundle"), sub: "one-time",   desc: "Both documents together at a bundled price", badge: "Popular" },
              { product: "cover-letter",          emoji: "✉️", title: "Cover Letter",             price: priceLabel("cover-letter"),  sub: "one-time",   desc: "Personalized, compelling — tailored to your target job", badge: "" },
              { product: "linkedin-optimization", emoji: "💼", title: "LinkedIn Optimization",    price: priceLabel("linkedin-optimization"), sub: "one-time",   desc: "Full profile rebuild — headline, summary, experience, and skills rewritten to attract top opportunities", badge: "" },
              { product: "bio-writing",           emoji: "🖊️", title: "Professional Bio",         price: priceLabel("bio-writing"),  sub: "one-time",   desc: "150-300 word bio for websites, press kits, or speaking events", badge: "" },
              { product: "resume-review",         emoji: "🔍", title: "Resume Review",            price: priceLabel("resume-review"),  sub: "one-time",   desc: "Detailed written feedback on your existing resume", badge: "" },
              { product: "thank-you-letter",      emoji: "🙏", title: "Thank You Letter",         price: priceLabel("thank-you-letter"),  sub: "one-time",   desc: "Post-interview follow-up that keeps you top of mind", badge: "" },
              { product: "reference-letter",      emoji: "📝", title: "Reference Letter",         price: priceLabel("reference-letter"),  sub: "one-time",   desc: "Professional reference letter template, ready for signatures", badge: "" },
            ].map(s => (
              <div key={s.product} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "20px 18px", display: "flex", flexDirection: "column", position: "relative" }} className="card-lift">
                {s.badge && <span style={{ position: "absolute", top: 12, right: 12, fontSize: 9, fontWeight: 700, background: "rgba(201,168,76,0.2)", color: "#c9a84c", padding: "2px 8px", borderRadius: 999, textTransform: "uppercase", letterSpacing: "0.1em" }}>{s.badge}</span>}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                  <span style={{ fontSize: 26 }}>{s.emoji}</span>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontSize: 18, fontWeight: 900, color: "#c9a84c", lineHeight: 1 }}>{s.price}</p>
                    <p style={{ fontSize: 10, color: "#4b5563" }}>{s.sub}</p>
                  </div>
                </div>
                <p style={{ fontWeight: 700, fontSize: 13, color: "white", marginBottom: 6 }}>{s.title}</p>
                <p style={{ color: "#6b7280", fontSize: 11, lineHeight: 1.5, flex: 1, marginBottom: 14 }}>{s.desc}</p>
                <BuyButton product={s.product} label="🛒 Order" className="btn-gold"
                  style={{ display: "block", width: "100%", color: "white", fontWeight: 700, fontSize: 12, padding: "9px", borderRadius: 10, border: "none", cursor: "pointer" }} />
              </div>
            ))}
          </div>

          {/* Website Services */}
          <p style={{ color: "#6b7280", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 16, marginTop: 40 }}>🌐 Website Design & Development</p>

          {/* Featured hero builds */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14, marginBottom: 14 }}>
            {[
              { product: "full-digital-package", emoji: "⚡", title: "Full Digital Package", price: priceLabel("full-digital-package"), sub: "one-time", desc: "Website + Logo + SEO + Google Business + Social Media. Everything to launch your full online presence.", badge: "Best Value" },
              { product: "ecommerce-website",    emoji: "🛒", title: "E-Commerce Website",   price: priceLabel("ecommerce-website"), sub: "one-time", desc: "Full online store with products, cart, Stripe checkout, and order management. Start selling online.", badge: "Sell Online" },
              { product: "website-10-pages",     emoji: "💻", title: "10-Page Website",      price: priceLabel("website-10-pages"),   sub: "one-time", desc: "Comprehensive multi-page site for established businesses. Custom design, all content built for you.", badge: "" },
            ].map(s => (
              <div key={s.product} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(79,70,229,0.2)", borderRadius: 16, padding: "22px 20px", display: "flex", flexDirection: "column", position: "relative" }} className="card-lift">
                {s.badge && <span style={{ position: "absolute", top: 12, right: 12, fontSize: 9, fontWeight: 700, background: "rgba(79,70,229,0.2)", color: "#818cf8", padding: "2px 8px", borderRadius: 999, textTransform: "uppercase", letterSpacing: "0.1em" }}>{s.badge}</span>}
                <span style={{ fontSize: 28, marginBottom: 10 }}>{s.emoji}</span>
                <p style={{ fontWeight: 800, fontSize: 15, color: "white", marginBottom: 4 }}>{s.title}</p>
                <p style={{ fontSize: 22, fontWeight: 900, color: "#818cf8", lineHeight: 1, marginBottom: 2 }}>{s.price}</p>
                <p style={{ fontSize: 10, color: "#4b5563", marginBottom: 12 }}>{s.sub}</p>
                <p style={{ color: "#6b7280", fontSize: 12, lineHeight: 1.5, flex: 1, marginBottom: 16 }}>{s.desc}</p>
                <BuyButton product={s.product} label="🛒 Order Now" className="btn-indigo"
                  style={{ display: "block", width: "100%", color: "white", fontWeight: 700, fontSize: 13, padding: "11px", borderRadius: 11, border: "none", cursor: "pointer" }} />
              </div>
            ))}
          </div>

          {/* Smaller website options */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
            {[
              { product: "landing-page",         emoji: "🎯", title: "Landing Page",           price: priceLabel("landing-page"),  sub: "one-time",   desc: "Single high-converting page. Perfect for promos or lead gen." },
              { product: "website-5-pages",       emoji: "🌐", title: "5-Page Website",         price: priceLabel("website-5-pages"),  sub: "one-time",   desc: "Home, About, Services, Contact + 1 custom page." },
              { product: "website-redesign",      emoji: "🔄", title: "Website Redesign",       price: priceLabel("website-redesign"),  sub: "one-time",   desc: "We rebuild your old site — modern, fast, mobile-first." },
              { product: "website-seo",           emoji: "🔍", title: "Website + SEO",          price: priceLabel("website-seo"),  sub: "one-time",   desc: "Site build plus full SEO setup and Google Search Console." },
              { product: "website-copywriting",   emoji: "✍️", title: "Website + Copywriting",  price: priceLabel("website-copywriting"),  sub: "one-time",   desc: "We build it AND write every word on every page." },

            ].map(s => (
              <div key={s.product} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, padding: "18px 16px", display: "flex", flexDirection: "column" }} className="card-lift">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <span style={{ fontSize: 22 }}>{s.emoji}</span>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontSize: 16, fontWeight: 900, color: "#c9a84c", lineHeight: 1 }}>{s.price}</p>
                    <p style={{ fontSize: 10, color: "#4b5563" }}>{s.sub}</p>
                  </div>
                </div>
                <p style={{ fontWeight: 700, fontSize: 12, color: "white", marginBottom: 5 }}>{s.title}</p>
                <p style={{ color: "#6b7280", fontSize: 11, lineHeight: 1.5, flex: 1, marginBottom: 12 }}>{s.desc}</p>
                <BuyButton product={s.product} label="🛒 Order" className="btn-gold"
                  style={{ display: "block", width: "100%", color: "white", fontWeight: 700, fontSize: 11, padding: "8px", borderRadius: 9, border: "none", cursor: "pointer" }} />
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>
  );
}
