// Sites E1 Unico has built that are live, real client sites today (2026-12).
//
// Screenshots in /public/work were captured from the live sites at 1280x800.
// Re-capture them when a client redesigns, or the portfolio starts lying.
//
// Deliberately no invented metrics here. We say what was built and link to it;
// a visitor can click through and judge. Numbers go in only when a client
// gives us one we can stand behind.
//
// Ultra Plant Services is deliberately not listed either — Unico asked for it
// off the public portfolio (2026-12). Leave it off.
//
// DELIBERATELY NOT LISTED — these are built and deployed but are not shipped
// client work, and putting them here would be claiming something untrue:
//   loscharritos.vercel.app   carries a DEMO banner: "Preview site for Los
//                             Charritos — please don't place real orders here."
//   littledockside.vercel.app carries "This is a demo site — please do not
//                             place orders. Showcase only."
//   feastandfun.vercel.app    the business is "COMING SOON"; it has not opened.
// Move any of them in here once the banner comes off and the client signs off.

export type WorkItem = {
  slug: string;
  name: string;
  what: string;
  where: string;
  built: string[];
  url: string;
  /** true when the client is on their own domain rather than a vercel.app URL */
  ownDomain?: boolean;
};

// Order (Unico, 2026-12-07): Industrial Drip and Sabrina's first, then the others.
// Industrial Drip is Unico's own company (also on the homepage under Our Companies),
// listed here at his request.
export const WORK: WorkItem[] = [
  {
    slug: "industrial-drip",
    name: "Industrial Drip",
    what: "PPE and safety gear store",
    where: "Texas",
    built: ["Online store with a searchable catalogue of 10,000+ products", "On-site helper that answers gear questions", "Shop by trade, brand and category"],
    url: "https://industrialdrip.net",
    ownDomain: true,
  },
  {
    slug: "sabrinas-boarding-grooming",
    name: "Sabrina's Boarding & Grooming",
    what: "Pet boarding, day care and grooming",
    where: "Willis, TX",
    built: ["Services and prices for boarding, day care and grooming", "Stay and visit requests with a signed service agreement", "Client accounts with pet profiles, plus a tap-to-share UnicoCard"],
    url: "https://sabrinapetcare.unicoos.app",
  },
  {
    slug: "jl-effect",
    name: "J&L Effect",
    what: "Luxury home and business organization",
    where: "Houston, TX",
    built: ["Service packages with before and after work", "Tap-to-share UnicoCard for the owner", "Click to call from every section"],
    url: "https://jl-effect.vercel.app",
  },
  {
    slug: "chopimex-bordados",
    name: "ChopiMex Bordados",
    what: "Custom embroidery",
    where: "Texas",
    built: ["Spanish-language site, written for their customers", "Service catalogue with quote requests"],
    url: "https://chopimexbordados.vercel.app",
  },
];
