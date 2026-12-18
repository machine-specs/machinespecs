import React from "react";
import { notFound, redirect } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import {
  getModelsByIdsOrSlugs,
  getModelsByRating,
  getComparisonPairs,
  ModelRecord,
} from "@/lib/db/models";
import {
  generateComparisonJsonLd,
  generateBreadcrumbJsonLd,
  generateFaqJsonLd,
  SITE_URL,
} from "@/lib/seo";
import { Badge } from "@/components/common/Badge";
import { DieselGeneratorSpecs } from "@/lib/types";
import {
  GitCompare,
  ArrowRight,
  CheckCircle2,
  Scale,
  Zap,
  Fuel,
  Volume2,
  Maximize2,
  Wrench,
  Building2,
  FileDown,
  HelpCircle,
  TrendingDown,
} from "lucide-react";

interface Props {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const parts = params.slug.split("-vs-");
  if (parts.length !== 2) {
    return { title: "Comparison Not Found" };
  }

  const models = await getModelsByIdsOrSlugs([parts[0], parts[1]]);
  if (models.length !== 2) {
    return { title: "Equipment Models Not Found" };
  }

  const modelA = models.find((m) => m.slug === parts[0]) || models[0];
  const modelB = models.find((m) => m.slug === parts[1]) || models[1];

  const ratingStr = `${modelA.primaryRatingValue} ${modelA.primaryRatingUnit}`;
  const title = `${modelA.brand.name} ${modelA.modelCode} vs ${modelB.brand.name} ${modelB.modelCode} (${ratingStr}) Comparison | MachineSpecs.in`;
  const description = `Direct engineering comparison: ${modelA.brand.name} ${modelA.modelCode} vs ${modelB.brand.name} ${modelB.modelCode} (${ratingStr}). Compare fuel consumption (LPH), engine displacement, canopy dimensions, acoustic noise, and OEM spare parts.`;
  const canonicalUrl = `${SITE_URL}/compare/${params.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${modelA.brand.name} ${modelA.modelCode} vs ${modelB.brand.name} ${modelB.modelCode} Specs`,
      description,
      url: canonicalUrl,
    },
  };
}

