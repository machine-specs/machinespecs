import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { getCategoryBySlug } from "@/lib/db/categories";
import { getModelsByRating } from "@/lib/db/models";
import {
  generateRatingTierJsonLd,
  generateBreadcrumbJsonLd,
  generateFaqJsonLd,
  SITE_URL,
} from "@/lib/seo";
import { Badge } from "@/components/common/Badge";
import { DieselGeneratorSpecs } from "@/lib/types";
import {
  GitCompare,
  ArrowRight,
  Zap,
  HelpCircle,
  CheckCircle2,
} from "lucide-react";

interface Props {
  params: {
    categorySlug: string;
    ratingSlug: string;
  };
}

function parseRatingSlug(slug: string): { value: number; unit: string } | null {
  const match = slug.match(/^([0-9]+(?:-[0-9]+)?)-([a-z]+)$/i);
  if (!match) return null;
  const numStr = match[1].replace("-", ".");
  const val = parseFloat(numStr);
  const unit = match[2].toUpperCase();
  return isNaN(val) ? null : { value: val, unit };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const parsed = parseRatingSlug(params.ratingSlug);
  if (!parsed) return { title: "Rating Tier Not Found" };

  const category = await getCategoryBySlug(params.categorySlug);

  if (!category) return { title: "Category Not Found" };

  const isCompressor = category.slug === "industrial-air-compressors";
  const isTractor = category.slug === "agricultural-machinery";
  const isSolar = category.slug === "solar-inverters";
  const isFood = category.slug === "commercial-food-processing";

  const title = isFood
    ? `${parsed.value} ${parsed.unit} Commercial Food Processing Machinery (Specs & Throughput) | MachineSpecs.in`
    : isSolar
    ? `${parsed.value} ${parsed.unit} Solar Inverters (Specs & MPPT Comparison) | MachineSpecs.in`
    : isCompressor
    ? `${parsed.value} ${parsed.unit} Industrial Air Compressors (Specs, CFM & Comparison) | MachineSpecs.in`
    : isTractor
    ? `${parsed.value} ${parsed.unit} Tractors & Farm Equipment Specs (India) | MachineSpecs.in`
    : `${parsed.value} ${parsed.unit} Diesel Generators in India (CPCB IV+ Specs, Fuel & Comparison) | MachineSpecs.in`;

  const description = isFood
    ? `Technical directory and cross-brand comparison for ${parsed.value} ${parsed.unit} commercial food processing machinery in India (Jas Enterprise, Butler, Continental, Hobart, Kalsi, Cookman). Motor specs, throughput (kg/hr), SS304/SS316 food-grade metallurgy, and spare parts.`
    : isSolar
    ? `Technical directory and cross-brand comparison for ${parsed.value} ${parsed.unit} solar inverters in India. Compare MPPT count, DC input voltage range, efficiency, and BIS IS 16221 compliance.`
    : isCompressor
    ? `Technical directory and cross-brand comparison for ${parsed.value} ${parsed.unit} industrial rotary screw air compressors in India (ELGi, Atlas Copco, Ingersoll Rand, Kaeser). Free air delivery (CFM), motor ratings, pressure, and spare filters.`
    : isTractor
    ? `Technical specifications for ${parsed.value} ${parsed.unit} tractors in India. Engine HP, PTO horsepower, lifting capacity, and implement compatibility.`
    : `Technical directory and cross-brand comparison for ${parsed.value} ${parsed.unit} diesel generators in India (Kirloskar KOEL, Cummins, Mahindra Powerol, Ashok Leyland). Fuel consumption rates (LPH), weights, and dimensions.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/${params.categorySlug}/rating/${params.ratingSlug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${params.categorySlug}/rating/${params.ratingSlug}`,
    },
  };
}

