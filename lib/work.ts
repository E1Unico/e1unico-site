// Sites E1 Unico has built that are live, real client sites today (2026-12).
//
// Screenshots in /public/work were captured from the live sites at 1280x800.
// Re-capture them when a client redesigns, or the portfolio starts lying.
//
// Deliberately no invented metrics here. We say what was built and link to it;
// a visitor can click through and judge. Numbers go in only when a client
// gives us one we can stand behind.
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

export const WORK: WorkItem[] = [
  {
    slug: "ultra-plant-services",
    name: "Ultra Plant Services",
    what: "Industrial services, safety and staffing",
    where: "Texas",
    built: ["Multi-service site on its own domain", "Service pages for industrial, safety and staffing", "Second domain pointed at the main site"],
    url: "https://www.ultraplantservices.com",
    ownDomain: true,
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
