import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import BuyButton from "./components/BuyButton";
import MobileMenu from "./components/MobileMenu";
import CallbackForm from "./components/CallbackForm";
import { SUPPORT_EMAIL, OFFICE_ADDRESS, SPRING_ADDRESS, SPRING_MAP_URL, OFFICE_MAP_URL, BOOKING_URL, UNICOCARD_URL, UNICOCARD_VCF_URL, UNICOCARD_QR_SRC } from "../lib/contact";
import { WORK } from "../lib/work";
import ServicesCatalog from "./components/ServicesCatalog";
import { priceLabel, priceAmount } from "../lib/pricing";

export const metadata: Metadata = {
  // 2026-12-15 (Uniclaw): shortened to fit Google's result line (UnicoOS UniSEO audit: title 69 and description 204 chars were cut off).
  title: "E1 Unico — We Launch Businesses, Then Hand You the System",
  description:
    "BBB Accredited Texas launch firm. Filing, state fee, EIN, registered agent, logo, email and Google profile for one price, then UnicoOS. Call 1-833-E1-UNICO.",
  alternates: { canonical: "/" },
};

// ── Homepage rebuild, 2026-12 ──────────────────────────────────────────────
// Repositioned against Tracemark Impression (tracemarkimpression.com), the
// Spring/Woodlands agency competing for the same local service businesses.
// They sell marketing services only and publish no prices. Two things they
// cannot answer quickly: we form the company (they only sell to businesses
// that already exist) and we ship software (UnicoOS) rather than hours.
// So the page leads with launch → system, and publishes the price.
//
// The à la carte catalogue renders here and on /services from one component
// (app/components/ServicesCatalog.tsx), and every company and app card from the
// old homepage is still here: this page adds, it does not take away.
//
// What the Launch Special includes is exactly the eight items below plus the
// first month of UnicoCare Essential. It does NOT include a website (Unico,
// 2026-12-07); websites are sold separately in the catalogue. Keep the page,
// the order page, the assistant script and the Stripe description in step.

const GOLD = "#ffb020";
const BLUE = "#4a7cff";
const MUT = "#9195aa";
const MUT2 = "#6e7287";
const LINE = "rgba(255,255,255,0.10)";
const PANEL = "#0d0e16";

// Restored 2026-12 after the rebuild dropped them from the homepage. The
// homepage is meant to grow, not shrink: everything that was here before is
// here again, alongside the new sections.
const includedInLaunch = [
  { title: "Business Entity Formation", desc: "LLC or Corporation filed with the state — we handle every form" },
  { title: "EIN / Federal Tax ID", desc: "Your business tax ID, ready to open accounts and hire" },
  { title: "Registered Agent (1 Year)", desc: "Official documents received for you, address stays private" },
  { title: "Logo + Brand Kit", desc: "Professional logo and brand identity from day one" },
  { title: "Business Email", desc: "you@yourbusiness.com — not a Gmail" },
  { title: "Google Business Profile", desc: "Show up on Google Maps, get found by local customers" },
  { title: "UnicoOS Pro — 1 Mo Free", desc: "Run your entire business from one platform" },
  { title: "1-on-1 Strategy Session", desc: "We map out your launch plan together" },
];

const osModules = [
  "CRM & Sales Pipeline", "PowUni Social Network", "UniRo AI Receptionist",
  "App Store — 40+ Modules", "UniHub Integrations", "UniBook Accounting",
  "HSE Safety Module", "TruckOS + Fleet",
  "Insurance CRM & Rater", "Restaurant Manager",
  "Equipment Rentals", "UniGovCon + Proposals",
];

const stats = [
  { val: "BBB®", label: "Accredited Business" },
  { val: priceLabel("launch-special"), label: "State Fee Included" },
  { val: "7×", label: "Days a Week" },
  { val: "100%", label: "Texas Built" },
];

const launchSteps = [
  "LLC or corporation filed with the state",
  "EIN from the IRS and a registered agent",
  "Logo and business email on your domain",
  "Google Business Profile set up",
  "A 1-on-1 strategy session to map out your launch",
];

const runSteps = [
  "Every lead and customer in one list",
  "Send an estimate, convert it to an invoice, get paid",
  "Customers book themselves, reminders go out on their own",
  "Build and edit your website whenever you want",
  "Tap-to-share digital cards for the whole crew",
];

const theUsualDeal = [
  "You form the company yourself, or pay a filing mill that disappears after",
  "Site changes go through the agency and cost money every time",
  "Quotes in one app, invoices in another, texts on your personal phone",
  "No single place that tells you what the business is actually doing",
];

const whatYouGet = [
  "The company filed properly, with the EIN and registered agent handled",
  "A website builder you control, block by block, without calling anyone",
  "Customers, quotes, invoices, booking and texts in one app",
  "One dashboard showing revenue, pipeline and this week's jobs",
];

// Every company and app card the homepage carried before the 2026-12 rebuild,
// with its original wording and links. The rebuild had folded these into one
// summary card; they are all back.
const familyCards: {
  name: string; tag: string; desc: string; color: string; icon?: string; logo?: string;
  primary: { label: string; href: string; external?: boolean };
  secondary?: { label: string; href: string; external?: boolean };
}[] = [
  { name: "UnicoJam", tag: "AI Music Studio · Launching Soon", color: "#a78bfa", icon: "🎵",
    desc: "Turn a prompt into a finished song — your genre, your words. One login across UnicoOS. Every genre welcome.",
    primary: { label: "Join Waitlist", href: "/unicojam" }, secondary: { label: "Learn more →", href: "/unicojam" } },
  { name: "UnicoMusic", tag: "Music Streaming · Launching Soon", color: "#f9a8d4", icon: "🎧",
    desc: "Stream the music people make — publish straight from UnicoJam, reach listeners, and earn your share of ad revenue.",
    primary: { label: "Join Waitlist", href: "/unicomusic" }, secondary: { label: "Learn more →", href: "/unicomusic" } },
  { name: "UnicoTube", tag: "Video Platform · Launching Soon", color: "#fca5a5", icon: "▶️",
    desc: "Your channel, your audience, your cut. Publish from UnicoClip, grow a real following, and earn from ad revenue.",
    primary: { label: "Join Waitlist", href: "/unicotube" }, secondary: { label: "Learn more →", href: "/unicotube" } },
  { name: "UnicoClip", tag: "Video Studio · Launching Soon", color: "#5eead4", icon: "🎬",
    desc: "Turn footage, ideas, and your UnicoJam tracks into short videos in minutes — then publish straight to UnicoTube.",
    primary: { label: "Join Waitlist", href: "/unicoclip" }, secondary: { label: "Learn more →", href: "/unicoclip" } },
  { name: "UnicoWireless", tag: "Business Wireless · Coming Soon", color: "#7dd3fc", icon: "📶",
    desc: "Team phone lines built into UnicoOS — one bill, one login, tied to your CRM and UniRo. Carrier-neutral, in development.",
    primary: { label: "Join Waitlist", href: "/unicowireless" }, secondary: { label: "Learn more →", href: "/unicowireless" } },
  { name: "Unico3D", tag: "3D Models for Makers · Early Access", color: "#fdba74", icon: "🧊",
    desc: "A sentence or a photo becomes a 3D model, tagged for 3D print, CNC, leather or metal — STL / 3MF sized for your machine, SVG / DXF profiles for the laser. Part of UnicoOS, works on its own.",
    primary: { label: "Get Early Access", href: "/unico3d" }, secondary: { label: "Learn more →", href: "/unico3d" } },
  { name: "UnicoCard", tag: "Smart NFC Business Card · Live", color: "#f0c96e", icon: "💳",
    desc: "One tap shares your contact and links, captures the lead into your CRM, and tracks every tap. Roadmap: provision your Unico Wireless eSIM.",
    primary: { label: "Learn more", href: "/unicocard" }, secondary: { label: "Get on UnicoOS →", href: "https://unicoos.app", external: true } },
  { name: "Industrial Drip", tag: "PPE & Safety Gear · E-Commerce", color: "#f87171", logo: "/industrial-drip-logo.jpg",
    desc: "Premium personal protective equipment for industrial workers. Shipped fast, priced right.",
    primary: { label: "Shop Now", href: "https://IndustrialDrip.Net", external: true }, secondary: { label: "IndustrialDrip.Net →", href: "https://IndustrialDrip.Net", external: true } },
];

