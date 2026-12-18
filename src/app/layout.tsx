import type { Metadata } from "next";
import "./globals.css";
import { CompareProvider } from "@/context/CompareContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CompareFloatingBar } from "@/components/comparison/CompareFloatingBar";
import { LeadQuoteModal } from "@/components/modals/LeadQuoteModal";
import { SITE_NAME, SITE_URL, generateOrganizationJsonLd, generateWebSiteJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MachineSpecs.in | Industrial Machinery & Technical Specification Directory",
    template: "%s | MachineSpecs.in",
  },
  description:
    "Standardized technical specification directory for industrial machinery, diesel generators, and commercial equipment. Verified fuel consumption curves, physical clearances, and OEM filter cross-references.",
  keywords: [
    "diesel generator specifications india",
    "cpcb iv+ genset fuel consumption",
    "kirloskar dg set specs",
    "cummins india generator models",
    "mahindra powerol specs",
    "ashok leyland generator kva",
    "62.5 kva dg fuel consumption lph",
    "fleetguard filter cross reference",
    "industrial generator sizing calculator",
    "machinespecs india",
  ],
  authors: [{ name: "MachineSpecs.in Technical Team" }],
  openGraph: {
    title: SITE_NAME,
    description:
      "Utilitarian technical specification catalog for industrial machinery, diesel generators, and commercial equipment.",
    url: SITE_URL,
    siteName: "MachineSpecs.in",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/icon.svg`,
        width: 1200,
        height: 630,
        alt: "MachineSpecs.in Industrial Machinery Technical Directory",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description:
      "Standardized technical specification directory for industrial machinery, diesel generators, and commercial equipment in India.",
    site: "@machinespecsin",
    creator: "@machinespecsin",
  },
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const websiteJsonLd = generateWebSiteJsonLd();
  const organizationJsonLd = generateOrganizationJsonLd();

  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9788876805497531"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-neutral-50 text-neutral-900 font-sans">
        <CompareProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <CompareFloatingBar />
          <LeadQuoteModal />
          <Footer />
        </CompareProvider>
      </body>
    </html>
  );
}
