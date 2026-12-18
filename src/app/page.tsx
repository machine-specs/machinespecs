import React from "react";
import Link from "next/link";
import { getAllCategories } from "@/lib/db/categories";
import { getFeaturedModels } from "@/lib/db/models";
import { getAllBrandsWithModelCount } from "@/lib/db/brands";
import { GlobalSearchBar } from "@/components/search/GlobalSearchBar";
import { Badge } from "@/components/common/Badge";
import { generateFaqJsonLd } from "@/lib/seo";
import {
  ArrowRight,
  Calculator,
  SlidersHorizontal,
  HelpCircle,
  CheckCircle2,
  ShieldCheck,
  Zap,
  GitCompare,
} from "lucide-react";

export const revalidate = 3600;

export default async function HomePage() {
  const [categories, featuredModels, brandCounts] = await Promise.all([
    getAllCategories(),
    getFeaturedModels(),
    getAllBrandsWithModelCount(),
  ]);

  const kvaQuickJumps = [
    { kva: "15 kVA", kw: "12 kW", slug: "15-kva", range: "Commercial retail, dental clinics, telecom nodes", models: 4 },
    { kva: "25 kVA", kw: "20 kW", slug: "25-kva", range: "Petrol pumps, cold storage units, workshops", models: 5 },
    { kva: "40 kVA", kw: "32 kW", slug: "40-kva", range: "Plastic injection, pharma labs, CNC shops", models: 3 },
    { kva: "62.5 kVA", kw: "50 kW", slug: "62-5-kva", range: "Standard industrial plants, machining centers", models: 5 },
    { kva: "82.5 kVA", kw: "66 kW", slug: "82-5-kva", range: "Mid-scale industrial plants, cold chains", models: 4 },
    { kva: "125 kVA", kw: "100 kW", slug: "125-kva", range: "Hospitals, mid-scale manufacturing plants", models: 5 },
    { kva: "250 kVA", kw: "200 kW", slug: "250-kva", range: "Foundries, cement grinding, continuous process", models: 5 },
    { kva: "500 kVA", kw: "400 kW", slug: "500-kva", range: "Heavy infrastructure, textile mills, high-rises", models: 3 },
  ];

  const homeFaqs = [
    {
      question: "What is MachineSpecs.in?",
      answer: "MachineSpecs.in is a standardized technical specification directory for industrial machinery, diesel generators, and commercial utility equipment in India. It enables plant engineers, procurement heads, and mechanics to compare verified fuel consumption curves, acoustic dimensions, CPCB IV+ compliance, and OEM filter cross-references.",
    },
    {
      question: "What is the difference between CPCB IV+ and CPCB II diesel generators in India?",
      answer: "CPCB IV+ (mandated by the Ministry of Environment, Forest and Climate Change) enforces approximately 90% reduction in Particulate Matter (PM) and significant cuts in NOx emissions compared to older CPCB II gensets. CPCB IV+ engines utilize electronic common rail (CRDi) injection and exhaust aftertreatment systems, legal for installation nationwide including Delhi-NCR CAQM zones.",
    },
    {
      question: "How is diesel generator fuel consumption measured?",
      answer: "Specific fuel consumption is rated in liters per hour (L/hr) at 50%, 75%, and 100% prime electrical loading. At 75% nominal load, modern Indian CRDi diesel generators consume approximately 0.17 to 0.19 liters per kVA per hour.",
    },
    {
      question: "Where can I find OEM spare parts and filter cross-references?",
      answer: "MachineSpecs.in provides direct cross-references between manufacturer OEM part numbers and aftermarket filters (Fleetguard, Donaldson, KOEL Care, Cummins genuine parts) on every equipment model datasheet.",
    },
  ];

  const faqJsonLd = generateFaqJsonLd(homeFaqs);

  return (
    <div className="space-y-10 pb-16">
      {/* Homepage FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Utilitarian Catalog Header */}
      <section className="bg-neutral-900 text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="max-w-4xl space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-mono uppercase tracking-wider px-2 py-0.5 bg-neutral-800 text-neutral-200 border border-neutral-700 font-bold">
                TECHNICAL SPECIFICATION DIRECTORY
              </span>
              <span className="text-sm text-neutral-400 font-mono">CPCB IV+ / CPCB II</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white uppercase">
              Machinery Technical Specifications
            </h1>

            <p className="text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
              Standardized engineering catalog for plant engineers, procurement managers, and mechanics. Rapid lookup of verified fuel consumption rates (L/hr), dry weights, canopy clearances, and OEM filter cross-references.
            </p>

            {/* Direct Search Bar */}
            <div className="pt-2 max-w-2xl">
              <GlobalSearchBar />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Primary Machinery Categories */}
        <section className="space-y-3">
          <div className="flex items-center justify-between border-b border-neutral-300 pb-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 font-mono">
              Equipment Categories
            </h2>
            <span className="text-xs text-neutral-600 font-mono">
              Standardized Datasets
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="bg-white border border-neutral-300 p-5 hover:border-neutral-900 transition-none flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-base text-neutral-900">
                      {cat.name}
                    </h3>
                    <Badge variant={cat.isActive ? "active" : "outline"}>
                      {cat.isActive ? `${cat._count?.models || 0} Models` : "Indexing"}
                    </Badge>
                  </div>
                  <p className="text-sm text-neutral-600 leading-normal line-clamp-3">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-200 mt-4 flex items-center justify-between">
                  <span className="text-xs font-mono text-neutral-600">
                    {cat.isActive ? "Verified Datasheets" : "In Verification"}
                  </span>
                  <Link
                    href={`/${cat.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-neutral-900 underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900"
                  >
                    <span>Browse Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Rapid Capacity Matrix: Diesel Generators */}
        <section className="border border-neutral-300 bg-white">
          <div className="bg-neutral-100 border-b border-neutral-300 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-neutral-900" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 font-mono">
                Generator Capacity Jump Matrix (India)
              </h2>
            </div>
            <span className="text-xs text-neutral-600 font-mono">
              Direct Cross-Brand Tier Filter
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200">
            {kvaQuickJumps.map((jump) => (
              <Link
                key={jump.slug}
                href={`/diesel-generators/rating/${jump.slug}`}
                className="p-4 hover:bg-neutral-50 transition-none flex flex-col justify-between group"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-black font-mono text-neutral-900 group-hover:underline">
                      {jump.kva}
                    </span>
                    <span className="text-xs font-mono text-neutral-500 font-bold">
                      {jump.kw}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    {jump.range}
                  </p>
                </div>
                <div className="pt-3 text-xs font-mono text-blue-700 group-hover:underline flex items-center gap-1">
                  <span>Compare {jump.kva} Models</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Benchmark Models Table */}
        <section className="space-y-3">
          <div className="flex items-center justify-between border-b border-neutral-300 pb-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 font-mono">
              Benchmark Industrial Equipment Datasheets
            </h2>
            <Link
              href="/diesel-generators"
              className="text-xs font-bold text-neutral-900 underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900 font-mono"
            >
              View Full Catalog ({featuredModels.length}+) →
            </Link>
          </div>

          <div className="table-mcmaster-container">
            <table className="table-mcmaster">
              <thead>
                <tr>
                  <th scope="col">Manufacturer &amp; Model</th>
                  <th scope="col">Series</th>
                  <th scope="col">Capacity</th>
                  <th scope="col">Compliance</th>
                  <th scope="col">Fuel @ 75% Load</th>
                  <th scope="col">Dry Weight</th>
                  <th scope="col">Noise @ 1m</th>
                  <th scope="col" className="text-right">Datasheet</th>
                </tr>
              </thead>
              <tbody>
                {featuredModels.map((m) => {
                  const specs = JSON.parse(m.specsJson || "{}");
                  return (
                    <tr key={m.id}>
                      <td className="font-bold text-neutral-900 whitespace-nowrap text-sm">
                        <Link
                          href={`/${m.category.slug}/${m.brand.slug}/${m.slug}`}
                          className="underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900 text-blue-700"
                        >
                          {m.brand.name} {m.modelCode}
                        </Link>
                      </td>
                      <td className="text-xs text-neutral-600 whitespace-nowrap font-mono">
                        {m.seriesName}
                      </td>
                      <td className="font-mono font-bold text-neutral-900 whitespace-nowrap text-sm">
                        {m.primaryRatingValue} {m.primaryRatingUnit}{" "}
                        <span className="text-neutral-500 font-normal text-xs">
                          ({specs.primeRatingKw || 0} kW)
                        </span>
                      </td>
                      <td>
                        <Badge variant={m.complianceStandard === "CPCB IV+" ? "cpcb-iv" : "cpcb-ii"}>
                          {m.complianceStandard}
                        </Badge>
                      </td>
                      <td className="font-mono font-bold text-neutral-900 whitespace-nowrap text-sm">
                        {specs.fuelConsumption75Lph ? `${specs.fuelConsumption75Lph} L/hr` : "—"}
                      </td>
                      <td className="font-mono text-neutral-800 whitespace-nowrap text-sm">
                        {m.dryWeightKg.toLocaleString("en-IN")} kg
                      </td>
                      <td className="font-mono text-neutral-800 whitespace-nowrap text-sm">
                        {m.noiseLevelDba} dB(A)
                      </td>
                      <td className="text-right whitespace-nowrap">
                        <Link
                          href={`/${m.category.slug}/${m.brand.slug}/${m.slug}`}
                          className="btn-mcmaster-primary text-xs py-1 px-3"
                        >
                          Specs →
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Engineering Calculators & Utilities */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white border border-neutral-300 p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-neutral-900" />
                <h3 className="text-base font-bold text-neutral-900">
                  Industrial kVA Sizing & Inrush Calculator
                </h3>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Calculate required generator kVA factoring in inductive motor starting inrush currents (DOL vs Star-Delta vs VFD), diversity factors, and ambient temperature derating.
              </p>
            </div>
            <div>
              <Link
                href="/tools/kva-sizing-calculator"
                className="btn-mcmaster-primary inline-flex items-center gap-1.5 text-xs py-2 px-3.5"
              >
                <span>Launch Sizing Calculator</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="bg-white border border-neutral-300 p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-neutral-900" />
                <h3 className="text-base font-bold text-neutral-900">
                  Side-by-Side Equipment Comparator
                </h3>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Pin up to 4 models across Kirloskar KOEL, Cummins, Mahindra Powerol, and Ashok Leyland to compare hourly diesel costs, canopy dimensions, and OEM filter part numbers.
              </p>
            </div>
            <div>
              <Link
                href="/compare"
                className="btn-mcmaster-secondary inline-flex items-center gap-1.5 text-xs py-2 px-3.5"
              >
                <span>Open Comparator</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Featured High-Intent Technical Comparisons (Striking Distance Movers) */}
        <section className="space-y-3">
          <div className="flex items-center justify-between border-b border-neutral-300 pb-2">
            <div className="flex items-center gap-2">
              <GitCompare className="w-4 h-4 text-neutral-800" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 font-mono">
                Popular Head-to-Head Technical Comparisons
              </h2>
            </div>
            <Link
              href="/compare"
              className="text-xs text-blue-700 hover:underline font-mono inline-flex items-center gap-1"
            >
              <span>Build Custom Comparison</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                title: "Cummins C125D5e vs Kirloskar KG1-125WS",
                category: "125 kVA Diesel Generator",
                slug: "cummins-c125d5e-125kva-vs-koel-kg1-125ws-125kva",
                highlight: "Fuel curves (21.5 vs 22.8 LPH), Stamford vs KOEL Alternator",
              },
              {
                title: "Cummins C62.5D5e vs Kirloskar KG1-62.5WS",
                category: "62.5 kVA Diesel Generator",
                slug: "cummins-c62-5d5e-62-5kva-vs-koel-kg1-62-5ws-62-5kva",
                highlight: "CRDi common rail injection, 12.2 LPH vs 12.5 LPH",
              },
              {
                title: "Kirloskar KG1-25WS vs Mahindra MP-25CP",
                category: "25 kVA Diesel Generator",
                slug: "koel-kg1-25ws-25kva-vs-mahindra-powerol-mp25cp-25kva",
                highlight: "Compact canopy footprint, 5.1 LPH vs 5.3 LPH fuel rate",
              },
              {
                title: "Cummins C15D5e vs Kirloskar KG1-15AS",
                category: "15 kVA Diesel Generator",
                slug: "cummins-c15d5e-15kva-vs-koel-kg1-15as-15kva",
                highlight: "Air-cooled vs liquid-cooled comparison, noise @ 1m",
              },
              {
                title: "Baudouin 4M11 vs Cummins C250D5e",
                category: "250 kVA Heavy Industrial",
                slug: "baudouin-4m11g275-5-250kva-vs-cummins-c250d5e-250kva",
                highlight: "Heavy continuous duty, French engineering vs Cummins PowerCommand",
              },
              {
                title: "ELGi EG 11 vs Atlas Copco GA 11 VSD+",
                category: "11 kW / 68 CFM Screw Compressor",
                slug: "atlas-copco-ga11-vsd-plus-vs-elgi-eg11-8-5-rotary-screw",
                highlight: "VFD energy efficiency vs Uptime airend reliability",
              },
            ].map((item) => (
              <Link
                key={item.slug}
                href={`/compare/${item.slug}`}
                className="bg-white border border-neutral-300 p-4 hover:border-neutral-900 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono text-neutral-500 uppercase font-bold">
                    {item.category}
                  </span>
                  <h3 className="text-sm font-bold text-neutral-900 font-mono group-hover:text-blue-700">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-600">
                    {item.highlight}
                  </p>
                </div>
                <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-mono font-bold text-neutral-900">
                  <span>Compare Specs</span>
                  <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-blue-700 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Indian OEMs & Brand Directory */}
        <section className="border border-neutral-300 bg-white">
          <div className="bg-neutral-100 border-b border-neutral-300 px-4 py-3 flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900 font-mono">
              Equipment Manufacturers & OEM Networks
            </h3>
            <span className="text-xs text-neutral-600 font-mono">
              Authorized Technical Coverage
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200">
            {brandCounts.map((brand) => (
              <div key={brand.id} className="p-5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-neutral-900 uppercase">
                    {brand.name}
                  </span>
                  <span className="text-[11px] font-mono px-1.5 py-0.5 border border-neutral-300 bg-neutral-100 text-neutral-800 font-bold">
                    {brand._count?.models || 0} Models
                  </span>
                </div>
                <p className="text-sm text-neutral-600 line-clamp-2">
                  {brand.description}
                </p>
                <div className="pt-1.5">
                  <Link
                    href={`/diesel-generators/${brand.slug}`}
                    className="text-sm font-bold text-blue-700 underline underline-offset-2 decoration-blue-300 hover:decoration-blue-700"
                  >
                    View {brand.name} Lineup →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Home Page AEO FAQs */}
        <section className="bg-white border border-neutral-300 p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <h2 className="text-base font-bold uppercase tracking-wider text-neutral-900 font-mono flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-neutral-800" />
              <span>Frequently Asked Questions & Technical Standards</span>
            </h2>
            <p className="text-xs text-neutral-500 font-mono">
              Overview of Indian industrial equipment regulations, fuel economic benchmarks, and specifications.
            </p>
          </div>

          <div className="divide-y divide-neutral-200">
            {homeFaqs.map((faq, idx) => (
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
        </section>

      </div>
    </div>
  );
}