const osFeatures: { title: string; desc: string; path: React.ReactNode }[] = [
  { title: "Contacts", desc: "Every lead and customer with the full history attached.",
    path: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /></> },
  { title: "Pipeline", desc: "Drag a deal from new lead to won without a spreadsheet.",
    path: <><rect x="3" y="3" width="7" height="18" rx="1.5" /><rect x="14" y="3" width="7" height="11" rx="1.5" /></> },
  { title: "Estimates", desc: "Send a quote, one click turns it into an invoice.",
    path: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M9 14h6M9 18h4" /></> },
  { title: "Invoices", desc: "Payment link included. You see when it clears.",
    path: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></> },
  { title: "Booking", desc: "Customers pick a slot. Reminders send themselves.",
    path: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></> },
  { title: "Texts and inbox", desc: "Business texting off your personal number.",
    path: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /> },
  { title: "Website editor", desc: "Change a block, hit publish, it is live.",
    path: <><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></> },
  { title: "Digital cards", desc: "Tap to share. You see who opened it.",
    path: <><rect x="2" y="4" width="20" height="16" rx="2" /><circle cx="8.5" cy="11" r="2.5" /><path d="M14 10h4M14 14h4M4 18c1-2 2.6-3 4.5-3s3.5 1 4.5 3" /></> },
];

const credentials = [
  { name: "BBB Accredited", desc: "Accredited business with a public profile and rating." },
  { name: "SAM.gov", desc: "Registered to do business with the federal government. UEI YSEHX6CMMWA9, CAGE 24MC6." },
  { name: "LEI issued", desc: "Legal Entity Identifier on file with GLEIF, the global registry." },
  { name: "Texas corporation", desc: "Offices in Port Lavaca and Spring, Texas, serving clients worldwide. Real addresses, real filings, real phone." },
];

const faqs = [
  {
    q: "How long does a launch take?",
    a: "We start within 24 hours of your order. How soon it is finished depends mostly on state and IRS processing times, which we do not control. We tell you the current timeline on your first call and keep you posted at every step.",
  },
  {
    q: "What is actually included in the Launch Special?",
    a: `LLC or corporation filing, your EIN, a registered agent for one year, a logo and brand kit, business email on your domain, your Google Business Profile, a 1-on-1 strategy session, and your first month of UnicoCare Essential, which includes UnicoOS Pro. The state filing fee is inside the ${priceLabel("launch-special")}. A website is not part of the Launch Special: add one from ${priceLabel("website-starter")}, or build your own in UnicoOS.`,
  },
  {
    q: "Do I own everything?",
    a: "Yes. The company, the domain, the logo files and the content are yours. If you leave, you keep them.",
  },
  {
    q: "What does it cost after the launch?",
    a: "Your first month of UnicoCare Essential is free. After that it is $99 a month, which keeps your website and business email hosted, secure and supported, and includes UnicoOS Pro. Visible is $199, AI is $299, Pro is $499. No contract, and you can cancel any time after the first month.",
  },
  {
    q: "Can I reach a person during the day?",
    a: "The phone line is staffed 7:30 to 9:30 PM, seven days a week. Outside those hours, leave your number in the callback form below and we will call you back during that evening window, or text you first if you prefer.",
  },
];

function Check({ color = GOLD }: { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
      style={{ flex: "none", marginTop: 4 }} aria-hidden>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function Cross() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={MUT2}
      strokeWidth="2.6" strokeLinecap="round" style={{ flex: "none", marginTop: 4 }} aria-hidden>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function Bullets({ items, icon }: { items: string[]; icon: "check" | "cross" | "blue" }) {
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 13 }}>
      {items.map(t => (
        <li key={t} style={{ display: "flex", gap: 12, fontSize: 16, color: "#d3d5e0", lineHeight: 1.45 }}>
          {icon === "cross" ? <Cross /> : <Check color={icon === "blue" ? BLUE : GOLD} />}
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

const sectionPad: React.CSSProperties = { padding: "clamp(64px, 9vw, 112px) 20px" };
const wrap: React.CSSProperties = { maxWidth: 1120, margin: "0 auto" };
const eyebrow: React.CSSProperties = {
  fontSize: 12.5, fontWeight: 700, letterSpacing: "0.2em",
  textTransform: "uppercase", color: MUT2,
};
const h2Style: React.CSSProperties = {
  fontSize: "clamp(30px, 4.6vw, 52px)", fontWeight: 900,
  letterSpacing: "-0.025em", lineHeight: 1.05, marginTop: 14,
};
const lede: React.CSSProperties = { color: MUT, fontSize: "clamp(17px,2vw,20px)", maxWidth: "62ch", marginTop: 18, lineHeight: 1.6 };
const cardBase: React.CSSProperties = { border: `1px solid ${LINE}`, borderRadius: 18, background: PANEL, padding: "28px 26px", minWidth: 0 };


// 2026-12-16 (Uniclaw): the Unico family, linked with "Unico + what it does" words, so a search like "Unico social media" or
// "Unico business cards" finds the right site, and Google and AI tools see the sites as one company (Unico's ask, 2026-12-15).
const UNICO_FAMILY: { name: string; what: string; url: string }[] = [
  { name: "UnicoOS", what: "Unico business software and CRM", url: "https://www.unicoos.app" },
  { name: "PowUni", what: "Unico social media", url: "https://www.powuni.com" },
  { name: "UnicoCard", what: "Unico NFC business cards", url: "https://www.unicocard.com" },
  { name: "UnicoSEO", what: "Unico SEO and AI search", url: "https://www.unicoseo.com" },
  { name: "UnicoJam", what: "Unico AI music", url: "https://unicojam.com" },
  { name: "UnicoGuard", what: "Unico cybersecurity", url: "https://unicoguard.com" },
  { name: "UnicoHire", what: "Unico hiring and AI agents", url: "https://unicohire.app" },
  { name: "UnicoClip", what: "Unico video clips", url: "https://unicoclip.com" },
  { name: "UnicoDeal", what: "Unico local deals and auctions", url: "https://unicodeal.com" },
  { name: "UnicoChurch", what: "Unico faith community", url: "https://www.unicochurch.com" },
  { name: "UnicoBuild", what: "Unico websites and domains", url: "https://unicobuild.com" },
  { name: "UniMail", what: "Unico business email", url: "https://unicoemail.com" },
  { name: "UnicoVoice", what: "Unico voice dictation", url: "https://www.unicovoice.com" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "E1 Unico Corporation",
  url: "https://e1unico.com",
  logo: "https://e1unico.com/e1unico-logo.jpg",
  image: "https://e1unico.com/e1unico-logo.jpg",
  description: "BBB Accredited Texas business launch and consulting company. The Launch Special gets businesses registered, branded, and operating.",
  telephone: "+18333186426",
  email: SUPPORT_EMAIL,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4402 Rosegate Dr",
    addressLocality: "Spring",
    addressRegion: "TX",
    postalCode: "77373-6743",
    addressCountry: "US",
  },
  location: [
    { "@type": "Place", name: "E1 Unico Corporation, Port Lavaca (in person by appointment)", address: { "@type": "PostalAddress", streetAddress: "605 N. Virginia St", addressLocality: "Port Lavaca", addressRegion: "TX", postalCode: "77979", addressCountry: "US" } },
    { "@type": "Place", name: "E1 Unico Corporation, Spring (appointments Saturday and Sunday only)", address: { "@type": "PostalAddress", streetAddress: "4402 Rosegate Dr", addressLocality: "Spring", addressRegion: "TX", postalCode: "77373-6743", addressCountry: "US" } },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "19:30",
    closes: "21:30",
  },
  // 2026-12-16 (Uniclaw): where E1 Unico works, and the Unico brands it owns, so search and AI tools tie them to this company.
  areaServed: ["Port Lavaca, TX", "Spring, TX", "Houston, TX", "Texas"],
  brand: UNICO_FAMILY.map((b) => ({ "@type": "Brand", name: b.name, url: b.url, description: b.what })),
  sameAs: [
    "https://www.bbb.org/us/tx/spring/profile/business-consultant/e1-unico-corporation-0915-90076784/",
    "https://sam.gov/entity/YSEHX6CMMWA9",
  ],
};

export default function Home() {
  return (
    <main className="min-h-screen" style={{ background: "#05050a", color: "white" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* 2026-12-15 (Uniclaw): the FAQ below, also as FAQPage data for search and AI answer engines (UnicoOS UniSEO audit check). */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }).replace(/</g, "\\u003c") }} />

      {/* ── NAV ── */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(5,5,10,0.92)", backdropFilter: "blur(16px)", borderBottom: `1px solid ${LINE}` }}>
        <div style={{ ...wrap, padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <a href="#top" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", color: "white" }}>
            <Image src="/e1unico-logo.jpg" alt="E1 Unico Corporation" width={40} height={40}
              style={{ width: 40, height: 40, objectFit: "contain", borderRadius: 10, background: "white", padding: 2 }} />
            <span>
              <span style={{ display: "block", fontWeight: 900, fontSize: 14, lineHeight: 1, letterSpacing: "0.02em" }}>E1 Unico</span>
              <span style={{ display: "block", fontSize: 9, color: GOLD, lineHeight: 1, marginTop: 2, fontWeight: 700, letterSpacing: "0.15em" }}>CORPORATION</span>
            </span>
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap" }}>
            <a href="#how" style={{ fontSize: 13.5, color: "#9ca3af", textDecoration: "none", padding: "6px 12px" }} className="hidden md:block">How it works</a>
            <a href="#unicoos" style={{ fontSize: 13.5, color: "#9ca3af", textDecoration: "none", padding: "6px 12px" }} className="hidden md:block">UnicoOS</a>
            <a href="#pricing" style={{ fontSize: 13.5, color: "#9ca3af", textDecoration: "none", padding: "6px 12px" }} className="hidden md:block">Pricing</a>
            <Link href="/services" style={{ fontSize: 13.5, color: "#9ca3af", textDecoration: "none", padding: "6px 12px" }} className="hidden lg:block">All services</Link>
            <Link href="/work" style={{ fontSize: 13.5, color: "#9ca3af", textDecoration: "none", padding: "6px 12px" }} className="hidden md:block">Work</Link>
            <Link href="/apps" style={{ fontSize: 13.5, color: "#a78bfa", textDecoration: "none", padding: "6px 12px", fontWeight: 600 }} className="hidden lg:block">Apps</Link>
            <a href="#contact" style={{ fontSize: 13.5, color: "#9ca3af", textDecoration: "none", padding: "6px 12px" }} className="hidden xl:block">Contact</a>
            <a href="tel:18333186426" style={{ fontSize: 13.5, color: GOLD, textDecoration: "none", padding: "6px 12px", fontWeight: 700 }} className="hidden 2xl:block">1-833-E1-UNICO</a>
            <a href="#proof" style={{ fontSize: 13.5, color: "#9ca3af", textDecoration: "none", padding: "6px 12px" }} className="hidden lg:block">Why trust us</a>
            <a href="#pricing" style={{ background: GOLD, color: "#120c00", fontWeight: 700, fontSize: 13.5, padding: "10px 18px", borderRadius: 11, textDecoration: "none" }}>
              Start your launch
            </a>
            <MobileMenu />
          </div>
        </div>
      </nav>

      <div id="top" />

      {/* ── HERO ── */}
      <section style={{ ...sectionPad, position: "relative", overflow: "hidden", borderBottom: `1px solid ${LINE}` }}>
        <div className="glow-orb" style={{ width: 860, height: 860, background: GOLD, left: -300, top: -380, opacity: 0.13 }} />
        <div className="glow-orb glow-orb-2" style={{ width: 760, height: 760, background: BLUE, right: -260, bottom: -420, opacity: 0.13 }} />
        <div style={{ ...wrap, position: "relative", zIndex: 10 }}>
          <p style={eyebrow}>Business launch &amp; consulting · Worldwide services 🌐 · Offices in Port Lavaca &amp; Spring, Texas</p>
          <h1 style={{ fontSize: "clamp(40px, 6.6vw, 78px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.04, marginTop: 18 }}>
            We launch the business.<br />
            <span style={{ color: GOLD }}>Then we hand you the system to run it.</span>
          </h1>
          <p style={lede}>
            Filing, EIN, registered agent, logo, business email and your Google profile, handled for
            you. Then UnicoOS, so you are not paying four vendors to keep the thing alive.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 34 }}>
            <a href="#pricing" style={{ background: GOLD, color: "#120c00", fontWeight: 700, fontSize: 17, padding: "16px 28px", borderRadius: 13, textDecoration: "none" }}>
              Start your launch · {priceLabel("launch-special")}
            </a>
            <a href="tel:18333186426" style={{ border: "1px solid rgba(255,255,255,0.16)", background: "rgba(255,255,255,0.03)", color: "white", fontWeight: 700, fontSize: 17, padding: "16px 28px", borderRadius: 13, textDecoration: "none" }}>
              Call 1-833-E1-UNICO
            </a>
            <a href="#film" style={{ border: "1px solid rgba(255,255,255,0.16)", background: "rgba(255,255,255,0.03)", color: "white", fontWeight: 700, fontSize: 17, padding: "16px 28px", borderRadius: 13, textDecoration: "none" }}>
              Watch the 22-second tour
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 40 }}>
            <a href="https://www.bbb.org/us/tx/spring/profile/business-consultant/e1-unico-corporation-0915-90076784/" target="_blank" rel="nofollow"
              style={{ display: "inline-flex", alignItems: "center", gap: 10, border: "1px solid rgba(255,176,32,0.3)", background: "rgba(255,176,32,0.08)", borderRadius: 999, padding: "6px 15px", textDecoration: "none" }}>
              <Image src="https://seal-houston.bbb.org/customer-reviews/badge-10-bbb-90076784.png" alt="BBB" width={40} height={28} style={{ height: 26, width: "auto" }} unoptimized />
              <span style={{ fontSize: 13.5, fontWeight: 700, color: GOLD }}>BBB® Accredited Business · see our profile</span>
            </a>
            <Link href="/trust" style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "1px solid rgba(74,124,255,0.35)", background: "rgba(74,124,255,0.08)", borderRadius: 999, padding: "8px 15px", fontSize: 13.5, fontWeight: 700, color: "#9db6ff", textDecoration: "none" }}>
              Registered in SAM.gov · Trust &amp; Compliance →
            </Link>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 10 }}>
            {["BBB Accredited", "Registered in SAM.gov", "LEI issued (GLEIF)", "Texas built and based"].map(t => (
              <span key={t} style={{ display: "inline-flex", alignItems: "center", gap: 8, border: `1px solid ${LINE}`, background: "rgba(255,255,255,0.03)", borderRadius: 999, padding: "8px 15px", fontSize: 13.5, fontWeight: 600, color: "#c8cad6" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#22c07e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 6 9 17l-5-5" /></svg>
                {t}
              </span>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16, marginTop: 40 }}>
            {stats.map(st => (
              <div key={st.label} style={{ border: `1px solid ${LINE}`, borderRadius: 14, background: PANEL, padding: "18px 20px", minWidth: 0 }}>
                <p style={{ fontSize: 28, fontWeight: 900, letterSpacing: "-0.02em" }}>{st.val}</p>
                <p style={{ color: MUT, fontSize: 13.5, fontWeight: 600, marginTop: 4 }}>{st.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BRAND FILM ── */}
      <section id="film" style={sectionPad}>
        <div style={wrap}>
          <div style={{ border: "1px solid rgba(255,255,255,0.16)", borderRadius: 18, overflow: "hidden", background: "#000", boxShadow: "0 40px 90px rgba(0,0,0,0.6)" }}>
            <video
              src="/video/e1unico-promo.mp4"
              poster="/video/poster-promo.jpg"
              controls muted playsInline preload="metadata"
              aria-label="E1 Unico overview film"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
          <p style={{ marginTop: 16, fontSize: 14, color: MUT2, fontWeight: 600 }}>
            22 seconds · what we do and what you walk away with
          </p>
        </div>
      </section>

      {/* ── THE GAP ── */}
      <section id="how" style={{ ...sectionPad, background: "#12131d", borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}` }}>
        <div style={wrap}>
          <p style={eyebrow}>The gap</p>
          <h2 style={h2Style}>Most agencies stop at the website.</h2>
          <p style={lede}>
            You get a logo, a site, maybe some ads. Then every change is a ticket, every invoice is a
            different login, and nobody owns the part where the business actually runs.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20, marginTop: 38 }}>
            <div style={cardBase}>
              <p style={eyebrow}>The usual deal</p>
              <h3 style={{ fontSize: 22, fontWeight: 900, letterSpacing: "-0.02em", margin: "10px 0 18px" }}>Four vendors, no system</h3>
              <Bullets items={theUsualDeal} icon="cross" />
            </div>
            <div style={{ ...cardBase, borderColor: "rgba(255,176,32,0.30)", background: "linear-gradient(180deg, rgba(255,176,32,0.07), rgba(255,176,32,0) 70%), #0d0e16" }}>
              <p style={{ ...eyebrow, color: GOLD }}>What you get here</p>
              <h3 style={{ fontSize: 22, fontWeight: 900, letterSpacing: "-0.02em", margin: "10px 0 18px" }}>One launch, one system</h3>
              <Bullets items={whatYouGet} icon="check" />
            </div>
          </div>
        </div>
      </section>

      {/* ── TWO STEPS ── */}
      <section id="services" style={sectionPad}>
        <div style={wrap}>
          <p style={eyebrow}>How it works</p>
          <h2 style={h2Style}>Two steps. We start within 24 hours.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20, marginTop: 38 }}>
            <div style={{ ...cardBase, borderColor: "rgba(255,176,32,0.28)", padding: "30px 28px" }}>
              <p style={{ ...eyebrow, color: GOLD, fontSize: 13 }}>Step one · we do this</p>
              <h3 style={{ fontSize: "clamp(26px,3.2vw,34px)", fontWeight: 900, letterSpacing: "-0.02em", margin: "12px 0 18px" }}>We launch it.</h3>
              <Bullets items={launchSteps} icon="check" />
            </div>
            <div style={{ ...cardBase, borderColor: "rgba(74,124,255,0.30)", padding: "30px 28px" }}>
              <p style={{ ...eyebrow, color: BLUE, fontSize: 13 }}>Step two · you do this</p>
              <h3 style={{ fontSize: "clamp(26px,3.2vw,34px)", fontWeight: 900, letterSpacing: "-0.02em", margin: "12px 0 18px" }}>You run it.</h3>
              <Bullets items={runSteps} icon="blue" />
            </div>
          </div>

          <div style={{ marginTop: 56 }}>
            <p style={{ ...eyebrow, color: GOLD }}>Everything in the Launch Special</p>
            <h3 style={{ fontSize: "clamp(24px,3.4vw,34px)", fontWeight: 900, letterSpacing: "-0.025em", marginTop: 12, marginBottom: 24 }}>
              Eight things, one price.
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
              {includedInLaunch.map(it => (
                <div key={it.title} className="card-lift" style={{ border: `1px solid ${LINE}`, borderRadius: 14, background: PANEL, padding: 20, minWidth: 0 }}>
                  <div style={{ width: 34, height: 34, borderRadius: 10, background: "rgba(255,176,32,0.12)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 13 }}>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 6 9 17l-5-5" /></svg>
                  </div>
                  <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 5 }}>{it.title}</h4>
                  <p style={{ color: MUT, fontSize: 14, lineHeight: 1.5 }}>{it.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── UNICOOS ── */}
      <section id="unicoos" style={{ ...sectionPad, background: "#12131d", borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}` }}>
        <div style={wrap}>
          <p style={{ ...eyebrow, color: BLUE }}>UnicoOS · included with every launch</p>
          <h2 style={h2Style}>Your entire business. One app.</h2>
          <p style={lede}>This is the part other agencies do not have. Here is the idea in 23 seconds.</p>
          <div style={{ marginTop: 32, border: "1px solid rgba(255,255,255,0.16)", borderRadius: 18, overflow: "hidden", background: "#000", boxShadow: "0 40px 90px rgba(0,0,0,0.6)" }}>
            <video
              src="/video/unicoos-demo.mp4"
              poster="/video/poster-unicoos.jpg"
              controls muted playsInline preload="metadata"
              aria-label="UnicoOS product walkthrough"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
          <p style={{ marginTop: 16, fontSize: 14, color: MUT2, fontWeight: 600 }}>23 seconds · animated overview with sample data, not a screen recording</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 16, marginTop: 40 }}>
            {osFeatures.map(f => (
              <div key={f.title} className="card-lift" style={{ border: `1px solid ${LINE}`, borderRadius: 14, background: PANEL, padding: 20, minWidth: 0 }}>
                <div style={{ width: 40, height: 40, borderRadius: 11, background: "rgba(74,124,255,0.12)", marginBottom: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke={BLUE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{f.path}</svg>
                </div>
                <h4 style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 5 }}>{f.title}</h4>
                <p style={{ color: MUT, fontSize: 14.5, lineHeight: 1.5 }}>{f.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 44 }}>
            <p style={{ ...eyebrow, color: BLUE }}>And the rest of the platform</p>
            <h3 style={{ fontSize: "clamp(22px,3vw,30px)", fontWeight: 900, letterSpacing: "-0.025em", marginTop: 12, marginBottom: 20 }}>
              Forty-plus modules, switched on as you need them.
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {osModules.map(m => (
                <span key={m} style={{ border: `1px solid ${LINE}`, background: "rgba(74,124,255,0.07)", borderRadius: 999, padding: "9px 16px", fontSize: 14.5, fontWeight: 600, color: "#d3d5e0" }}>
                  {m}
                </span>
              ))}
            </div>
            <p style={{ marginTop: 20, fontSize: 15.5 }}>
              <a href="https://unicoos.app" target="_blank" rel="noreferrer" style={{ color: BLUE, fontWeight: 700, textDecoration: "none" }}>
                Open UnicoOS →
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ── OUR COMPANIES ── */}
      <section id="companies" style={sectionPad}>
        <div style={wrap}>
          <p style={{ ...eyebrow, color: GOLD }}>The E1 Unico family</p>
          <h2 style={h2Style}>Our companies.</h2>
          <p style={lede}>Everything we build and run, in one place.</p>
          <p style={{ marginTop: 14, fontSize: 15.5 }}>
            <Link href="/apps" style={{ color: "#a78bfa", fontWeight: 700, textDecoration: "none" }}>Explore the whole Unico app ecosystem →</Link>
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20, marginTop: 34 }}>
            <div className="card-lift" style={{ ...cardBase, borderColor: "rgba(255,176,32,0.28)" }}>
              <Image src="/e1unico-logo.jpg" alt="E1 Unico Corporation" width={64} height={64}
                style={{ width: 64, height: 64, objectFit: "contain", borderRadius: 14, background: "white", padding: 6, marginBottom: 18 }} />
              <p style={{ fontWeight: 900, fontSize: 18, marginBottom: 4 }}>E1 Unico Corporation</p>
              <p style={{ fontSize: 12.5, color: GOLD, fontWeight: 600, marginBottom: 12 }}>Business Launch &amp; Consulting · BBB Accredited</p>
              <p style={{ color: MUT, fontSize: 14.5, lineHeight: 1.6, marginBottom: 18 }}>
                All-in-one business launch. The Launch Special gets you registered, branded and operating.
              </p>
              <BuyButton product="launch-special" label="Order now →"
                style={{ background: GOLD, color: "#120c00", fontWeight: 700, fontSize: 14.5, padding: "11px 20px", borderRadius: 10, border: "none", cursor: "pointer" }} />
            </div>
            <div className="card-lift" style={{ ...cardBase, borderColor: "rgba(74,124,255,0.3)", background: "rgba(74,124,255,0.06)" }}>
              <Image src="/unicoos-logo.jpg" alt="UnicoOS" width={64} height={64}
                style={{ width: 64, height: 64, objectFit: "contain", borderRadius: 14, background: "white", padding: 6, marginBottom: 18 }} />
              <p style={{ fontWeight: 900, fontSize: 18, marginBottom: 4 }}>UnicoOS</p>
              <p style={{ fontSize: 12.5, color: BLUE, fontWeight: 600, marginBottom: 12 }}>Business Operating System · SaaS Platform</p>
              <p style={{ color: MUT, fontSize: 14.5, lineHeight: 1.6, marginBottom: 18 }}>
                The all-in-one platform to run every part of your business — CRM, AI, accounting, safety, fleet and more.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
                <a href="https://unicoos.app/register" target="_blank" rel="noreferrer"
                  style={{ background: BLUE, color: "white", fontWeight: 700, fontSize: 14.5, padding: "11px 20px", borderRadius: 10, textDecoration: "none" }}>Try free →</a>
                <a href="https://unicoos.app" target="_blank" rel="noreferrer"
                  style={{ color: BLUE, fontWeight: 700, fontSize: 14.5, textDecoration: "none" }}>UnicoOS.app →</a>
              </div>
            </div>
            {familyCards.map(c => (
              <div key={c.name} className="card-lift" style={{ ...cardBase, borderColor: `${c.color}55` }}>
                {c.logo ? (
                  <Image src={c.logo} alt={c.name} width={160} height={60}
                    style={{ height: 52, width: "auto", objectFit: "contain", borderRadius: 10, background: "white", padding: 6, marginBottom: 18 }} />
                ) : (
                  <div aria-hidden style={{ width: 64, height: 64, borderRadius: 14, background: `${c.color}26`, border: `1px solid ${c.color}55`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, marginBottom: 18 }}>{c.icon}</div>
                )}
                <p style={{ fontWeight: 900, fontSize: 18, marginBottom: 4 }}>{c.name}</p>
                <p style={{ fontSize: 12.5, color: c.color, fontWeight: 600, marginBottom: 12 }}>{c.tag}</p>
                <p style={{ color: MUT, fontSize: 14.5, lineHeight: 1.6, marginBottom: 18 }}>{c.desc}</p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
                  <a href={c.primary.href} {...(c.primary.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    style={{ background: c.color, color: "#0b0b12", fontWeight: 700, fontSize: 14.5, padding: "11px 20px", borderRadius: 10, textDecoration: "none" }}>{c.primary.label}</a>
                  {c.secondary && (
                    <a href={c.secondary.href} {...(c.secondary.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      style={{ color: c.color, fontWeight: 700, fontSize: 14.5, textDecoration: "none" }}>{c.secondary.label}</a>
                  )}
                </div>
              </div>
            ))}
            <div className="card-lift" style={{ ...cardBase, borderColor: "rgba(255,176,32,0.28)", background: "linear-gradient(145deg, rgba(255,176,32,0.07), rgba(124,58,237,0.08)), #0d0e16" }}>
              <div aria-hidden style={{ width: 64, height: 64, borderRadius: 14, background: "linear-gradient(135deg,#c9a84c,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, marginBottom: 18 }}>🎨</div>
              <p style={{ fontWeight: 900, fontSize: 18, marginBottom: 4 }}>Custom UnicoOS</p>
              <p style={{ fontSize: 12.5, color: GOLD, fontWeight: 600, marginBottom: 12 }}>White-Label Business Platform · From $2,000/mo</p>
              <p style={{ color: MUT, fontSize: 14.5, lineHeight: 1.6, marginBottom: 18 }}>
                Want your own branded Business OS? We build UnicoOS under your name, logo, and domain. You own it.
              </p>
              <BuyButton product="custom-unicoos" label="Order now →"
                style={{ background: GOLD, color: "#120c00", fontWeight: 700, fontSize: 14.5, padding: "11px 20px", borderRadius: 10, border: "none", cursor: "pointer" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" style={sectionPad}>
        <div style={wrap}>
          <p style={eyebrow}>Pricing</p>
          <h2 style={h2Style}>Published prices. No discovery call required.</h2>
          <p style={lede}>
            Most agencies make you book a call before they will tell you a number. Here is the number.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 20, marginTop: 38 }}>

            <div style={{ ...cardBase, borderColor: GOLD, background: "linear-gradient(180deg, rgba(255,176,32,0.08), rgba(255,176,32,0) 60%), #0d0e16", display: "flex", flexDirection: "column", padding: "30px 26px" }}>
              <span style={{ alignSelf: "flex-start", fontSize: 11.5, fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase", background: GOLD, color: "#120c00", padding: "5px 11px", borderRadius: 999, marginBottom: 14 }}>Most popular</span>
              <p style={{ fontWeight: 800, fontSize: 21, letterSpacing: "-0.01em" }}>The Launch Special</p>
              <p style={{ fontSize: 46, fontWeight: 900, letterSpacing: "-0.03em", marginTop: 12, fontVariantNumeric: "tabular-nums" }}>{priceLabel("launch-special")}</p>
              <p style={{ color: MUT2, fontSize: 14, marginTop: 6 }}>One payment, state filing fee included. Then UnicoCare from {priceLabel("unicocare-essential")}.</p>
              <div style={{ marginTop: 22, flex: 1 }}>
                <Bullets items={[
                  "LLC or corporation filing",
                  "EIN and registered agent (1 year)",
                  "Logo, brand kit and business email",
                  "Google Business Profile",
                  "1-on-1 strategy session",
                  "First month of UnicoCare Essential free, UnicoOS Pro included",
                ]} icon="check" />
              </div>
              <div style={{ marginTop: 26 }}>
                <BuyButton product="launch-special" label="Start your launch →"
                  style={{ width: "100%", background: GOLD, color: "#120c00", fontWeight: 700, fontSize: 16, padding: "15px 24px", borderRadius: 12, border: "none", cursor: "pointer" }} />
              </div>
            </div>

            <div style={{ ...cardBase, display: "flex", flexDirection: "column", padding: "30px 26px" }}>
              <span style={{ display: "block", height: 26, marginBottom: 14 }} aria-hidden />
              <p style={{ fontWeight: 800, fontSize: 21, letterSpacing: "-0.01em" }}>Website only</p>
              <p style={{ fontSize: 46, fontWeight: 900, letterSpacing: "-0.03em", marginTop: 12, fontVariantNumeric: "tabular-nums" }}>{priceLabel("website-5-pages")}</p>
              <p style={{ color: MUT2, fontSize: 14, marginTop: 6 }}>One time. You already have the company.</p>
              <div style={{ marginTop: 22, flex: 1 }}>
                <Bullets items={[
                  "Home, About, Services, Contact and one custom page",
                  "Mobile first and fast",
                  "Click to call from every page",
                  "Hosting and care from UnicoCare",
                ]} icon="check" />
              </div>
              <div style={{ marginTop: 26 }}>
                <BuyButton product="website-5-pages" label="Get started →"
                  style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.16)", color: "white", fontWeight: 700, fontSize: 16, padding: "15px 24px", borderRadius: 12, cursor: "pointer" }} />
              </div>
            </div>

            <div style={{ ...cardBase, display: "flex", flexDirection: "column", padding: "30px 26px" }}>
              <span style={{ display: "block", height: 26, marginBottom: 14 }} aria-hidden />
              <p style={{ fontWeight: 800, fontSize: 21, letterSpacing: "-0.01em" }}>UnicoCare</p>
              <p style={{ fontSize: 46, fontWeight: 900, letterSpacing: "-0.03em", marginTop: 12, fontVariantNumeric: "tabular-nums" }}>
                {priceAmount("unicocare-essential")}<span style={{ fontSize: 21, fontWeight: 700, color: MUT, letterSpacing: 0 }}>/mo</span>
              </p>
              <p style={{ color: MUT2, fontSize: 14, marginTop: 6 }}>Essential. Starts after your free first month.</p>
              <p style={{ color: MUT2, fontSize: 13.5, marginTop: 10, lineHeight: 1.5 }}>
                {`Visible ${priceAmount("unicocare-visible")} · AI ${priceAmount("unicocare-ai")} · Pro ${priceAmount("unicocare-pro")}.`}<br />No contract. Cancel any time after month one.
              </p>
              <div style={{ marginTop: 22, flex: 1 }}>
                <Bullets items={[
                  "Business email and website hosting",
                  "SSL, daily backups, uptime monitoring",
                  "UnicoOS Pro access",
                  "One support ticket a month",
                ]} icon="check" />
              </div>
              <div style={{ marginTop: 26 }}>
                <BuyButton product="unicocare-essential" label={`Start Essential — ${priceLabel("unicocare-essential")}`}
                  style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.16)", color: "white", fontWeight: 700, fontSize: 16, padding: "15px 24px", borderRadius: 12, cursor: "pointer" }} />
              </div>
            </div>
          </div>

          <p style={{ borderLeft: `3px solid ${GOLD}`, paddingLeft: 16, color: MUT, fontSize: 15.5, marginTop: 28, lineHeight: 1.6, maxWidth: "80ch" }}>
            The Texas state filing fee is inside the {priceLabel("launch-special")}, so nothing is added at checkout. Your first
            month of UnicoCare Essential is free, and an active plan from {priceLabel("unicocare-essential")} is required after that
            to keep your business email and website hosted and supported. A website is not part of the
            Launch Special; add one from {priceLabel("website-starter")} below. We say all of this here so it is not a
            surprise later.
          </p>

          <p style={{ marginTop: 22, fontSize: 15.5 }}>
            <Link href="/services" style={{ color: GOLD, fontWeight: 700, textDecoration: "none" }}>
              See every service and price →
            </Link>
          </p>
        </div>
      </section>

      {/* ── FULL CATALOGUE (same component /services renders) ── */}
      <ServicesCatalog anchorId="services-store" />

      {/* ── PROOF ── */}
      <section id="proof" style={{ ...sectionPad, background: "#12131d", borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}` }}>
        <div style={wrap}>
          <p style={eyebrow}>Why trust us</p>
          <h2 style={h2Style}>A real company, on the record.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 16, marginTop: 34 }}>
            {credentials.map(c => (
              <div key={c.name} style={{ border: `1px solid ${LINE}`, borderRadius: 14, background: PANEL, padding: "22px 20px", minWidth: 0 }}>
                <b style={{ fontSize: 17, display: "block", fontWeight: 900, letterSpacing: "-0.01em" }}>{c.name}</b>
                <span style={{ display: "block", color: MUT, fontSize: 14, marginTop: 7, lineHeight: 1.5 }}>{c.desc}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 48 }}>
            <p style={{ ...eyebrow, color: GOLD }}>Work we have shipped</p>
            <h3 style={{ fontSize: "clamp(24px,3.4vw,34px)", fontWeight: 900, letterSpacing: "-0.025em", marginTop: 12, marginBottom: 8 }}>
              Texas businesses, live right now.
            </h3>
            <p style={{ color: MUT, fontSize: 16, maxWidth: "58ch" }}>
              Click any of them. We would rather you judged the work than took our word for it.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginTop: 26 }}>
              {WORK.map(w => (
                <a key={w.slug} href={w.url} target="_blank" rel="noreferrer" className="card-lift"
                  style={{ border: `1px solid ${LINE}`, borderRadius: 16, background: PANEL, overflow: "hidden", textDecoration: "none", color: "white", minWidth: 0, display: "block" }}>
                  <Image src={`/work/${w.slug}.jpg`} alt={`${w.name} website`} width={1280} height={800}
                    sizes="(max-width: 700px) 100vw, 360px"
                    style={{ width: "100%", height: "auto", display: "block", borderBottom: `1px solid ${LINE}` }} />
                  <div style={{ padding: "16px 18px 18px" }}>
                    <p style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.015em" }}>{w.name}</p>
                    <p style={{ color: MUT, fontSize: 14, marginTop: 4 }}>{w.what} · {w.where}</p>
                  </div>
                </a>
              ))}
            </div>
            <p style={{ marginTop: 22, fontSize: 15.5 }}>
              <Link href="/work" style={{ color: GOLD, fontWeight: 700, textDecoration: "none" }}>
                See the work →
              </Link>
            </p>
          </div>

          <p style={{ color: MUT2, fontSize: 14, marginTop: 36 }}>
            Verify it yourself:{" "}
            <a href="https://www.bbb.org/us/tx/spring/profile/business-consultant/e1-unico-corporation-0915-90076784/" target="_blank" rel="noreferrer" style={{ color: MUT, fontWeight: 600 }}>BBB profile</a>
            {" · "}
            <a href="https://sam.gov/entity/YSEHX6CMMWA9" target="_blank" rel="noreferrer" style={{ color: MUT, fontWeight: 600 }}>SAM.gov entity</a>
            {" · "}
            <a href="https://www.gleif.org/en/lei-data/search" target="_blank" rel="noreferrer" style={{ color: MUT, fontWeight: 600 }}>LEI 25490045C323WM1H6539 at GLEIF.org</a>
            {" · "}
            <Link href="/trust" style={{ color: MUT, fontWeight: 600 }}>Trust &amp; Compliance</Link>
            {" · "}
            <a href="https://www.bbb.org/houston/customer-reviews/business-consultant/e1-unico-corporation-in-spring-tx-90076784/add/" target="_blank" rel="nofollow" style={{ color: GOLD, fontWeight: 600 }}>Leave a BBB review →</a>
          </p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={sectionPad}>
        <div style={{ ...wrap, maxWidth: 860 }}>
          <p style={eyebrow}>Questions</p>
          <h2 style={{ ...h2Style, fontSize: "clamp(28px,4vw,44px)", marginBottom: 12 }}>Straight answers.</h2>
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} style={{ borderBottom: `1px solid ${LINE}`, padding: "20px 0" }}>
              <summary style={{ cursor: "pointer", fontWeight: 800, fontSize: 18.5, letterSpacing: "-0.015em", listStyle: "none", display: "flex", justifyContent: "space-between", gap: 16, alignItems: "flex-start" }}>
                <span style={{ flex: 1 }}>{f.q}</span>
                <span style={{ color: GOLD, fontSize: 22, lineHeight: 1, flex: "none" }} aria-hidden>+</span>
              </summary>
              <p style={{ marginTop: 12, color: MUT, fontSize: 16, lineHeight: 1.6, maxWidth: "72ch" }}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ ...sectionPad, background: "#12131d", borderTop: `1px solid ${LINE}` }}>
        <div style={{ ...wrap, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28, alignItems: "start" }}>
          <div>
            <p style={eyebrow}>Talk to us</p>
            <h2 style={{ ...h2Style, fontSize: "clamp(30px,4.6vw,48px)" }}>Let&apos;s build your empire.</h2>
            <p style={lede}>
              Call during the evening window, or leave your number and we call you back in it. Either
              way you talk to the person who does the work.
            </p>
            <div style={{ marginTop: 28 }}>
              <p style={eyebrow}>Phone · 7:30–9:30 PM, 7 days</p>
              <p style={{ marginTop: 8 }}>
                <a href="tel:18333186426" style={{ fontSize: "clamp(26px,3.6vw,36px)", fontWeight: 900, letterSpacing: "-0.02em", color: "white", textDecoration: "none" }}>
                  1-833-318-6426
                </a>
              </p>
            </div>
            <div style={{ marginTop: 22 }}>
              <p style={eyebrow}>Email</p>
              <p style={{ marginTop: 8 }}>
                <a href={`mailto:${SUPPORT_EMAIL}`} style={{ fontSize: 18, fontWeight: 600, color: "white", textDecoration: "none" }}>{SUPPORT_EMAIL}</a>
              </p>
            </div>
            <div style={{ marginTop: 22 }}>
              <p style={eyebrow}>Port Lavaca, TX · in person by appointment</p>
              <p style={{ marginTop: 8 }}>
                <a href={OFFICE_MAP_URL} target="_blank" rel="noreferrer" style={{ fontSize: 18, fontWeight: 600, color: "white", textDecoration: "none" }}>{OFFICE_ADDRESS}</a>
              </p>
              <p style={{ color: MUT, fontSize: 15, marginTop: 8 }}>In-person appointments are also available. Pick a time that works for you.</p>
              <p style={{ ...eyebrow, marginTop: 22 }}>Spring, TX · Saturday &amp; Sunday only</p>
              <p style={{ marginTop: 8 }}>
                <a href={SPRING_MAP_URL} target="_blank" rel="noreferrer" style={{ fontSize: 18, fontWeight: 600, color: "white", textDecoration: "none" }}>{SPRING_ADDRESS}</a>
              </p>
              <p style={{ color: MUT, fontSize: 15, marginTop: 8 }}>Spring appointments are weekends only: Saturday and Sunday. Choose a Saturday or Sunday when you book.</p>
              <p style={{ ...eyebrow, marginTop: 22 }}>Virtual · worldwide</p>
              <p style={{ marginTop: 8, fontSize: 18, fontWeight: 600, color: "white" }}>Video appointments, wherever you are</p>
              <p style={{ color: MUT, fontSize: 15, marginTop: 8 }}>Not in Texas? Meet us by video on UnicoOS. Book a time and we send you the link. It opens in your browser: no account, no download.</p>
              <a href={BOOKING_URL} target="_blank" rel="noreferrer"
                style={{ display: "inline-block", marginTop: 14, background: GOLD, color: "#120c00", fontWeight: 700, fontSize: 15.5, padding: "13px 22px", borderRadius: 12, textDecoration: "none" }}>
                Book in person or by video →
              </a>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 26 }}>
              <BuyButton product="launch-special" label={`Order the Launch Special — ${priceLabel("launch-special")}`}
                style={{ background: GOLD, color: "#120c00", fontWeight: 700, fontSize: 15.5, padding: "14px 22px", borderRadius: 12, border: "none", cursor: "pointer" }} />
              <BuyButton product="custom-unicoos" label="Get Custom UnicoOS — $2,000/mo"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.16)", color: "white", fontWeight: 700, fontSize: 15.5, padding: "14px 22px", borderRadius: 12, cursor: "pointer" }} />
            </div>
          </div>
          <div style={{ ...cardBase, borderRadius: 20, padding: "clamp(26px,4vw,38px)" }}>
            <h3 style={{ fontSize: 22, fontWeight: 900, letterSpacing: "-0.02em", marginBottom: 6 }}>Request a callback</h3>
            <p style={{ color: MUT, fontSize: 15, marginBottom: 20 }}>Leave your number. We call you in the evening window.</p>
            <CallbackForm />
          </div>
        </div>

        {/* Our UnicoCard: scan it, save it, or open it */}
        <div id="card" style={{ ...wrap, marginTop: 28 }}>
          <div style={{ ...cardBase, borderRadius: 20, padding: "clamp(24px,4vw,36px)", display: "flex", flexWrap: "wrap", gap: 28, alignItems: "center" }}>
            <a href={UNICOCARD_URL} target="_blank" rel="noreferrer" aria-label="Open the E1 Unico UnicoCard"
              style={{ background: "white", borderRadius: 16, padding: 12, lineHeight: 0, flex: "0 0 auto" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={UNICOCARD_QR_SRC} alt="QR code for the E1 Unico UnicoCard" width={168} height={168} loading="lazy" style={{ display: "block", width: 168, height: 168 }} />
            </a>
            <div style={{ flex: "1 1 280px", minWidth: 0 }}>
              <p style={eyebrow}>Our UnicoCard</p>
              <h3 style={{ fontSize: 24, fontWeight: 900, letterSpacing: "-0.02em", marginTop: 8 }}>Keep E1 Unico in your phone.</h3>
              <p style={{ color: MUT, fontSize: 15.5, marginTop: 8 }}>
                Scan the code with your camera, or save the contact. Phone, email, address and the booking link, all in one place.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 18 }}>
                <a href={UNICOCARD_VCF_URL} download="E1-Unico-Corporation.vcf"
                  style={{ background: GOLD, color: "#120c00", fontWeight: 700, fontSize: 15, padding: "13px 20px", borderRadius: 12, textDecoration: "none" }}>
                  Save contact
                </a>
                <a href={UNICOCARD_URL} target="_blank" rel="noreferrer"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.16)", color: "white", fontWeight: 700, fontSize: 15, padding: "13px 20px", borderRadius: 12, textDecoration: "none" }}>
                  Open the card
                </a>
                <a href={UNICOCARD_QR_SRC} download="E1-Unico-card-QR.png"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.16)", color: "white", fontWeight: 700, fontSize: 15, padding: "13px 20px", borderRadius: 12, textDecoration: "none" }}>
                  Download QR code
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: `1px solid ${LINE}`, padding: "48px 20px 32px", background: "#05050a" }}>
        <div style={wrap}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 24px", marginBottom: 20, fontSize: 13, justifyContent: "center" }}>
            <Link href="/work" style={{ color: MUT, textDecoration: "none", fontWeight: 600 }}>Our work</Link>
            <Link href="/services" style={{ color: MUT, textDecoration: "none", fontWeight: 600 }}>All services</Link>
            <a href="https://unicoos.app" target="_blank" rel="noreferrer" style={{ color: "#818cf8", textDecoration: "none", fontWeight: 600 }}>UnicoOS →</a>
            <Link href="/apps" style={{ color: MUT, textDecoration: "none", fontWeight: 600 }}>All Unico apps</Link>
            <a href="https://IndustrialDrip.Net" target="_blank" rel="noreferrer" style={{ color: "#f87171", textDecoration: "none", fontWeight: 600 }}>IndustrialDrip.Net →</a>
            <a href="tel:18333186426" style={{ color: GOLD, textDecoration: "none", fontWeight: 600 }}>1-833-E1-UNICO</a>
            <a href={BOOKING_URL} target="_blank" rel="noreferrer" style={{ color: GOLD, textDecoration: "none", fontWeight: 600 }}>Book an appointment</a>
            <a href={BOOKING_URL} target="_blank" rel="noreferrer" style={{ color: MUT, textDecoration: "none", fontWeight: 600 }}>Virtual appointments worldwide</a>
            <a href={OFFICE_MAP_URL} target="_blank" rel="noreferrer" style={{ color: MUT, textDecoration: "none", fontWeight: 600 }}>{OFFICE_ADDRESS}</a>
            <a href={SPRING_MAP_URL} target="_blank" rel="noreferrer" style={{ color: MUT, textDecoration: "none", fontWeight: 600 }}>{SPRING_ADDRESS} (Sat &amp; Sun)</a>
            <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: GOLD, textDecoration: "none", fontWeight: 600 }}>{SUPPORT_EMAIL}</a>
            <Link href="/legal/privacy" style={{ color: MUT2, textDecoration: "none", fontWeight: 600 }}>Privacy Policy</Link>
            <Link href="/legal/terms" style={{ color: MUT2, textDecoration: "none", fontWeight: 600 }}>Terms of Service</Link>
            <Link href="/trust" style={{ color: MUT2, textDecoration: "none", fontWeight: 600 }}>Trust &amp; Compliance</Link>
          </div>
          <nav aria-label="The Unico family" style={{ display: "flex", flexWrap: "wrap", gap: "6px 18px", marginBottom: 20, fontSize: 12.5, justifyContent: "center" }}>
            <span style={{ color: MUT2, fontWeight: 700 }}>The Unico family:</span>
            {UNICO_FAMILY.map((b) => (
              <a key={b.url} href={b.url} target="_blank" rel="noreferrer" style={{ color: MUT, textDecoration: "none" }}>{b.name}: {b.what}</a>
            ))}
          </nav>
          <p style={{ fontSize: 11.5, color: "#4b5563", textAlign: "center", lineHeight: 1.7 }}>
            © 2026 E1 Unico Corporation · LEI: 25490045C323WM1H6539 · SAM.gov Registered (UEI: YSEHX6CMMWA9) · BBB® Accredited · Texas · Building the Empire 🦅
          </p>
        </div>
      </footer>
    </main>
  );
}