export default async function ProgrammaticComparePage({ params }: Props) {
  const parts = params.slug.split("-vs-");
  if (parts.length !== 2) {
    notFound();
  }

  const models = await getModelsByIdsOrSlugs([parts[0], parts[1]]);
  if (models.length !== 2) {
    notFound();
  }

  // Canonical ordering: if someone accesses b-vs-a instead of a-vs-b
  const [firstSlug, secondSlug] = [parts[0], parts[1]].sort();
  if (parts[0] !== firstSlug) {
    redirect(`/compare/${firstSlug}-vs-${secondSlug}`);
  }

  const modelA = models.find((m) => m.slug === parts[0])!;
  const modelB = models.find((m) => m.slug === parts[1])!;

  const specsA = JSON.parse(modelA.specsJson || "{}") as DieselGeneratorSpecs & Record<string, any>;
  const specsB = JSON.parse(modelB.specsJson || "{}") as DieselGeneratorSpecs & Record<string, any>;

  const category = modelA.category;
  const isGenerator = category.slug === "diesel-generators";
  const isCompressor = category.slug === "industrial-air-compressors";
  const isTractor = category.slug === "agricultural-machinery";

  // Comparison metrics calculations
  const fuelA = specsA.fuelConsumption75Lph || 0;
  const fuelB = specsB.fuelConsumption75Lph || 0;
  const fuelDelta = fuelA && fuelB ? Math.abs(fuelA - fuelB).toFixed(2) : null;
  const fuelWinner = fuelA && fuelB ? (fuelA < fuelB ? modelA : fuelB < fuelA ? modelB : null) : null;

  const liftA = specsA.hydraulicLiftCapacityKg || 0;
  const liftB = specsB.hydraulicLiftCapacityKg || 0;
  const liftDelta = liftA && liftB ? Math.abs(liftA - liftB) : null;
  const liftWinner = liftA && liftB ? (liftA > liftB ? modelA : liftB > liftA ? modelB : null) : null;

  const ptoA = specsA.ptoPowerHp || 0;
  const ptoB = specsB.ptoPowerHp || 0;
  const ptoDelta = ptoA && ptoB ? Math.abs(ptoA - ptoB).toFixed(1) : null;
  const ptoWinner = ptoA && ptoB ? (ptoA > ptoB ? modelA : ptoB > ptoA ? modelB : null) : null;

  const fadA = specsA.freeAirDeliveryCfm || modelA.primaryRatingValue || 0;
  const fadB = specsB.freeAirDeliveryCfm || modelB.primaryRatingValue || 0;

  const weightDelta = Math.abs(modelA.dryWeightKg - modelB.dryWeightKg);
  const lighterWinner = modelA.dryWeightKg < modelB.dryWeightKg ? modelA : modelB.dryWeightKg < modelA.dryWeightKg ? modelB : null;

  const noiseDelta = Math.abs(modelA.noiseLevelDba - modelB.noiseLevelDba).toFixed(1);
  const quieterWinner = modelA.noiseLevelDba < modelB.noiseLevelDba ? modelA : modelB.noiseLevelDba < modelA.noiseLevelDba ? modelB : null;

  // Other models in the same rating tier
  const tierModels = await getModelsByRating(category.slug, modelA.primaryRatingValue);
  const otherTierModels = tierModels.filter((m) => m.id !== modelA.id && m.id !== modelB.id);

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: category.name, url: `/${category.slug}` },
    {
      name: `${modelA.primaryRatingValue} ${modelA.primaryRatingUnit} Tier`,
      url: `/${category.slug}/rating/${modelA.primaryRatingValue.toString().replace(".", "-")}-${modelA.primaryRatingUnit.toLowerCase()}`,
    },
    { name: `${modelA.modelCode} vs ${modelB.modelCode}`, url: `/compare/${params.slug}` },
  ];

  const compareFaqs = isTractor
    ? [
        {
          question: `Which tractor has higher hydraulic lift capacity: ${modelA.brand.name} ${modelA.modelCode} or ${modelB.brand.name} ${modelB.modelCode}?`,
          answer: `The ${modelA.brand.name} ${modelA.modelCode} provides ${specsA.hydraulicLiftCapacityKg || "-"} kg hydraulic lift capacity, compared to ${specsB.hydraulicLiftCapacityKg || "-"} kg on the ${modelB.brand.name} ${modelB.modelCode}.${liftWinner && liftDelta ? ` The ${liftWinner.brand.name} provides ${liftDelta} kg greater lift capability for heavy tillage, rotavators, and reversible MB ploughs.` : " Both models feature identical hydraulic capacity."}`,
        },
        {
          question: `How do the engine displacement, torque, and PTO power compare?`,
          answer: `The ${modelA.brand.name} ${modelA.modelCode} is powered by a ${specsA.engineDisplacementCc || specsA.displacementCc || "-"} cc engine generating ${specsA.maxTorqueNm ? specsA.maxTorqueNm + " Nm torque" : "-"} with ${specsA.ptoPowerHp || "-"} HP PTO output. In comparison, the ${modelB.brand.name} ${modelB.modelCode} features a ${specsB.engineDisplacementCc || specsB.displacementCc || "-"} cc engine with ${specsB.maxTorqueNm ? specsB.maxTorqueNm + " Nm torque" : "-"} and ${specsB.ptoPowerHp || "-"} HP PTO output.`,
        },
        {
          question: `Are both tractors certified for Indian TREM emission standards?`,
          answer: `${modelA.brand.name} ${modelA.modelCode} complies with ${modelA.complianceStandard}, and ${modelB.brand.name} ${modelB.modelCode} complies with ${modelB.complianceStandard}. Both meet statutory Ministry of Road Transport and Highways (MoRTH) and CMVR agricultural emission regulations.`,
        },
        {
          question: `What are the maintenance filter and consumable spare part numbers?`,
          answer: `The ${modelA.brand.name} model uses ${modelA.consumables && modelA.consumables.length > 0 ? modelA.consumables.map((c) => `${c.partType} (${c.oemPartNumber})`).join(", ") : "standard OEM filters"}. The ${modelB.brand.name} model uses ${modelB.consumables && modelB.consumables.length > 0 ? modelB.consumables.map((c) => `${c.partType} (${c.oemPartNumber})`).join(", ") : "standard OEM filters"}. Both have widely distributed aftermarket equivalents across India.`,
        },
      ]
    : isCompressor
    ? [
        {
          question: `How does Free Air Delivery (FAD) and power efficiency compare between ${modelA.modelCode} and ${modelB.modelCode}?`,
          answer: `The ${modelA.brand.name} ${modelA.modelCode} delivers ${fadA} CFM at ${specsA.workingPressureBar || 8.5} Bar with a ${specsA.motorPowerKw || "-"} kW (${specsA.motorPowerHp || "-"} HP) motor, while the ${modelB.brand.name} ${modelB.modelCode} delivers ${fadB} CFM at ${specsB.workingPressureBar || 8.5} Bar with a ${specsB.motorPowerKw || "-"} kW (${specsB.motorPowerHp || "-"} HP) motor.`,
        },
        {
          question: `How do the dimensions, weight, and acoustic enclosure compare?`,
          answer: `The ${modelA.brand.name} measures ${modelA.lengthMm} × ${modelA.widthMm} × ${modelA.heightMm} mm at ${modelA.dryWeightKg} kg (${modelA.noiseLevelDba} dB(A)), while the ${modelB.brand.name} measures ${modelB.lengthMm} × ${modelB.widthMm} × ${modelB.heightMm} mm at ${modelB.dryWeightKg} kg (${modelB.noiseLevelDba} dB(A)).`,
        },
        {
          question: `What are the spare part and filter replacement options for both compressors?`,
          answer: `The ${modelA.brand.name} uses ${modelA.consumables && modelA.consumables.length > 0 ? modelA.consumables.map((c) => `${c.partType} (${c.oemPartNumber})`).join(", ") : "OEM filters"}. The ${modelB.brand.name} uses ${modelB.consumables && modelB.consumables.length > 0 ? modelB.consumables.map((c) => `${c.partType} (${c.oemPartNumber})`).join(", ") : "OEM filters"}. Both are compatible with Mann, Donaldson, and Sotras replacements.`,
        },
      ]
    : [
        {
          question: `Which is more fuel efficient: ${modelA.brand.name} ${modelA.modelCode} or ${modelB.brand.name} ${modelB.modelCode}?`,
          answer: isGenerator && fuelA && fuelB
            ? `At 75% prime electrical load, the ${fuelWinner ? fuelWinner.brand.name + " " + fuelWinner.modelCode : "both models"} delivers superior efficiency. ${modelA.brand.name} ${modelA.modelCode} consumes ${fuelA} L/hr versus ${fuelB} L/hr for the ${modelB.brand.name} ${modelB.modelCode} (a difference of ${fuelDelta} L/hr). Over 2,000 annual operating hours, this equals approximately ${(parseFloat(fuelDelta || "0") * 2000).toFixed(0)} liters of diesel savings.`
            : `Both models operate within optimal OEM consumption curves for the ${modelA.primaryRatingValue} ${modelA.primaryRatingUnit} capacity rating. Review the specific test load tables below for exact operating parameters.`,
        },
        {
          question: `How do the dimensions and weight compare between ${modelA.modelCode} and ${modelB.modelCode}?`,
          answer: `The ${modelA.brand.name} ${modelA.modelCode} measures ${modelA.lengthMm} × ${modelA.widthMm} × ${modelA.heightMm} mm with a dry weight of ${modelA.dryWeightKg} kg, while the ${modelB.brand.name} ${modelB.modelCode} measures ${modelB.lengthMm} × ${modelB.widthMm} × ${modelB.heightMm} mm at ${modelB.dryWeightKg} kg (${lighterWinner ? lighterWinner.brand.name + " is lighter by " + weightDelta + " kg" : "identical weight"}).`,
        },
        {
          question: `Are both ${modelA.modelCode} and ${modelB.modelCode} certified for CPCB IV+ in India?`,
          answer: `${modelA.brand.name} ${modelA.modelCode} is certified for ${modelA.complianceStandard}, and ${modelB.brand.name} ${modelB.modelCode} is certified for ${modelB.complianceStandard}. Both meet statutory industrial pollution control requirements in India.`,
        },
        {
          question: `What are the spare part and filter replacement options for both models?`,
          answer: `The ${modelA.brand.name} model uses ${modelA.consumables && modelA.consumables.length > 0 ? modelA.consumables.map((c) => `${c.partType} (${c.oemPartNumber})`).join(", ") : "standard OEM filters"}. The ${modelB.brand.name} model uses ${modelB.consumables && modelB.consumables.length > 0 ? modelB.consumables.map((c) => `${c.partType} (${c.oemPartNumber})`).join(", ") : "standard OEM filters"}. Both have widely distributed aftermarket equivalents (Fleetguard, Mann, Donaldson) across India.`,
        },
      ];

  const canonicalUrl = `${SITE_URL}/compare/${params.slug}`;
  const jsonLd = generateComparisonJsonLd(modelA, modelB, canonicalUrl);
  const breadcrumbJsonLd = generateBreadcrumbJsonLd(breadcrumbs);
  const faqJsonLd = generateFaqJsonLd(compareFaqs);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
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

      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-sm text-neutral-600 font-mono flex-wrap">
        <Link href="/" className="underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900 text-neutral-700">
          Home
        </Link>
        <span>/</span>
        <Link href={`/${category.slug}`} className="underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900 text-neutral-700">
          {category.name}
        </Link>
        <span>/</span>
        <Link
          href={`/${category.slug}/rating/${modelA.primaryRatingValue.toString().replace(".", "-")}-${modelA.primaryRatingUnit.toLowerCase()}`}
          className="underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900 text-neutral-700"
        >
          {modelA.primaryRatingValue} {modelA.primaryRatingUnit}
        </Link>
        <span>/</span>
        <span className="font-bold text-neutral-900">
          {modelA.modelCode} vs {modelB.modelCode}
        </span>
      </nav>

      {/* Header Banner */}
      <div className="bg-white border border-neutral-300 p-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <Badge variant="outline">{category.name}</Badge>
          <Badge variant="rating">{modelA.primaryRatingValue} {modelA.primaryRatingUnit} TIER</Badge>
          <span className="text-neutral-500 font-bold">CROSS-BRAND HEAD-TO-HEAD DATASHEET</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-neutral-900 uppercase tracking-tight">
              {modelA.brand.name} {modelA.modelCode} <span className="text-neutral-400 font-light">vs</span> {modelB.brand.name} {modelB.modelCode}
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 max-w-3xl leading-relaxed">
              Side-by-side engineering comparison across fuel efficiency curves, engine architecture, acoustic canopy footprint, dry operating weight, and OEM maintenance consumables in India.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={`/compare?models=${modelA.id},${modelB.id}`}
              className="btn-mcmaster-primary inline-flex items-center gap-2 text-xs py-2.5 px-4 font-mono uppercase"
            >
              <GitCompare className="w-4 h-4" />
              <span>Interactive Compare Tool</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Featured Snippet Target: Quick Answer Comparison Summary Card */}
      <div className="bg-neutral-900 text-white border-2 border-neutral-800 p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-neutral-700 pb-3">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-yellow-400" />
            <h2 className="text-sm font-bold uppercase tracking-wider font-mono text-yellow-400">
              Quick Answer: Engineering Verdict &amp; Key Differences
            </h2>
          </div>
          <span className="text-xs font-mono text-neutral-400">Position 0 Data Summary</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
          {/* Card 1: Primary Output Metric */}
          <div className="bg-neutral-800 p-4 border border-neutral-700 space-y-1">
            <span className="text-neutral-400 block uppercase">
              {isGenerator ? "Fuel at 75% Prime Load" : isCompressor ? "Free Air Delivery (FAD)" : isTractor ? "Engine Rating & Torque" : "Power Rating"}
            </span>
            <div className="flex items-baseline justify-between pt-1">
              <span className="font-bold text-white text-sm">
                {modelA.brand.name}: {fuelA ? `${fuelA} L/h` : isCompressor ? `${fadA} CFM` : isTractor ? `${modelA.primaryRatingValue} HP${specsA.maxTorqueNm ? ` (${specsA.maxTorqueNm} Nm)` : ""}` : `${modelA.primaryRatingValue} ${modelA.primaryRatingUnit}`}
              </span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-bold text-neutral-300 text-sm">
                {modelB.brand.name}: {fuelB ? `${fuelB} L/h` : isCompressor ? `${fadB} CFM` : isTractor ? `${modelB.primaryRatingValue} HP${specsB.maxTorqueNm ? ` (${specsB.maxTorqueNm} Nm)` : ""}` : `${modelB.primaryRatingValue} ${modelB.primaryRatingUnit}`}
              </span>
            </div>
            {fuelWinner && isGenerator && (
              <span className="text-green-400 text-xs inline-flex items-center gap-1 pt-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {fuelWinner.brand.name} is {fuelDelta} L/h more economical
              </span>
            )}
            {isCompressor && (
              <span className="text-neutral-400 text-xs pt-1 block">
                Rated at {specsA.workingPressureBar || 8.5} Bar working pressure
              </span>
            )}
            {isTractor && (
              <span className="text-neutral-400 text-xs pt-1 block">
                {specsA.engineDisplacementCc || "-"} cc vs {specsB.engineDisplacementCc || "-"} cc displacement
              </span>
            )}
          </div>

          {/* Card 2: Performance / Secondary Capability Metric */}
          <div className="bg-neutral-800 p-4 border border-neutral-700 space-y-1">
            <span className="text-neutral-400 block uppercase">
              {isTractor ? "Hydraulic Lift Capacity" : isCompressor ? "Motor Power" : "Acoustic Enclosure (Noise @ 1m)"}
            </span>
            <div className="flex items-baseline justify-between pt-1">
              <span className="font-bold text-white text-sm">
                {modelA.brand.name}: {isTractor ? `${specsA.hydraulicLiftCapacityKg || "-"} kg` : isCompressor ? `${specsA.motorPowerKw || "-"} kW (${specsA.motorPowerHp || "-"} HP)` : `${modelA.noiseLevelDba} dB(A)`}
              </span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-bold text-neutral-300 text-sm">
                {modelB.brand.name}: {isTractor ? `${specsB.hydraulicLiftCapacityKg || "-"} kg` : isCompressor ? `${specsB.motorPowerKw || "-"} kW (${specsB.motorPowerHp || "-"} HP)` : `${modelB.noiseLevelDba} dB(A)`}
              </span>
            </div>
            {isTractor ? (
              liftWinner && liftDelta ? (
                <span className="text-green-400 text-xs inline-flex items-center gap-1 pt-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {liftWinner.brand.name} lifts {liftDelta} kg more
                </span>
              ) : (
                <span className="text-neutral-400 text-xs pt-1 block">Identical hydraulic lift rating</span>
              )
            ) : isCompressor ? (
              <span className="text-neutral-400 text-xs pt-1 block">
                {specsA.coolingMethod || "Air Cooled"} industrial package
              </span>
            ) : (
              quieterWinner && parseFloat(noiseDelta) > 0 ? (
                <span className="text-green-400 text-xs inline-flex items-center gap-1 pt-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {quieterWinner.brand.name} is {noiseDelta} dB(A) quieter
                </span>
              ) : (
                <span className="text-neutral-400 text-xs pt-1 block">Identical acoustic emission level</span>
              )
            )}
          </div>

          {/* Card 3: Physical Footprint / Power Dynamics */}
          <div className="bg-neutral-800 p-4 border border-neutral-700 space-y-1">
            <span className="text-neutral-400 block uppercase">
              {isTractor ? "PTO Power & Wheel Drive" : "Dry Operating Weight"}
            </span>
            <div className="flex items-baseline justify-between pt-1">
              <span className="font-bold text-white text-sm">
                {modelA.brand.name}: {isTractor ? `${specsA.ptoPowerHp || "-"} HP (${specsA.wheelDrive || "2WD"})` : `${modelA.dryWeightKg} kg`}
              </span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-bold text-neutral-300 text-sm">
                {modelB.brand.name}: {isTractor ? `${specsB.ptoPowerHp || "-"} HP (${specsB.wheelDrive || "2WD"})` : `${modelB.dryWeightKg} kg`}
              </span>
            </div>
            {isTractor ? (
              ptoWinner && parseFloat(ptoDelta || "0") > 0 ? (
                <span className="text-green-400 text-xs inline-flex items-center gap-1 pt-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {ptoWinner.brand.name} delivers {ptoDelta} HP more PTO power
                </span>
              ) : (
                <span className="text-neutral-400 text-xs pt-1 block">540 RPM standard PTO speed</span>
              )
            ) : (
              lighterWinner && weightDelta > 0 ? (
                <span className="text-green-400 text-xs inline-flex items-center gap-1 pt-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {lighterWinner.brand.name} is {weightDelta} kg lighter
                </span>
              ) : (
                <span className="text-neutral-400 text-xs pt-1 block">Identical dry weight</span>
              )
            )}
          </div>
        </div>

        {/* Concise Snippet Paragraph for Google Featured Snippet */}
        <p className="text-xs sm:text-sm text-neutral-300 font-sans leading-relaxed border-t border-neutral-800 pt-4">
          <strong>Engineering Verdict:</strong> When comparing the <strong>{modelA.brand.name} {modelA.modelCode}</strong> and <strong>{modelB.brand.name} {modelB.modelCode}</strong> in the {modelA.primaryRatingValue} {modelA.primaryRatingUnit} class, both meet Indian {modelA.complianceStandard} compliance norms.
          {isTractor
            ? `${liftWinner && liftDelta ? ` The ${liftWinner.brand.name} holds a hydraulic advantage lifting ${liftWinner === modelA ? liftA : liftB} kg (${liftDelta} kg more capacity).` : ""}${ptoWinner && parseFloat(ptoDelta || "0") > 0 ? ` The ${ptoWinner.brand.name} delivers ${ptoWinner === modelA ? ptoA : ptoB} HP PTO power for heavy agricultural implements.` : ""}`
            : isCompressor
            ? ` Both units operate at ${specsA.workingPressureBar || 8.5} Bar with continuous 100% duty cycle rating.`
            : `${fuelWinner ? ` The ${fuelWinner.brand.name} holds an operating cost advantage consuming ${fuelWinner === modelA ? fuelA : fuelB} L/hr at 75% load.` : ""}${lighterWinner ? ` The ${lighterWinner.brand.name} offers a more compact footprint (${lighterWinner.lengthMm}×${lighterWinner.widthMm} mm) with ${weightDelta} kg less civil foundation requirement.` : ""}`}
          {" "}Both models are supported by extensive authorized OEM service infrastructure across India.
        </p>
      </div>

      {/* Side-by-Side Detailed Specification Matrix */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-300 pb-2">
          <h2 className="text-base font-bold uppercase tracking-wider text-neutral-900 font-mono">
            Side-by-Side Technical Specification Matrix
          </h2>
          <span className="text-xs text-neutral-500 font-mono">Standardized Engineering Parameters</span>
        </div>

        <div className="bg-white border border-neutral-300 overflow-x-auto shadow-sm">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-neutral-100 text-neutral-800 font-mono text-xs uppercase border-b border-neutral-300">
                <th scope="col" className="p-3 w-1/3">Specification Parameter</th>
                <th scope="col" className="p-3 w-1/3 border-l border-neutral-300">
                  <Link
                    href={`/${category.slug}/${modelA.brand.slug}/${modelA.slug}`}
                    className="text-blue-700 hover:underline font-bold block"
                  >
                    {modelA.brand.name} {modelA.modelCode}
                  </Link>
                  <span className="text-neutral-500 text-[11px] font-normal">{modelA.seriesName}</span>
                </th>
                <th scope="col" className="p-3 w-1/3 border-l border-neutral-300">
                  <Link
                    href={`/${category.slug}/${modelB.brand.slug}/${modelB.slug}`}
                    className="text-blue-700 hover:underline font-bold block"
                  >
                    {modelB.brand.name} {modelB.modelCode}
                  </Link>
                  <span className="text-neutral-500 text-[11px] font-normal">{modelB.seriesName}</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 font-mono text-xs">
              {/* Rating & Capacity */}
              <tr className="bg-neutral-50 font-bold text-neutral-900">
                <td colSpan={3} className="p-2.5 uppercase tracking-wider text-[11px] font-sans">
                  Capacity &amp; Electrical Architecture
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-neutral-600 font-sans">Primary Rating</td>
                <td className="p-3 border-l border-neutral-200 font-bold text-neutral-900">
                  {modelA.primaryRatingValue} {modelA.primaryRatingUnit}
                </td>
                <td className="p-3 border-l border-neutral-200 font-bold text-neutral-900">
                  {modelB.primaryRatingValue} {modelB.primaryRatingUnit}
                </td>
              </tr>
              {isGenerator && (
                <>
                  <tr>
                    <td className="p-3 font-medium text-neutral-600 font-sans">Prime Electrical Power</td>
                    <td className="p-3 border-l border-neutral-200">
                      {specsA.primeRatingKw || (modelA.primaryRatingValue * 0.8).toFixed(1)} kW
                    </td>
                    <td className="p-3 border-l border-neutral-200">
                      {specsB.primeRatingKw || (modelB.primaryRatingValue * 0.8).toFixed(1)} kW
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-neutral-600 font-sans">Power Factor &amp; Phase</td>
                    <td className="p-3 border-l border-neutral-200">{specsA.powerFactor || "0.8 Lagging"} • {modelA.phaseOrPowerType}</td>
                    <td className="p-3 border-l border-neutral-200">{specsB.powerFactor || "0.8 Lagging"} • {modelB.phaseOrPowerType}</td>
                  </tr>
                </>
              )}
              <tr>
                <td className="p-3 font-medium text-neutral-600 font-sans">Emission Compliance Standard</td>
                <td className="p-3 border-l border-neutral-200">
                  <Badge variant={modelA.complianceStandard === "CPCB IV+" ? "cpcb-iv" : "cpcb-ii"}>
                    {modelA.complianceStandard}
                  </Badge>
                </td>
                <td className="p-3 border-l border-neutral-200">
                  <Badge variant={modelB.complianceStandard === "CPCB IV+" ? "cpcb-iv" : "cpcb-ii"}>
                    {modelB.complianceStandard}
                  </Badge>
                </td>
              </tr>

              {/* Engine / Core Mechanism */}
              <tr className="bg-neutral-50 font-bold text-neutral-900">
                <td colSpan={3} className="p-2.5 uppercase tracking-wider text-[11px] font-sans">
                  Engine &amp; Mechanical Specifications
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-neutral-600 font-sans">Engine Make &amp; Model</td>
                <td className="p-3 border-l border-neutral-200 font-bold text-neutral-900">
                  {specsA.engineMake || modelA.brand.name} {specsA.engineModel || "-"}
                </td>
                <td className="p-3 border-l border-neutral-200 font-bold text-neutral-900">
                  {specsB.engineMake || modelB.brand.name} {specsB.engineModel || "-"}
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-neutral-600 font-sans">Cylinders &amp; Aspiration</td>
                <td className="p-3 border-l border-neutral-200">{specsA.cylinderCount || specsA.cylinders || "-"} Cylinders {specsA.aspiration ? `• ${specsA.aspiration}` : ""}</td>
                <td className="p-3 border-l border-neutral-200">{specsB.cylinderCount || specsB.cylinders || "-"} Cylinders {specsB.aspiration ? `• ${specsB.aspiration}` : ""}</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-neutral-600 font-sans">Displacement</td>
                <td className="p-3 border-l border-neutral-200">{specsA.engineDisplacementCc || specsA.displacementCc ? `${specsA.engineDisplacementCc || specsA.displacementCc} cc` : "-"}</td>
                <td className="p-3 border-l border-neutral-200">{specsB.engineDisplacementCc || specsB.displacementCc ? `${specsB.engineDisplacementCc || specsB.displacementCc} cc` : "-"}</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-neutral-600 font-sans">Rated Operating Speed</td>
                <td className="p-3 border-l border-neutral-200">{specsA.ratedRpm || (isTractor ? 2000 : 1500)} RPM</td>
                <td className="p-3 border-l border-neutral-200">{specsB.ratedRpm || (isTractor ? 2000 : 1500)} RPM</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-neutral-600 font-sans">Maximum Engine Torque</td>
                <td className="p-3 border-l border-neutral-200">{specsA.maxTorqueNm ? `${specsA.maxTorqueNm} Nm` : "-"}</td>
                <td className="p-3 border-l border-neutral-200">{specsB.maxTorqueNm ? `${specsB.maxTorqueNm} Nm` : "-"}</td>
              </tr>

              {/* Agricultural Tractor Specifics */}
              {isTractor && (
                <>
                  <tr className="bg-neutral-50 font-bold text-neutral-900">
                    <td colSpan={3} className="p-2.5 uppercase tracking-wider text-[11px] font-sans">
                      Transmission, Hydraulics &amp; PTO Specifications
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-neutral-600 font-sans">Transmission &amp; Speeds</td>
                    <td className="p-3 border-l border-neutral-200">{specsA.transmissionType || "Constant Mesh"} • {specsA.gearboxSpeeds || "8F + 2R"}</td>
                    <td className="p-3 border-l border-neutral-200">{specsB.transmissionType || "Constant Mesh"} • {specsB.gearboxSpeeds || "8F + 2R"}</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-neutral-600 font-sans">Clutch &amp; Brakes</td>
                    <td className="p-3 border-l border-neutral-200">{specsA.clutchType || "-"} • {specsA.brakeType || "Oil Immersed"}</td>
                    <td className="p-3 border-l border-neutral-200">{specsB.clutchType || "-"} • {specsB.brakeType || "Oil Immersed"}</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-neutral-600 font-sans">Hydraulic Lift Capacity</td>
                    <td className="p-3 border-l border-neutral-200 font-bold text-neutral-900">
                      {specsA.hydraulicLiftCapacityKg ? `${specsA.hydraulicLiftCapacityKg} kg` : "-"} {liftWinner === modelA && liftDelta ? `(+${liftDelta} kg)` : ""}
                    </td>
                    <td className="p-3 border-l border-neutral-200 font-bold text-neutral-900">
                      {specsB.hydraulicLiftCapacityKg ? `${specsB.hydraulicLiftCapacityKg} kg` : "-"} {liftWinner === modelB && liftDelta ? `(+${liftDelta} kg)` : ""}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-neutral-600 font-sans">PTO Power &amp; Speeds</td>
                    <td className="p-3 border-l border-neutral-200">{specsA.ptoPowerHp ? `${specsA.ptoPowerHp} HP` : "-"} • {specsA.ptoSpeedRpm || "540 RPM"}</td>
                    <td className="p-3 border-l border-neutral-200">{specsB.ptoPowerHp ? `${specsB.ptoPowerHp} HP` : "-"} • {specsB.ptoSpeedRpm || "540 RPM"}</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-neutral-600 font-sans">Drive Configuration &amp; Turning Radius</td>
                    <td className="p-3 border-l border-neutral-200">{specsA.wheelDrive || "2WD"} • {specsA.turningRadiusMm ? `${specsA.turningRadiusMm} mm` : "-"}</td>
                    <td className="p-3 border-l border-neutral-200">{specsB.wheelDrive || "2WD"} • {specsB.turningRadiusMm ? `${specsB.turningRadiusMm} mm` : "-"}</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-neutral-600 font-sans">Tire Sizes (Front / Rear)</td>
                    <td className="p-3 border-l border-neutral-200">{specsA.frontTireSize || "6.00-16"} / {specsA.rearTireSize || "14.9-28"}</td>
                    <td className="p-3 border-l border-neutral-200">{specsB.frontTireSize || "6.00-16"} / {specsB.rearTireSize || "14.9-28"}</td>
                  </tr>
                </>
              )}

              {/* Industrial Compressor Specifics */}
              {isCompressor && (
                <>
                  <tr className="bg-neutral-50 font-bold text-neutral-900">
                    <td colSpan={3} className="p-2.5 uppercase tracking-wider text-[11px] font-sans">
                      Compression &amp; Air Delivery Performance
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-neutral-600 font-sans">Free Air Delivery (FAD)</td>
                    <td className="p-3 border-l border-neutral-200 font-bold text-neutral-900">{fadA} CFM @ {specsA.workingPressureBar || 8.5} Bar</td>
                    <td className="p-3 border-l border-neutral-200 font-bold text-neutral-900">{fadB} CFM @ {specsB.workingPressureBar || 8.5} Bar</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-neutral-600 font-sans">Motor Power (kW &amp; HP)</td>
                    <td className="p-3 border-l border-neutral-200">{specsA.motorPowerKw ? `${specsA.motorPowerKw} kW (${specsA.motorPowerHp} HP)` : "-"}</td>
                    <td className="p-3 border-l border-neutral-200">{specsB.motorPowerKw ? `${specsB.motorPowerKw} kW (${specsB.motorPowerHp} HP)` : "-"}</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-neutral-600 font-sans">Cooling Architecture &amp; Discharge Temp</td>
                    <td className="p-3 border-l border-neutral-200">{specsA.coolingMethod || "Air Cooled"} • {specsA.dischargeTemperatureC ? `${specsA.dischargeTemperatureC} °C` : "-"}</td>
                    <td className="p-3 border-l border-neutral-200">{specsB.coolingMethod || "Air Cooled"} • {specsB.dischargeTemperatureC ? `${specsB.dischargeTemperatureC} °C` : "-"}</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-neutral-600 font-sans">Airend Type &amp; Starter</td>
                    <td className="p-3 border-l border-neutral-200">{specsA.airendType || "Single Stage Screw"} • {specsA.starterType || "Star Delta"}</td>
                    <td className="p-3 border-l border-neutral-200">{specsB.airendType || "Single Stage Screw"} • {specsB.starterType || "Star Delta"}</td>
                  </tr>
                </>
              )}

              {/* Fuel & Operating Economy */}
              {isGenerator && (
                <>
                  <tr className="bg-neutral-50 font-bold text-neutral-900">
                    <td colSpan={3} className="p-2.5 uppercase tracking-wider text-[11px] font-sans">
                      Fuel Consumption Rates (Liters per Hour)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-neutral-600 font-sans">Fuel Consumption @ 75% Prime Load</td>
                    <td className="p-3 border-l border-neutral-200">
                      {fuelA ? (
                        <span className={`font-bold ${fuelWinner === modelA ? "text-green-700" : "text-neutral-900"}`}>
                          {fuelA} L/hr {fuelWinner === modelA && "(More Efficient)"}
                        </span>
                      ) : "-"}
                    </td>
                    <td className="p-3 border-l border-neutral-200">
                      {fuelB ? (
                        <span className={`font-bold ${fuelWinner === modelB ? "text-green-700" : "text-neutral-900"}`}>
                          {fuelB} L/hr {fuelWinner === modelB && "(More Efficient)"}
                        </span>
                      ) : "-"}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-neutral-600 font-sans">Fuel Consumption @ 100% Full Load</td>
                    <td className="p-3 border-l border-neutral-200">{specsA.fuelConsumption100Lph ? `${specsA.fuelConsumption100Lph} L/hr` : "-"}</td>
                    <td className="p-3 border-l border-neutral-200">{specsB.fuelConsumption100Lph ? `${specsB.fuelConsumption100Lph} L/hr` : "-"}</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-neutral-600 font-sans">Fuel Consumption @ 50% Load</td>
                    <td className="p-3 border-l border-neutral-200">{specsA.fuelConsumption50Lph ? `${specsA.fuelConsumption50Lph} L/hr` : "-"}</td>
                    <td className="p-3 border-l border-neutral-200">{specsB.fuelConsumption50Lph ? `${specsB.fuelConsumption50Lph} L/hr` : "-"}</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-neutral-600 font-sans">Fuel Tank Capacity</td>
                    <td className="p-3 border-l border-neutral-200">{specsA.fuelTankCapacityLiters ? `${specsA.fuelTankCapacityLiters} Liters` : "-"}</td>
                    <td className="p-3 border-l border-neutral-200">{specsB.fuelTankCapacityLiters ? `${specsB.fuelTankCapacityLiters} Liters` : "-"}</td>
                  </tr>
                </>
              )}

              {/* Physical Dimensions & Canopy */}
              <tr className="bg-neutral-50 font-bold text-neutral-900">
                <td colSpan={3} className="p-2.5 uppercase tracking-wider text-[11px] font-sans">
                  Acoustic Canopy, Dimensions &amp; Weight
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-neutral-600 font-sans">Dimensions (L × W × H)</td>
                <td className="p-3 border-l border-neutral-200">{modelA.lengthMm} × {modelA.widthMm} × {modelA.heightMm} mm</td>
                <td className="p-3 border-l border-neutral-200">{modelB.lengthMm} × {modelB.widthMm} × {modelB.heightMm} mm</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-neutral-600 font-sans">Dry Operating Weight</td>
                <td className="p-3 border-l border-neutral-200 font-bold text-neutral-900">
                  {modelA.dryWeightKg} kg {lighterWinner === modelA && weightDelta > 0 && `(Saves ${weightDelta} kg)`}
                </td>
                <td className="p-3 border-l border-neutral-200 font-bold text-neutral-900">
                  {modelB.dryWeightKg} kg {lighterWinner === modelB && weightDelta > 0 && `(Saves ${weightDelta} kg)`}
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-neutral-600 font-sans">Noise Level @ 1 Meter</td>
                <td className="p-3 border-l border-neutral-200">{modelA.noiseLevelDba} dB(A)</td>
                <td className="p-3 border-l border-neutral-200">{modelB.noiseLevelDba} dB(A)</td>
              </tr>

              {/* Service & Consumables */}
              <tr className="bg-neutral-50 font-bold text-neutral-900">
                <td colSpan={3} className="p-2.5 uppercase tracking-wider text-[11px] font-sans">
                  OEM Maintenance &amp; Filter Spares
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-neutral-600 font-sans">Engine Lube Oil Capacity &amp; Grade</td>
                <td className="p-3 border-l border-neutral-200">{specsA.lubeOilCapacityLiters ? `${specsA.lubeOilCapacityLiters} L` : "-"} • {specsA.lubeOilGrade || "15W40 CI4"}</td>
                <td className="p-3 border-l border-neutral-200">{specsB.lubeOilCapacityLiters ? `${specsB.lubeOilCapacityLiters} L` : "-"} • {specsB.lubeOilGrade || "15W40 CI4"}</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-neutral-600 font-sans">Key Filter Part Numbers</td>
                <td className="p-3 border-l border-neutral-200">
                  {modelA.consumables && modelA.consumables.length > 0 ? (
                    <ul className="space-y-1">
                      {modelA.consumables.slice(0, 3).map((c, i) => (
                        <li key={i}>
                          <span className="font-bold">{c.partType}:</span> {c.oemPartNumber}
                        </li>
                      ))}
                    </ul>
                  ) : "-"}
                </td>
                <td className="p-3 border-l border-neutral-200">
                  {modelB.consumables && modelB.consumables.length > 0 ? (
                    <ul className="space-y-1">
                      {modelB.consumables.slice(0, 3).map((c, i) => (
                        <li key={i}>
                          <span className="font-bold">{c.partType}:</span> {c.oemPartNumber}
                        </li>
                      ))}
                    </ul>
                  ) : "-"}
                </td>
              </tr>

              {/* Action Buttons Row */}
              <tr className="bg-neutral-50">
                <td className="p-3 font-bold text-neutral-900 font-sans">Complete Datasheets &amp; Quotes</td>
                <td className="p-3 border-l border-neutral-300">
                  <div className="flex flex-col gap-2">
                    <Link
                      href={`/${category.slug}/${modelA.brand.slug}/${modelA.slug}`}
                      className="btn-mcmaster-primary text-center text-xs py-2"
                    >
                      <span>View {modelA.brand.name} Specs →</span>
                    </Link>
                  </div>
                </td>
                <td className="p-3 border-l border-neutral-300">
                  <div className="flex flex-col gap-2">
                    <Link
                      href={`/${category.slug}/${modelB.brand.slug}/${modelB.slug}`}
                      className="btn-mcmaster-primary text-center text-xs py-2"
                    >
                      <span>View {modelB.brand.name} Specs →</span>
                    </Link>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Internal Linking Mesh: Other Competitors in this Rating Tier */}
      {otherTierModels.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-neutral-300 pb-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900 font-mono">
              Also Compare in {modelA.primaryRatingValue} {modelA.primaryRatingUnit} Tier
            </h3>
            <Link
              href={`/${category.slug}/rating/${modelA.primaryRatingValue.toString().replace(".", "-")}-${modelA.primaryRatingUnit.toLowerCase()}`}
              className="text-xs text-blue-700 hover:underline font-mono inline-flex items-center gap-1"
            >
              <span>View All {tierModels.length} Models in Tier</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {otherTierModels.map((alt) => {
              const pairSlugA = [modelA.slug, alt.slug].sort().join("-vs-");
              const pairSlugB = [modelB.slug, alt.slug].sort().join("-vs-");
              return (
                <div key={alt.id} className="bg-white border border-neutral-300 p-4 space-y-3">
                  <div>
                    <span className="text-[11px] font-mono text-neutral-500 uppercase">{alt.brand.name}</span>
                    <h4 className="text-sm font-bold text-neutral-900 font-mono">
                      {alt.modelCode} ({alt.primaryRatingValue} {alt.primaryRatingUnit})
                    </h4>
                    <span className="text-xs text-neutral-600 block">{alt.seriesName}</span>
                  </div>

                  <div className="pt-2 border-t border-neutral-200 flex flex-col gap-1.5 text-xs font-mono">
                    <Link
                      href={`/compare/${pairSlugA}`}
                      className="text-blue-700 hover:underline inline-flex items-center gap-1"
                    >
                      <GitCompare className="w-3.5 h-3.5 text-neutral-400" />
                      <span>Compare vs {modelA.brand.name} {modelA.modelCode}</span>
                    </Link>
                    <Link
                      href={`/compare/${pairSlugB}`}
                      className="text-blue-700 hover:underline inline-flex items-center gap-1"
                    >
                      <GitCompare className="w-3.5 h-3.5 text-neutral-400" />
                      <span>Compare vs {modelB.brand.name} {modelB.modelCode}</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SEO FAQ Section */}
      <div className="bg-white border border-neutral-300 p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-neutral-300 pb-3">
          <HelpCircle className="w-5 h-5 text-neutral-700" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900 font-mono">
            Frequently Asked Engineering Questions ({modelA.modelCode} vs {modelB.modelCode})
          </h3>
        </div>

        <div className="divide-y divide-neutral-200">
          {compareFaqs.map((faq, idx) => (
            <div key={idx} className="py-4 space-y-1.5 first:pt-1">
              <h4 className="text-sm font-bold text-neutral-900 flex items-start gap-2">
                <span className="text-neutral-400 font-mono text-xs">Q{idx + 1}:</span>
                <span>{faq.question}</span>
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed pl-6">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
