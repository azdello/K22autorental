import "./globals.css";
import type { Metadata } from "next";
import PageTransition from "./components/PageTransition";
import FxLayer from "./components/FxLayer";
import ClusterHeader from "./components/ClusterHeader";
import Link from "next/link";

const siteUrl = "https://k22autorentals.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "K22 Auto Rentals | Vehicle Rentals in Victoria",
    template: "%s | K22 Auto Rentals",
  },
  description:
    "K22 Auto Rentals: reliable vehicle rentals for personal use, delivery work, and taxi-ready sedans & SUVs across Victoria. Pickup in Cairnlea. Call 0430 277 558.",
  keywords: [
    "car rental Victoria",
    "vehicle hire Cairnlea",
    "taxi rental Melbourne",
    "delivery vehicle rental",
    "K22 Auto Rentals",
    "car hire Melbourne west",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: siteUrl,
    siteName: "K22 Auto Rentals",
    title: "K22 Auto Rentals | Vehicle Rentals in Victoria",
    description:
      "Personal use, delivery-ready, and taxi-ready vehicle rentals across Victoria. Pickup in Cairnlea. Call 0430 277 558.",
    images: [
      {
        url: "/k22-logo.png",
        width: 1200,
        height: 630,
        alt: "K22 Auto Rentals",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "K22 Auto Rentals | Vehicle Rentals in Victoria",
    description:
      "Personal use, delivery-ready, and taxi-ready vehicle rentals across Victoria. Call 0430 277 558.",
    images: ["/k22-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "oPFxWbx7TUUwc75ypXrAq-M03nkSdVVLv9D-s2Ne_XM",
  },
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  name: "K22 Auto Rentals",
  image: `${siteUrl}/k22-logo.png`,
  url: siteUrl,
  telephone: "+61430277558",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cairnlea",
    addressRegion: "VIC",
    addressCountry: "AU",
  },
  areaServed: "Victoria, Australia",
  priceRange: "$$",
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Product", name: "Personal use vehicle rental" } },
    { "@type": "Offer", itemOffered: { "@type": "Product", name: "Delivery-ready vehicle rental" } },
    { "@type": "Offer", itemOffered: { "@type": "Product", name: "Taxi-ready sedan rental" } },
    { "@type": "Offer", itemOffered: { "@type": "Product", name: "Taxi-ready SUV rental" } },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <FxLayer />
        <PageTransition />
        <ClusterHeader />

        {/* Page */}
        <main className="container pt-6 pb-16 sm:pt-10 sm:pb-20">{children}</main>

        {/* Footer */}
        <footer className="hairline mt-20">
          <div className="container py-14">
            <div className="grid gap-10 sm:grid-cols-[1.3fr_1fr]">
              <div>
                <div className="display text-xl">K22 Auto Rentals</div>
                <p className="mt-4 text-sm text-[var(--muted)] leading-relaxed max-w-sm">
                  Personal rentals, delivery-ready vehicles, and taxi-ready
                  sedans &amp; SUVs, dispatched out of Cairnlea, VIC.
                </p>
              </div>

              <div className="sm:text-right">
                <div className="eyebrow sm:justify-end">Call to book</div>
                <a href="tel:0430277558" className="mono odoPhone" aria-label="Call 0430 277 558">
                  {"0430 277 558".split("").map((ch, n) =>
                    ch === " " ? <span key={n} className="sp" /> : <span key={n}>{ch}</span>
                  )}
                </a>
                <div className="mt-5 flex flex-wrap gap-2.5 sm:justify-end">
                  <Link href="/fleet" className="btnOutline text-xs h-10 px-4">
                    Fleet
                  </Link>
                  <Link
                    href="/choose-us"
                    className="btnOutline text-xs h-10 px-4"
                  >
                    Choose Us
                  </Link>
                  <Link
                    href="/enquiry"
                    className="btnOutline text-xs h-10 px-4"
                  >
                    Enquiry
                  </Link>
                </div>
              </div>
            </div>

            <div className="hairline mt-10 pt-6 text-xs text-[var(--muted-2)]">
              &copy; {new Date().getFullYear()} K22 Auto Rentals. All rights
              reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
