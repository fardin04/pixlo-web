import type { Metadata, Viewport } from "next";
import { Fraunces, DM_Sans, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { getServices } from "@/lib/db";
import type { Service } from "@/lib/types";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--f-head", axes: ["opsz"] });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--f-body" });
const hind = Hind_Siliguri({ subsets: ["bengali"], weight: ["400", "500", "600"], variable: "--f-bn" });

const description =
  "Pixlo is a digital studio in Bangladesh for small businesses: Facebook page setup, post design, captions, reels, Meta Ads and websites, with clear prices.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Pixlo | Facebook Page, Post Design, Reels & Websites in Bangladesh", template: "%s | Pixlo" },
  description,
  applicationName: site.name,
  keywords: ["Facebook page setup", "post design Bangladesh", "reels editing", "Meta Ads Bangladesh", "website design Bangladesh", "social media agency Dhaka", "Pixlo"],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: "/",
    title: "Pixlo | Your business, online-ready",
    description,
    images: [{ url: "/og.png", width: 1640, height: 624, alt: "Pixlo: page, post, reel, website" }],
  },
  twitter: { card: "summary_large_image", title: "Pixlo | Your business, online-ready", description, images: ["/og.png"] },
  robots: { index: true, follow: true },
  // Google Search Console ownership (meta tag method)
  verification: { google: "We7n_LeJYsbpCsbht1qXfen43CAa4O0G3OOWstTzSy8" },
};

export const viewport: Viewport = { themeColor: "#f7f1e8", width: "device-width", initialScale: 1 };

// Structured data so Google and AI search can read who Pixlo is and what it offers.
const jsonLd = (services: Service[]) => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#org`,
  name: site.name,
  url: `${site.url}/`,
  logo: `${site.url}/icon.png`,
  image: `${site.url}/og.png`,
  description,
  slogan: site.tagline,
  email: site.email,
  telephone: `+${site.whatsapp}`,
  areaServed: { "@type": "Country", name: "Bangladesh" },
  address: { "@type": "PostalAddress", addressCountry: "BD" },
  knowsLanguage: ["en", "bn"],
  paymentAccepted: site.payments.join(", "),
  sameAs: [site.facebook, site.instagram],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Pixlo services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.blurb },
    })),
  },
});

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const services = await getServices();
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} ${hind.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(services)).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
