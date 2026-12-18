import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { getAllModelSummaries } from "@/lib/db/models";
import { KvaSizingCalculator } from "@/components/tools/KvaSizingCalculator";
import {
  SITE_URL,
  generateBreadcrumbJsonLd,
  generateFaqJsonLd,
} from "@/lib/seo";
import { HelpCircle, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Industrial DG kVA Sizing & Load Calculator | MachineSpecs.in",
  description:
    "Interactive industrial diesel generator kVA load calculator. Accurately size generator capacity for factory motors (DOL/Star-Delta/VFD inrush), HVAC chillers, pumps, and continuous 75% load efficiency with database recommendations.",
  alternates: {
    canonical: `${SITE_URL}/tools/kva-sizing-calculator`,
  },
  openGraph: {
    title: "Industrial DG kVA Sizing Calculator (India)",
    description:
      "Calculate required generator kVA rating for factory machines, water pumps, and air conditioning with motor starting current multipliers.",
    url: `${SITE_URL}/tools/kva-sizing-calculator`,
  },
};

export default async function KvaSizingCalculatorPage() {
  const models = await getAllModelSummaries();

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Engineering Tools", url: "/tools/kva-sizing-calculator" },
    { name: "Industrial kVA Sizing Calculator", url: "/tools/kva-sizing-calculator" },
  ];

  const calculatorFaqs = [
    {
      question: "How do I calculate generator kVA from kilowatts (kW)?",
      answer: "To convert kilowatts (kW) to generator kVA, divide kW by the operating power factor (typically 0.8 lagging for commercial and industrial loads). Formula: kVA = kW / 0.8. For example, a 50 kW load requires at least 62.5 kVA prime capacity.",
    },
    {
      question: "What inrush current multiplier should be used for motor starting?",
      answer: "Direct-On-Line (DOL) motor starters draw 6x to 7x rated running current at startup. Star-Delta starters draw approximately 3x running current. Variable Frequency Drives (VFDs) and Soft Starters require only 1.2x to 1.5x running current, preventing severe generator voltage drops.",
    },
    {
      question: "Why should a diesel generator not operate below 40% load?",
      answer: "Running a diesel generator below 30-40% prime load for prolonged periods leads to 'wet stacking' (unburnt fuel buildup in the exhaust manifold and turbocharger, carbon glazing on cylinder liners, and excessive lube oil consumption). Generators operate most efficiently between 60% and 80% load.",
    },
    {
      question: "How do temperature and altitude affect generator sizing in India?",
      answer: "Most Indian diesel generators are standard-rated at 40°C ambient temperature and up to 1,000 meters above sea level (ISO 8528 standard reference). In hot industrial regions (exceeding 45°C) or high-altitude installations, derating factors of 2% to 5% per 5°C or 300m elevation must be calculated.",
    },
  ];

  const breadcrumbJsonLd = generateBreadcrumbJsonLd(breadcrumbs);
  const faqJsonLd = generateFaqJsonLd(calculatorFaqs);

  const softwareAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Industrial Generator kVA Sizing Calculator",
    applicationCategory: "EngineeringApplication",
    operatingSystem: "All",
    url: `${SITE_URL}/tools/kva-sizing-calculator`,
    description: "Engineering utility to calculate required electrical generator kVA sizing considering motor starting inrush currents and diversity factors.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs font-mono text-neutral-600">
        <Link href="/" className="hover:text-neutral-900 underline underline-offset-2 decoration-neutral-300">
          Home
        </Link>
        <span>/</span>
        <span className="text-neutral-500">Engineering Tools</span>
        <span>/</span>
        <span className="font-bold text-neutral-900">Industrial kVA Sizing Calculator</span>
      </nav>

      <KvaSizingCalculator models={models} />

      {/* Calculator FAQs for AEO & Educational Snippets */}
      <div className="bg-white border border-neutral-300 p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <h2 className="text-base font-bold uppercase tracking-wider text-neutral-900 font-mono flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-neutral-800" />
            <span>Industrial Electrical Sizing Guide &amp; Technical Rules</span>
          </h2>
          <p className="text-xs text-neutral-500 font-mono">
            Key electrical principles, power factor calculations, and motor inrush safety factors.
          </p>
        </div>

        <div className="divide-y divide-neutral-200">
          {calculatorFaqs.map((faq, idx) => (
            <div key={idx} className="py-4 space-y-1.5">
              <h3 className="text-sm font-bold text-neutral-900 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>{faq.question}</span>
              </h3>
              <p className="text-sm text-neutral-700 pl-6 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