export default async function RatingTierPage({ params }: Props) {
  const parsed = parseRatingSlug(params.ratingSlug);
  if (!parsed) notFound();

  const category = await getCategoryBySlug(params.categorySlug);
  if (!category) notFound();

  const models = await getModelsByRating(category.slug, parsed.value);

  if (models.length === 0) {
    notFound();
  }

  const isCompressor = category.slug === "industrial-air-compressors";
  const isTractor = category.slug === "agricultural-machinery";
  const isGenerator = !isCompressor && !isTractor;

  const primeKwEquivalent = (parsed.value * 0.8).toFixed(1);
  const avgFuel75 = (parsed.value * 0.18).toFixed(1);

  const getTierApplications = (kva: number) => {
    if (kva <= 15) return "Commercial retail showrooms, bank branches, small telecom nodes, clinics, and residential apartments.";
    if (kva <= 25) return "Highway petrol pumps, medium cold rooms, CNC lathe shops, packaging units, and cold storages.";
    if (kva <= 40) return "Plastic injection molding plants, pharmaceutical compounding labs, supermarket chains, and regional offices.";
    if (kva <= 62.5) return "Standard industrial workhorse. Machine shops running multiple CNC machining centers, 30 HP water pumping stations, hospitals, and garment units.";
    if (kva <= 125) return "Commercial complexes, medium textile spinning mills, food processing plants, and hospitals.";
    return "Heavy foundries, steel fabrication yards, cement grinding mills, commercial IT parks, and continuous process plants.";
  };

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: category.name, url: `/${category.slug}` },
    { name: `${parsed.value} ${parsed.unit} Tier`, url: `/${category.slug}/rating/${params.ratingSlug}` },
  ];

  const ratingFaqs = isCompressor
    ? [
        {
          question: `What motor power (HP / kW) is required for a ${parsed.value} ${parsed.unit} air compressor?`,
          answer: `Industrial rotary screw air compressors rated at ${parsed.value} ${parsed.unit} typically utilize an electric motor between ${Math.round(parsed.value * 0.15)} HP (${Math.round(parsed.value * 0.11)} kW) to ${Math.round(parsed.value * 0.22)} HP (${Math.round(parsed.value * 0.16)} kW) depending on the target working discharge pressure (7.5 bar to 13 bar).`,
        },
        {
          question: `Which brands manufacture ${parsed.value} ${parsed.unit} rotary screw compressors in India?`,
          answer: `Major OEM manufacturers offering ${parsed.value} ${parsed.unit} industrial screw compressors in India include ${Array.from(new Set(models.map((m) => m.brand.name))).join(", ")}.`,
        },
        {
          question: `What are typical applications for a ${parsed.value} ${parsed.unit} compressor?`,
          answer: `A ${parsed.value} ${parsed.unit} compressor delivers continuous compressed air for pneumatic tools, CNC automated machinery, automotive paint booths, packaging lines, and pharmaceutical cleanroom pneumatic systems.`,
        },
      ]
    : isTractor
    ? [
        {
          question: `What implements can a ${parsed.value} ${parsed.unit} tractor operate?`,
          answer: `In India, a ${parsed.value} ${parsed.unit} utility tractor operates 7 to 9-tyne cultivators, 2-bottom reversible MB plows, 5 to 6-foot rotavators, and multi-crop threshers with high fuel economy.`,
        },
        {
          question: `Which brands offer ${parsed.value} ${parsed.unit} tractors in India?`,
          answer: `Top agricultural equipment manufacturers offering ${parsed.value} ${parsed.unit} tractors include ${Array.from(new Set(models.map((m) => m.brand.name))).join(", ")}.`,
        },
      ]
    : [
        {
          question: `How much fuel does a ${parsed.value} ${parsed.unit} diesel generator consume per hour?`,
          answer: `At 75% prime loading, a standard ${parsed.value} ${parsed.unit} diesel generator typically consumes approximately ${avgFuel75} liters of high-speed diesel per hour (0.17 to 0.19 L/kVA-hr). At 100% full capacity, consumption increases to roughly ${(parsed.value * 0.23).toFixed(1)} L/hr depending on the engine displacement and CRDi injection map.`,
        },
        {
          question: `What electrical power can a ${parsed.value} ${parsed.unit} generator run?`,
          answer: `At the standard 0.8 lagging power factor, a ${parsed.value} ${parsed.unit} prime generator provides ${primeKwEquivalent} kW of continuous active electrical power. For motor starting, check connected inrush kVA or use our kVA Sizing Calculator.`,
        },
        {
          question: `Which brands manufacture ${parsed.value} ${parsed.unit} silent generators in India?`,
          answer: `Leading OEM manufacturers with verified ${parsed.value} ${parsed.unit} models include ${Array.from(new Set(models.map((m) => m.brand.name))).join(", ")}. All listed modern models are certified for Indian CPCB emission standards.`,
        },
        {
          question: `What are typical applications for ${parsed.value} ${parsed.unit} DG sets?`,
          answer: getTierApplications(parsed.value),
        },
      ];

  // Pairwise comparisons in this tier
  const tierPairs: Array<{
    pairSlug: string;
    modelA: typeof models[0];
    modelB: typeof models[0];
  }> = [];

  for (let i = 0; i < models.length; i++) {
    for (let j = i + 1; j < models.length; j++) {
      const mA = models[i];
      const mB = models[j];
      const [first, second] = mA.slug.localeCompare(mB.slug) < 0 ? [mA, mB] : [mB, mA];
      tierPairs.push({
        pairSlug: `${first.slug}-vs-${second.slug}`,
        modelA: first,
        modelB: second,
      });
    }
  }

  const jsonLd = generateRatingTierJsonLd(
    category.name,
    category.slug,
    parsed.value,
    parsed.unit,
    models.length,
    models.map((m) => ({
      name: `${m.brand.name} ${m.modelCode} (${m.primaryRatingValue} ${m.primaryRatingUnit})`,
      url: `/${category.slug}/${m.brand.slug}/${m.slug}`,
    }))
  );

  const breadcrumbJsonLd = generateBreadcrumbJsonLd(breadcrumbs);
  const faqJsonLd = generateFaqJsonLd(ratingFaqs);
  const compareAllUrl = `/compare?models=${models.map((m) => m.id).join(",")}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-neutral-600 font-mono flex-wrap">
        <Link href="/" className="underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900 text-neutral-700">
          Home
        </Link>
        <span>/</span>
        <Link href={`/${category.slug}`} className="underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900 text-neutral-700">
          {category.name}
        </Link>
        <span>/</span>
        <span className="font-bold text-neutral-900">
          {parsed.value} {parsed.unit} Tier
        </span>
      </nav>

      {/* Header Box */}
      <div className="bg-white border border-neutral-300 p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 font-bold">
              CAPACITY RATING DIRECTORY
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 uppercase">
              {parsed.value} {parsed.unit} {category.name} {isGenerator ? `(${primeKwEquivalent} kW)` : ""}
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
              Standard cross-brand engineering comparison across {Array.from(new Set(models.map((m) => m.brand.name))).slice(0, 4).join(", ")}. Performance parameters, acoustic footprint, dimensions, and OEM spares.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              href={compareAllUrl}
              className="btn-mcmaster-primary inline-flex items-center justify-center gap-2 text-xs py-2.5 px-4"
            >
              <GitCompare className="w-4 h-4" />
              <span>Compare All {models.length} Models Side-by-Side</span>
            </Link>
          </div>
        </div>

        {/* Quick Facts Strip */}
        <div className="pt-2 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
          <div className="bg-neutral-50 p-2.5 border border-neutral-200">
            <span className="text-neutral-500 uppercase block">
              {isGenerator ? "Active Power (0.8 PF)" : isCompressor ? "Free Air Delivery" : "Engine Output"}
            </span>
            <strong className="text-neutral-900 text-sm">
              {isGenerator ? `${primeKwEquivalent} kW` : isCompressor ? `${parsed.value} CFM` : `${parsed.value} HP`}
            </strong>
          </div>
          <div className="bg-neutral-50 p-2.5 border border-neutral-200">
            <span className="text-neutral-500 uppercase block">
              {isGenerator ? "Typical Fuel (75% Load)" : isCompressor ? "Working Pressure" : "Sump Capacity"}
            </span>
            <strong className="text-neutral-900 text-sm">
              {isGenerator ? `~${avgFuel75} Liters / hr` : isCompressor ? "7.5 - 10.0 Bar" : "Standard OEM"}
            </strong>
          </div>
          <div className="bg-neutral-50 p-2.5 border border-neutral-200">
            <span className="text-neutral-500 uppercase block">Standard Sound Level</span>
            <strong className="text-neutral-900 text-sm">&le; 75 dB(A) @ 1m</strong>
          </div>
        </div>
      </div>

      {/* Featured Snippet Definition Target */}
      <div className="bg-neutral-900 text-white border border-neutral-800 p-5 space-y-2">
        <div className="text-xs font-mono uppercase tracking-wider text-yellow-400 font-bold flex items-center gap-2">
          <Zap className="w-4 h-4" />
          <span>Quick Technical Answer: {parsed.value} {parsed.unit} {category.name} in India</span>
        </div>
        <p className="text-xs sm:text-sm text-neutral-300 font-sans leading-relaxed">
          {isGenerator ? (
            <>
              A <strong>{parsed.value} {parsed.unit} diesel generator</strong> delivers approximately <strong>{primeKwEquivalent} kW</strong> of continuous 3-phase prime electric power at a 0.8 lagging power factor. Typical fuel burn at 75% prime loading averages <strong>{avgFuel75} liters/hr</strong>. Leading manufacturers offering verified {parsed.value} kVA sets in India include {Array.from(new Set(models.map((m) => m.brand.name))).join(", ")}, fully certified under statutory CPCB IV+ emission standards.
            </>
          ) : isCompressor ? (
            <>
              An industrial <strong>{parsed.value} {parsed.unit} air compressor</strong> provides continuous compressed air delivery for manufacturing, CNC machinery, and pneumatic tools. Major manufacturers offering verified {parsed.value} CFM rotary screw units in India include {Array.from(new Set(models.map((m) => m.brand.name))).join(", ")}.
            </>
          ) : (
            <>
              In the <strong>{parsed.value} {parsed.unit} equipment category</strong>, leading manufacturers in India include {Array.from(new Set(models.map((m) => m.brand.name))).join(", ")}. Check individual model specifications below.
            </>
          )}
        </p>
      </div>

      {/* Cross-Brand Comparison Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-300 pb-2.5">
          <h2 className="text-base font-bold uppercase tracking-wider text-neutral-900 font-mono">
            {parsed.value} {parsed.unit} Models Lineup in India
          </h2>
          <span className="text-xs text-neutral-600 font-mono">
            {models.length} Verified Datasheets
          </span>
        </div>

        <div className="bg-white border border-neutral-300 overflow-x-auto shadow-sm">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-neutral-100 text-neutral-700 font-mono text-xs uppercase border-b border-neutral-300">
                <th scope="col" className="p-3 font-bold">Manufacturer / Model</th>
                <th scope="col" className="p-3 font-bold">Standard</th>
                <th scope="col" className="p-3 font-bold">Engine Make &amp; Model</th>
                <th scope="col" className="p-3 font-bold">Fuel (75% Load)</th>
                <th scope="col" className="p-3 font-bold">Dry Weight</th>
                <th scope="col" className="p-3 font-bold">Canopy (L×W×H mm)</th>
                <th scope="col" className="p-3 font-bold">Noise @ 1m</th>
                <th scope="col" className="p-3 font-bold text-right">Datasheet</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {models.map((m) => {
                const specs = JSON.parse(m.specsJson || "{}") as DieselGeneratorSpecs;
                return (
                  <tr key={m.id} className="hover:bg-neutral-50">
                    <td className="p-3 font-mono">
                      <Link
                        href={`/${category.slug}/${m.brand.slug}/${m.slug}`}
                        className="font-bold text-blue-700 hover:underline block"
                      >
                        {m.brand.name} {m.modelCode}
                      </Link>
                      <span className="text-xs text-neutral-500 font-sans">{m.seriesName}</span>
                    </td>
                    <td className="p-3 whitespace-nowrap">
                      <Badge variant={m.complianceStandard === "CPCB IV+" ? "cpcb-iv" : "cpcb-ii"}>
                        {m.complianceStandard}
                      </Badge>
                    </td>
                    <td className="p-3 font-mono text-xs text-neutral-700">
                      {specs.engineModel || specs.engineMake || "-"}
                    </td>
                    <td className="p-3 font-mono text-xs text-neutral-800 whitespace-nowrap">
                      {specs.fuelConsumption75Lph ? (
                        <span className="font-bold text-neutral-900">{specs.fuelConsumption75Lph} L/h</span>
                      ) : (
                        <span className="text-neutral-400">N/A</span>
                      )}
                    </td>
                    <td className="p-3 font-mono text-xs text-neutral-700 whitespace-nowrap">
                      {m.dryWeightKg} kg
                    </td>
                    <td className="p-3 font-mono text-xs text-neutral-700 whitespace-nowrap">
                      {m.lengthMm} × {m.widthMm} × {m.heightMm}
                    </td>
                    <td className="p-3 font-mono text-xs text-neutral-700 whitespace-nowrap">
                      {m.noiseLevelDba} dB(A)
                    </td>
                    <td className="p-3 text-right whitespace-nowrap">
                      <Link
                        href={`/${category.slug}/${m.brand.slug}/${m.slug}`}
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
      </div>

      {/* High-Intent Head-to-Head Comparison Links (Striking Distance Movers) */}
      {tierPairs.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-neutral-300 pb-2">
            <h2 className="text-base font-bold uppercase tracking-wider text-neutral-900 font-mono flex items-center gap-2">
              <GitCompare className="w-4 h-4 text-neutral-700" />
              <span>Head-to-Head Model Comparisons ({parsed.value} {parsed.unit})</span>
            </h2>
            <span className="text-xs text-neutral-500 font-mono">{tierPairs.length} Direct Comparisons</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {tierPairs.map((pair) => (
              <Link
                key={pair.pairSlug}
                href={`/compare/${pair.pairSlug}`}
                className="bg-white border border-neutral-300 p-4 hover:border-neutral-900 hover:shadow-sm transition-all flex flex-col justify-between group"
              >
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono text-neutral-500 uppercase">
                    {pair.modelA.brand.name} vs {pair.modelB.brand.name}
                  </div>
                  <h3 className="text-sm font-bold text-neutral-900 font-mono group-hover:text-blue-700">
                    {pair.modelA.modelCode} vs {pair.modelB.modelCode}
                  </h3>
                  <p className="text-xs text-neutral-600 line-clamp-2">
                    Side-by-side fuel consumption, engine architecture, canopy dimensions, and noise levels.
                  </p>
                </div>
                <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-mono font-bold text-neutral-900">
                  <span>Compare Specs</span>
                  <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-blue-700 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Fuel Consumption & Compliance Reference */}
      {isGenerator && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white border border-neutral-300 p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono">
              Specific Fuel Consumption (SFC) Standards
            </div>
            <p className="text-sm text-neutral-700 leading-relaxed">
              In the {parsed.value} {parsed.unit} bracket, modern Indian CPCB IV+ common-rail (CRDi) engines typically consume approximately 0.17 to 0.19 liters of high-speed diesel per kVA per hour at 75% prime loading. Running at less than 40% load for extended periods is not recommended due to wet stacking risk.
            </p>
          </div>

          <div className="bg-white border border-neutral-300 p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono">
              CPCB IV+ Emission Compliance
            </div>
            <p className="text-sm text-neutral-700 leading-relaxed">
              Mandated by MoEFCC, CPCB IV+ requires strict NOx and Particulate Matter (PM) cuts (~90% lower PM compared to older CPCB II gensets). CPCB IV+ units are permitted to operate in sensitive areas including Delhi NCR under CAQM guidelines.
            </p>
          </div>
        </div>
      )}

      {/* AEO Frequently Asked Questions */}
      <div className="bg-white border border-neutral-300 p-6 space-y-5">
        <div className="space-y-1">
          <h2 className="text-base font-bold uppercase tracking-wider text-neutral-900 font-mono flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-neutral-800" />
            <span>Frequently Asked Questions: {parsed.value} {parsed.unit} {category.name}</span>
          </h2>
          <p className="text-xs text-neutral-500 font-mono">
            Engineering specifications, operating economics, and selection guidance for Indian industrial facilities.
          </p>
        </div>

        <div className="divide-y divide-neutral-200">
          {ratingFaqs.map((faq, idx) => (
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
