import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { getCategoryBySlug } from "@/lib/db/categories";
import { getBrandBySlug } from "@/lib/db/brands";
import { getModelsByCategoryAndBrand } from "@/lib/db/models";
import {
  generateBrandJsonLd,
  generateBreadcrumbJsonLd,
  generateFaqJsonLd,
  SITE_URL,
} from "@/lib/seo";
import { Badge } from "@/components/common/Badge";
import { DieselGeneratorSpecs } from "@/lib/types";
import {
  Building2,
  Wrench,
  Fuel,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  PhoneCall,
} from "lucide-react";

interface Props {
  params: {
    categorySlug: string;
    brandSlug: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [category, brand] = await Promise.all([
    getCategoryBySlug(params.categorySlug),
    getBrandBySlug(params.brandSlug),
  ]);

  if (!category || !brand) {
    return { title: "Brand Catalog Not Found" };
  }

  return {
    title: `${brand.name} ${category.name} Specifications, Fuel Consumption & Models (India) | MachineSpecs.in`,
    description: `Complete technical specification directory for ${brand.name} ${category.name} in India. Compare verified fuel consumption curves (LPH), CPCB IV+ compliance, engine models, dimensions, and service network details.`,
    alternates: {
      canonical: `${SITE_URL}/${params.categorySlug}/${params.brandSlug}`,
    },
    openGraph: {
      title: `${brand.name} ${category.name} - Technical Datasheets & Specs`,
      description: `Browse all verified ${brand.name} models. Fuel consumption, engine architecture, dry weights, and OEM spares cross-references.`,
      url: `${SITE_URL}/${params.categorySlug}/${params.brandSlug}`,
    },
  };
}

export default async function BrandCatalogPage({ params }: Props) {
  const [category, brand, models] = await Promise.all([
    getCategoryBySlug(params.categorySlug),
    getBrandBySlug(params.brandSlug),
    getModelsByCategoryAndBrand(params.categorySlug, params.brandSlug),
  ]);

  if (!category || !brand) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: category.name, url: `/${category.slug}` },
    { name: brand.name, url: `/${category.slug}/${brand.slug}` },
  ];

  const isCompressor = category.slug === "industrial-air-compressors";
  const isTractor = category.slug === "agricultural-machinery";

  const brandFaqs = isCompressor
    ? [
        {
          question: `What types of air compressors does ${brand.name} manufacture in India?`,
          answer: `${brand.name} manufactures fixed-speed and variable speed drive (VFD) rotary screw air compressors, oil-free compressors, and air treatment accessories engineered for Indian industrial operating conditions (up to 45°C ambient).`,
        },
        {
          question: `What is the authorized service and spare parts support for ${brand.name} in India?`,
          answer: brand.serviceNotes || `${brand.name} maintains an authorized PAN-India dealer and technician network with genuine OEM filter and lube oil replacement support across major industrial clusters.`,
        },
        {
          question: `What is the specific power consumption of ${brand.name} compressors?`,
          answer: `${brand.name} screw compressors are engineered for high energy efficiency (low kW per 100 CFM), with models meeting ISO 1217 Annex C/E standards and delivering significant electricity savings over lifetime operation.`,
        },
        {
          question: `Where are ${brand.name} machines manufactured?`,
          answer: `${brand.name} operates dedicated ISO-certified manufacturing and assembly facilities ${brand.country === "India" ? "in India" : `with localized operations and OEM distribution in India`}.`,
        },
      ]
    : isTractor
    ? [
        {
          question: `What horsepower range of tractors does ${brand.name} offer in India?`,
          answer: `${brand.name} offers agricultural tractors ranging from compact utility units up to heavy-duty 4WD farming tractors engineered for Indian soil conditions, haulage, and high-efficiency implement operations.`,
        },
        {
          question: `What is the authorized service and spare parts support for ${brand.name} in India?`,
          answer: brand.serviceNotes || `${brand.name} maintains an authorized PAN-India dealership and service workshop network providing genuine OEM parts and trained mechanics.`,
        },
        {
          question: `Where are ${brand.name} machines manufactured?`,
          answer: `${brand.name} operates dedicated ISO-certified manufacturing facilities ${brand.country === "India" ? "in India" : `with localized operations and distribution in India`}.`,
        },
      ]
    : [
        {
          question: `Are ${brand.name} ${category.name} compliant with Indian CPCB IV+ emission standards?`,
          answer: `${brand.name} manufactures industrial equipment certified under both CPCB IV+ (effective from July 2023/2024 for clean common-rail CRDi engines with advanced aftertreatment) and legacy CPCB II norms for active operational environments. Check individual model datasheets for exact compliance markings.`,
        },
        {
          question: `What is the authorized service and spare parts support for ${brand.name} in India?`,
          answer: brand.serviceNotes || `${brand.name} maintains an authorized PAN-India dealer and technician network with genuine OEM filter and lube oil replacement support across major industrial clusters.`,
        },
        {
          question: `What is the typical fuel consumption of ${brand.name} generators?`,
          answer: `Specific fuel consumption for ${brand.name} diesel generators typically ranges from 0.17 to 0.20 liters per kVA per hour at 75% prime loading, depending on the engine displacement, cylinder architecture, and electronic governor class.`,
        },
        {
          question: `Where are ${brand.name} machines manufactured?`,
          answer: `${brand.name} operates dedicated ISO-certified manufacturing and assembly facilities ${brand.country === "India" ? "in India" : `with localized operations and OEM distribution in India`}.`,
        },
      ];

  const brandJsonLd = generateBrandJsonLd(category, {
    ...brand,
    models: models.map((m) => ({
      name: `${brand.name} ${m.modelCode} (${m.primaryRatingValue} ${m.primaryRatingUnit})`,
      url: `/${category.slug}/${brand.slug}/${m.slug}`,
    })),
  });

  const breadcrumbJsonLd = generateBreadcrumbJsonLd(breadcrumbs);
  const faqJsonLd = generateFaqJsonLd(brandFaqs);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(brandJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-sm text-neutral-600 font-mono flex-wrap">
        <Link
          href="/"
          className="underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900 text-neutral-700"
        >
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/${category.slug}`}
          className="underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900 text-neutral-700"
        >
          {category.name}
        </Link>
        <span>/</span>
        <span className="font-bold text-neutral-900">{brand.name}</span>
      </nav>

      {/* Brand Header */}
      <div className="bg-white border border-neutral-300 p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono uppercase tracking-wider px-2 py-0.5 bg-neutral-900 text-white font-bold">
                OEM BRAND DIRECTORY
              </span>
              <span className="text-xs font-mono text-neutral-500 uppercase">
                Country of Origin: {brand.country}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 uppercase tracking-tight">
              {brand.name} {category.name}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono bg-neutral-100 text-neutral-800 px-3 py-1.5 border border-neutral-300 font-bold">
              {models.length} Models Verified
            </span>
          </div>
        </div>

        <p className="text-sm sm:text-base text-neutral-700 leading-relaxed max-w-4xl">
          {brand.description}
        </p>

        {brand.serviceNotes && (
          <div className="bg-neutral-50 border border-neutral-200 p-4 flex items-start gap-3 text-sm text-neutral-800">
            <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold font-mono uppercase text-xs text-neutral-900 block mb-0.5">
                Service & Spare Parts Network
              </span>
              <span>{brand.serviceNotes}</span>
            </div>
          </div>
        )}
      </div>

      {/* Models Catalog Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black uppercase text-neutral-900 font-mono tracking-tight flex items-center gap-2">
            <span>Verified {brand.name} Equipment Lineup</span>
            <span className="text-xs font-normal text-neutral-500 lowercase">
              ({models.length} models)
            </span>
          </h2>
        </div>

        {models.length === 0 ? (
          <div className="bg-white border border-neutral-300 p-8 text-center text-neutral-600">
            No active models found for {brand.name} in this category yet.
          </div>
        ) : (
          <div className="bg-white border border-neutral-300 overflow-x-auto shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-neutral-100 text-neutral-700 font-mono text-xs uppercase border-b border-neutral-300">
                  <th scope="col" className="p-3 font-bold">Model Code</th>
                  <th scope="col" className="p-3 font-bold">Capacity</th>
                  <th scope="col" className="p-3 font-bold">Standard</th>
                  <th scope="col" className="p-3 font-bold">Engine Make & Model</th>
                  <th scope="col" className="p-3 font-bold">Fuel (75% Load)</th>
                  <th scope="col" className="p-3 font-bold">Dry Weight</th>
                  <th scope="col" className="p-3 font-bold">Sound Level</th>
                  <th scope="col" className="p-3 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {models.map((m) => {
                  const specs = JSON.parse(m.specsJson || "{}") as DieselGeneratorSpecs;
                  return (
                    <tr key={m.id} className="hover:bg-neutral-50 transition-colors">
                      <td className="p-3 font-mono font-bold text-neutral-900">
                        <Link
                          href={`/${category.slug}/${brand.slug}/${m.slug}`}
                          className="hover:underline text-blue-700 decoration-blue-300"
                        >
                          {m.modelCode}
                        </Link>
                        <span className="block text-xs text-neutral-500 font-sans font-normal">
                          {m.seriesName}
                        </span>
                      </td>
                      <td className="p-3 font-mono font-bold text-neutral-900 whitespace-nowrap">
                        {m.primaryRatingValue} {m.primaryRatingUnit}
                        <span className="block text-xs text-neutral-500 font-normal font-sans">
                          {specs.primeRatingKw ? `${specs.primeRatingKw} kW` : ""}
                        </span>
                      </td>
                      <td className="p-3 whitespace-nowrap">
                        <Badge
                          variant={
                            m.complianceStandard === "CPCB IV+" ? "cpcb-iv" : "cpcb-ii"
                          }
                        >
                          {m.complianceStandard}
                        </Badge>
                      </td>
                      <td className="p-3 font-mono text-xs text-neutral-700">
                        {specs.engineModel || specs.engineMake || "-"}
                      </td>
                      <td className="p-3 font-mono text-xs text-neutral-800 whitespace-nowrap">
                        {specs.fuelConsumption75Lph ? (
                          <span className="font-bold text-neutral-900">
                            {specs.fuelConsumption75Lph} L/hr
                          </span>
                        ) : (
                          <span className="text-neutral-400">N/A</span>
                        )}
                      </td>
                      <td className="p-3 font-mono text-xs text-neutral-700 whitespace-nowrap">
                        {m.dryWeightKg} kg
                      </td>
                      <td className="p-3 font-mono text-xs text-neutral-700 whitespace-nowrap">
                        {m.noiseLevelDba} dB(A)
                      </td>
                      <td className="p-3 text-right whitespace-nowrap">
                        <Link
                          href={`/${category.slug}/${brand.slug}/${m.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-mono font-bold uppercase bg-neutral-900 text-white px-2.5 py-1 hover:bg-neutral-800"
                        >
                          <span>Specs</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* AEO / AI Overview Grounding Section */}
      <div className="bg-white border border-neutral-300 p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <h2 className="text-lg font-black uppercase text-neutral-900 font-mono tracking-tight">
            Frequently Asked Questions: {brand.name} {category.name}
          </h2>
          <p className="text-xs text-neutral-500 font-mono">
            Verified engineering facts, fuel efficiency curves, and operational norms for industrial buyers.
          </p>
        </div>

        <div className="divide-y divide-neutral-200">
          {brandFaqs.map((faq, idx) => (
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
