import type { Metadata } from "next";
import Link from "next/link";
import ServicesCatalog from "../components/ServicesCatalog";

export const metadata: Metadata = {
  title: "Services & Pricing — E1 Unico Corporation",
  description:
    "Every E1 Unico service with its price: business formation, websites, UnicoCare plans, career documents. Order online, we start within 24 hours.",
  alternates: { canonical: "/services" },
};

// A second home for the full catalogue, so it has a page of its own that can be
// linked and shared. The same catalogue still renders on the homepage — this
// page adds a route, it does not take anything off the homepage.
export default function ServicesPage() {
  return (
    <main style={{ paddingTop: 40 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>
        <Link href="/" style={{ color: "#9195AA", fontSize: 14, fontWeight: 600, textDecoration: "none" }}>
          ← Back to E1Unico.com
        </Link>
      </div>
      <ServicesCatalog anchorId="all-services" />
    </main>
  );
}
