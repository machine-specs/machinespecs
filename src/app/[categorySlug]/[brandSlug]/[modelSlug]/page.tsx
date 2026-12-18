import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { getModelBySlug, getModelsByRating } from "@/lib/db/models";
import {
  generateProductJsonLd,
  generateBreadcrumbJsonLd,
  generateFaqJsonLd,
  SITE_URL,
} from "@/lib/seo";
import { Badge } from "@/components/common/Badge";
import { DieselCostCalculator } from "@/components/generators/DieselCostCalculator";
import { ModelActionButtons, CheckStockButton } from "@/components/model/ModelActionButtons";
import { ProductImageGallery } from "@/components/model/ProductImageGallery";
import {
  SparesMonetizationBar,
  PartnerProcurementStrip,
} from "@/components/model/MonetizationWidgets";
import { CategorySpecSchema, DieselGeneratorSpecs } from "@/lib/types";
import {
  Wrench,
  Building2,
  FileText,
  CheckCircle2,
  HelpCircle,
  Zap,
  Fuel,
  Volume2,
  Maximize2,
  Scale,
  ShieldCheck,
} from "lucide-react";

interface Props {
  params: {
    categorySlug: string;
    brandSlug: string;
    modelSlug: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const model = await getModelBySlug(params.modelSlug);

  if (!model) {
    return { title: "Model Not Found" };
  }

  const specs = JSON.parse(model.specsJson || "{}") as DieselGeneratorSpecs;
  const isDg = model.category.slug === "diesel-generators";
  const fuel75 = isDg && specs.fuelConsumption75Lph ? ` (${specs.fuelConsumption75Lph} L/h @ 75% load)` : "";

  return {
    title: `${model.brand.name} ${model.modelCode} (${model.primaryRatingValue} ${model.primaryRatingUnit}) Specs & Datasheet | MachineSpecs.in`,
    description: isDg
      ? `Technical datasheet for ${model.brand.name} ${model.modelCode} ${model.primaryRatingValue} ${model.primaryRatingUnit} ${model.complianceStandard} industrial generator. Engine specs, fuel rates${fuel75}, dimensions, and Fleetguard/OEM spare parts cross-references.`
      : `Technical datasheet for ${model.brand.name} ${model.modelCode} (${model.primaryRatingValue} ${model.primaryRatingUnit}, ${model.complianceStandard}) ${model.category.name.toLowerCase()}. Verified specs, footprint ${model.lengthMm}x${model.widthMm}x${model.heightMm} mm, dry weight ${model.dryWeightKg} kg, and OEM spares.`,
    alternates: {
      canonical: `${SITE_URL}/${params.categorySlug}/${params.brandSlug}/${params.modelSlug}`,
    },
    openGraph: {
      title: `${model.brand.name} ${model.modelCode} Specs - ${model.primaryRatingValue} ${model.primaryRatingUnit}`,
      description: `${model.seriesName} • ${model.complianceStandard} • ${model.primaryRatingValue} ${model.primaryRatingUnit} • Dry Weight: ${model.dryWeightKg} kg`,
      url: `${SITE_URL}/${params.categorySlug}/${params.brandSlug}/${params.modelSlug}`,
      images: [
        {
          url: model.imageUrl || `${SITE_URL}/icon.svg`,
          width: 800,
          height: 600,
          alt: `${model.brand.name} ${model.modelCode} ${model.category.name}`,
        },
      ],
    },
  };
}

export default async function ModelDetailPage({ params }: Props) {
  const model = await getModelBySlug(params.modelSlug);

  if (!model || model.category.slug !== params.categorySlug || model.brand.slug !== params.brandSlug) {
    notFound();
  }

  const parsedSpecs = JSON.parse(model.specsJson || "{}") as DieselGeneratorSpecs;
  const specSchema = JSON.parse(model.category.specSchemaJson || "{}") as CategorySpecSchema;

  // Find alternatives in the same rating tier
  const allInTier = await getModelsByRating(model.category.slug, model.primaryRatingValue);
  const alternatives = allInTier.filter((m) => m.id !== model.id).slice(0, 3);

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: model.category.name, url: `/${model.category.slug}` },
    { name: model.brand.name, url: `/${model.category.slug}/${model.brand.slug}` },
    { name: model.modelCode, url: `/${model.category.slug}/${model.brand.slug}/${model.slug}` },
  ];

  const isDg = model.category.slug === "diesel-generators";
  const schemaFields = (specSchema.groups || []).flatMap((g) => g.fields || []);
  const firstPopulatedSpec = schemaFields.find(
    (f) => parsedSpecs[f.key] !== undefined && parsedSpecs[f.key] !== null && parsedSpecs[f.key] !== ""
  );
  const secondPopulatedSpec = schemaFields.find(
    (f) =>
      f.key !== firstPopulatedSpec?.key &&
      parsedSpecs[f.key] !== undefined &&
      parsedSpecs[f.key] !== null &&
      parsedSpecs[f.key] !== ""
  );

  const modelFaqs = isDg
    ? [
        {
          question: `What is the fuel consumption of ${model.brand.name} ${model.modelCode} at 75% load?`,
          answer: parsedSpecs.fuelConsumption75Lph
            ? `The ${model.brand.name} ${model.modelCode} consumes ${parsedSpecs.fuelConsumption75Lph} liters of high-speed diesel per hour at 75% prime electrical load (${parsedSpecs.primeRatingKw || (model.primaryRatingValue * 0.8).toFixed(1)} kW). At 100% prime load, consumption is ${parsedSpecs.fuelConsumption100Lph ? `${parsedSpecs.fuelConsumption100Lph} L/hr` : "proportionally higher"}.`
            : `Specific fuel consumption for the ${model.primaryRatingValue} ${model.primaryRatingUnit} class typically averages 0.17 to 0.19 L/kVA-hr under nominal prime operational loading.`,
        },
        {
          question: `Is ${model.brand.name} ${model.modelCode} certified for CPCB IV+ emission norms in India?`,
          answer: model.complianceStandard === "CPCB IV+"
            ? `Yes. The ${model.brand.name} ${model.modelCode} is fully compliant with CPCB IV+ emission standards (mandated by the Ministry of Environment, Forest and Climate Change). It features advanced CRDi electronic common rail injection and exhaust aftertreatment, legally approved for installation across India including NCR CAQM zones.`
            : `This model is certified under ${model.complianceStandard} norms. Verify local state pollution control board (SPCB) guidelines for current installation permits in non-attainment cities.`,
        },
        {
          question: `What are the canopy dimensions and dry weight of ${model.modelCode}?`,
          answer: `The acoustic soundproof enclosure measures ${model.lengthMm} mm in Length, ${model.widthMm} mm in Width, and ${model.heightMm} mm in Height, with a total dry operational weight of ${model.dryWeightKg} kg. A perimeter clearance of 1.5 to 2.0 meters is required for radiator ventilation and routine service door access.`,
        },
        {
          question: `What engine oil grade and service intervals are recommended for ${model.modelCode}?`,
          answer: `OEM specifications recommend ${parsedSpecs.lubeOilGrade || "15W-40 CI-4+ / CK-4 high-performance diesel lube oil"} with an oil sump capacity of ${parsedSpecs.lubeOilCapacityLiters ? `${parsedSpecs.lubeOilCapacityLiters} Liters` : "standard capacity"}. The standard lube oil and filter service interval is ${parsedSpecs.oilChangeIntervalHours || 500} operating hours or 12 months, whichever occurs first.`,
        },
      ]
    : [
        {
          question: `What is the rated capacity and compliance standard of ${model.brand.name} ${model.modelCode}?`,
          answer: `The ${model.brand.name} ${model.modelCode} (${model.seriesName}) is rated at ${model.primaryRatingValue} ${model.primaryRatingUnit} (${model.phaseOrPowerType}) and conforms to ${model.complianceStandard} standards.`,
        },
        {
          question: `What are the physical dimensions and weight of ${model.modelCode}?`,
          answer: `The unit measures ${model.lengthMm} mm (L) × ${model.widthMm} mm (W) × ${model.heightMm} mm (H) with a dry operational weight of ${model.dryWeightKg} kg and acoustic level of ${model.noiseLevelDba} dB(A).`,
        },
        {
          question: `Where can I find spare parts and consumables for ${model.brand.name} ${model.modelCode}?`,
          answer: model.consumables && model.consumables.length > 0
            ? `Verified OEM part numbers and aftermarket equivalents (${model.consumables.slice(0, 3).map((c) => `${c.partType}: ${c.oemPartNumber}`).join("; ")}) are listed in the Consumables & Cross-References table below.`
            : `OEM spare parts and service kits can be requested directly through the quote form or downloaded from the technical datasheet PDF.`,
        },
      ];

  const productJsonLd = generateProductJsonLd({
    modelCode: model.modelCode,
    slug: model.slug,
    primaryRatingValue: model.primaryRatingValue,
    primaryRatingUnit: model.primaryRatingUnit,
    seriesName: model.seriesName,
    complianceStandard: model.complianceStandard,
    phaseOrPowerType: model.phaseOrPowerType,
    dryWeightKg: model.dryWeightKg,
    noiseLevelDba: model.noiseLevelDba,
    imageUrl: model.imageUrl,
    brand: model.brand,
    category: model.category,
    parsedSpecs,
  });

  const breadcrumbJsonLd = generateBreadcrumbJsonLd(breadcrumbs);
  const faqJsonLd = generateFaqJsonLd(modelFaqs);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Structured Schema Scripts */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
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
      <nav className="flex items-center gap-2 text-sm text-neutral-600 font-mono no-print flex-wrap">
        <Link href="/" className="underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900 text-neutral-700">
          Home
        </Link>
        <span>/</span>
        <Link href={`/${model.category.slug}`} className="underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900 text-neutral-700">
          {model.category.name}
        </Link>
        <span>/</span>
        <Link href={`/${model.category.slug}/${model.brand.slug}`} className="underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900 text-neutral-700">
          {model.brand.name}
        </Link>
        <span>/</span>
        <span className="font-bold text-neutral-900">{model.modelCode}</span>
      </nav>

      {/* Specification Header Box */}
      <div className="bg-white border border-neutral-300 p-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 border-b border-neutral-200 pb-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 flex-wrap">
              <Badge variant={model.complianceStandard === "CPCB IV+" ? "cpcb-iv" : "cpcb-ii"}>
                {model.complianceStandard}
              </Badge>
              <Badge variant="phase">{model.phaseOrPowerType}</Badge>
              <Badge variant="active">{model.productionStatus}</Badge>
              <span className="text-xs text-neutral-600 font-mono">
                MODEL CODE: <strong className="text-neutral-900">{model.modelCode}</strong>
              </span>
            </div>

            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 font-bold">
                <Link
                  href={`/${model.category.slug}/${model.brand.slug}`}
                  className="hover:underline text-neutral-700"
                >
                  {model.brand.name}
                </Link>{" "}
                • {model.seriesName}
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-neutral-900 uppercase tracking-tight mt-1">
                {model.brand.name} {model.modelCode}{" "}
                <span className="font-mono text-neutral-600">
                  ({model.primaryRatingValue} {model.primaryRatingUnit})
                </span>
              </h1>
            </div>

            <p className="text-sm sm:text-base text-neutral-600 max-w-3xl leading-relaxed">
              Technical datasheet for {model.brand.name} {model.modelCode} {model.category.name.toLowerCase()}.
              {parsedSpecs.engineMake ? ` Powered by ${parsedSpecs.engineMake} ${parsedSpecs.engineModel || ""} diesel engine (${parsedSpecs.displacementCc ? `${parsedSpecs.displacementCc} cc, ` : ""}${parsedSpecs.coolingSystem || "liquid radiator cooled"}).` : ""}
              {parsedSpecs.processingCapacityKgHr ? ` High-efficiency commercial food processing unit delivering ${parsedSpecs.processingCapacityKgHr} kg/hr throughput with ${parsedSpecs.contactMaterialGrade || "SS 304 Food Grade"} metallurgy.` : ""}
            </p>

            {model.brochureR2Url && (
              <div className="pt-1">
                <a
                  href={model.brochureR2Url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-neutral-900 underline underline-offset-2 decoration-neutral-400 hover:decoration-neutral-900 font-semibold"
                >
                  <FileText className="w-4 h-4" />
                  <span>Download OEM Datasheet PDF</span>
                </a>
              </div>
            )}
          </div>

          <div className="shrink-0 flex flex-col items-start lg:items-end gap-3.5">
            <div className="bg-neutral-900 text-white p-4 border border-neutral-900 text-left lg:text-right min-w-[210px]">
              <div className="text-xs text-neutral-400 font-mono uppercase">{isDg ? "Prime Capacity" : "Rated Capacity"}</div>
              <div className="text-3xl font-black font-mono text-white mt-0.5">
                {model.primaryRatingValue} {model.primaryRatingUnit}
              </div>
              <div className="text-xs text-neutral-300 font-mono mt-0.5">
                {parsedSpecs.primeRatingKw
                  ? `${parsedSpecs.primeRatingKw} kW • ${parsedSpecs.voltage || "415 V"}`
                  : parsedSpecs.motorPowerKw
                  ? `${parsedSpecs.motorPowerKw} kW • ${model.phaseOrPowerType}`
                  : `${model.phaseOrPowerType} • ${model.complianceStandard}`}
              </div>
            </div>

            <ModelActionButtons
              model={{
                id: model.id,
                modelCode: model.modelCode,
                slug: model.slug,
                brandName: model.brand.name,
                brandSlug: model.brand.slug,
                categorySlug: model.category.slug,
                primaryRating: `${model.primaryRatingValue} ${model.primaryRatingUnit}`,
                complianceStandard: model.complianceStandard,
              }}
            />
          </div>
        </div>

        {/* Direct Answer Box for AI Overviews & Rapid Engineer Evaluation */}
        <section
          aria-label="Key Technical Summary"
          className="bg-neutral-50 border border-neutral-300 p-4 sm:p-5"
        >
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-600 mb-2 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-600" />
            <span>Key Engineering Specifications &amp; Performance Summary</span>
          </div>

          {/* Featured Snippet Definition Target */}
          <p className="text-xs sm:text-sm text-neutral-800 font-sans leading-relaxed border-b border-neutral-200 pb-3 mb-3">
            <strong>Engineering Overview:</strong> The <strong>{model.brand.name} {model.modelCode}</strong> is an industrial <strong>{model.primaryRatingValue} {model.primaryRatingUnit}</strong> {model.category.name.toLowerCase()} certified under <strong>{model.complianceStandard}</strong> standards.
            {parsedSpecs.fuelConsumption75Lph ? ` Fuel consumption is rated at ${parsedSpecs.fuelConsumption75Lph} L/hr at 75% prime load and ${parsedSpecs.fuelConsumption100Lph ? `${parsedSpecs.fuelConsumption100Lph} L/hr at 100% full load` : "standard rating"}.` : ""}
            {parsedSpecs.freeAirDeliveryCfm ? ` It delivers ${parsedSpecs.freeAirDeliveryCfm} CFM of free air delivery at ${parsedSpecs.workingPressureBar || 8.5} bar pressure.` : ""}
            {parsedSpecs.engineHp ? ` Powered by a ${parsedSpecs.engineHp} HP diesel engine with ${parsedSpecs.ptoHp ? `${parsedSpecs.ptoHp} HP PTO output` : "robust PTO"}.` : ""}
            {parsedSpecs.processingCapacityKgHr ? ` Processing throughput is rated at ${parsedSpecs.processingCapacityKgHr} kg/hr with food contact ${parsedSpecs.contactMaterialGrade || "SS 304"} metallurgy.` : ""}
            {" "}The unit operates at a verified acoustic level of {model.noiseLevelDba} dB(A) @ 1m, measuring {model.lengthMm} × {model.widthMm} × {model.heightMm} mm with a total dry weight of {model.dryWeightKg} kg.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 font-mono text-xs">
            <div className="bg-white border border-neutral-200 p-2.5">
              <span className="text-neutral-500 uppercase block text-[10px]">{parsedSpecs.processingCapacityKgHr ? "Motor Power" : isDg ? "Prime Power" : "Rated Output"}</span>
              <strong className="text-sm font-bold text-neutral-900">
                {model.primaryRatingValue} {model.primaryRatingUnit}
              </strong>
              <span className="block text-neutral-600 text-[11px]">
                {parsedSpecs.motorPowerKw ? `${parsedSpecs.motorPowerKw} kW` : parsedSpecs.primeRatingKw ? `${parsedSpecs.primeRatingKw} kW` : model.phaseOrPowerType}
              </span>
            </div>

            <div className="bg-white border border-neutral-200 p-2.5">
              <span className="text-neutral-500 uppercase block text-[10px]">
                {parsedSpecs.processingCapacityKgHr ? "Throughput" : isDg ? "Fuel (75% Load)" : (firstPopulatedSpec?.label || "Primary Spec")}
              </span>
              <strong className="text-sm font-bold text-neutral-900">
                {parsedSpecs.processingCapacityKgHr
                  ? `${parsedSpecs.processingCapacityKgHr} kg/h`
                  : isDg
                  ? (parsedSpecs.fuelConsumption75Lph ? `${parsedSpecs.fuelConsumption75Lph} L/h` : "N/A")
                  : firstPopulatedSpec
                  ? `${parsedSpecs[firstPopulatedSpec.key]}${firstPopulatedSpec.unit ? ` ${firstPopulatedSpec.unit}` : ""}`
                  : model.phaseOrPowerType}
              </strong>
              <span className="block text-neutral-600 text-[11px]">
                {parsedSpecs.processingCapacityKgHr
                  ? (parsedSpecs.batchCapacityKg ? `Batch: ${parsedSpecs.batchCapacityKg} kg` : "Continuous")
                  : isDg
                  ? (parsedSpecs.fuelConsumption100Lph ? `@ 100%: ${parsedSpecs.fuelConsumption100Lph} L/h` : "Diesel")
                  : secondPopulatedSpec
                  ? `${secondPopulatedSpec.label}: ${parsedSpecs[secondPopulatedSpec.key]}${secondPopulatedSpec.unit ? ` ${secondPopulatedSpec.unit}` : ""}`
                  : "Verified Spec"}
              </span>
            </div>

            <div className="bg-white border border-neutral-200 p-2.5">
              <span className="text-neutral-500 uppercase block text-[10px]">
                {parsedSpecs.processingCapacityKgHr ? "Metallurgy" : isDg ? "Emission Norm" : "Standard"}
              </span>
              <strong className="text-sm font-bold text-neutral-900">
                {parsedSpecs.processingCapacityKgHr ? String(parsedSpecs.contactMaterialGrade || "SS 304").split(" ")[0] : model.complianceStandard}
              </strong>
              <span className="block text-neutral-600 text-[11px]">
                {parsedSpecs.processingCapacityKgHr ? "FSSAI Sanitary" : isDg ? "CPCB Approved" : "Verified"}
              </span>
            </div>

            <div className="bg-white border border-neutral-200 p-2.5">
              <span className="text-neutral-500 uppercase block text-[10px]">Acoustic Noise</span>
              <strong className="text-sm font-bold text-neutral-900">
                {model.noiseLevelDba} dB(A)
              </strong>
              <span className="block text-neutral-600 text-[11px]">{isDg ? "@ 1m ISO 8528" : "@ 1m Rated"}</span>
            </div>

            <div className="bg-white border border-neutral-200 p-2.5">
              <span className="text-neutral-500 uppercase block text-[10px]">Dry Weight</span>
              <strong className="text-sm font-bold text-neutral-900">
                {model.dryWeightKg} kg
              </strong>
              <span className="block text-neutral-600 text-[11px]">Standard Skid</span>
            </div>

            <div className="bg-white border border-neutral-200 p-2.5">
              <span className="text-neutral-500 uppercase block text-[10px]">Canopy Footprint</span>
              <strong className="text-sm font-bold text-neutral-900">
                {model.lengthMm} × {model.widthMm}
              </strong>
              <span className="block text-neutral-600 text-[11px]">H: {model.heightMm} mm</span>
            </div>
          </div>
        </section>

        {/* Visual Equipment Gallery & Dimension Strip */}
        <div className="border border-neutral-300 bg-neutral-950 overflow-hidden">
          <ProductImageGallery
            images={
              model.images && model.images.length > 0
                ? model.images.map((i) => ({ imageUrl: i.imageUrl, caption: i.caption }))
                : model.imageUrl
                ? [{ imageUrl: model.imageUrl, caption: `${model.brand.name} ${model.modelCode}` }]
                : []
            }
            alt={`${model.brand.name} ${model.modelCode} ${model.category.name}`}
          />
          <div className="bg-neutral-900 border-t border-neutral-800 px-4 py-2.5 flex items-center justify-between text-sm text-neutral-300 flex-wrap gap-2 font-mono">
            <div>
              <span className="text-neutral-500">ENCLOSURE DIMENSIONS (LÃ—WÃ—H):</span>{" "}
              <strong className="text-white">
                {model.lengthMm} Ã— {model.widthMm} Ã— {model.heightMm} mm
              </strong>
            </div>
            <div>
              <span className="text-neutral-500">DRY WEIGHT:</span>{" "}
              <strong className="text-white">{model.dryWeightKg} kg</strong>
            </div>
            <div>
              <span className="text-neutral-500">SOUND LEVEL:</span>{" "}
              <strong className="text-white">&le; {model.noiseLevelDba} dB(A) @ 1m</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Fuel Consumption Calculator Utility */}
      {parsedSpecs.fuelConsumption75Lph && (
        <DieselCostCalculator
          modelName={`${model.brand.name} ${model.modelCode}`}
          fuelConsumption100Lph={parsedSpecs.fuelConsumption100Lph}
          fuelConsumption75Lph={parsedSpecs.fuelConsumption75Lph}
          fuelConsumption50Lph={parsedSpecs.fuelConsumption50Lph}
          fuelTankCapacityLiters={parsedSpecs.fuelTankCapacityLiters}
          primeKw={parsedSpecs.primeRatingKw}
        />
      )}

      {/* Grouped Technical Specification Tables */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-300 pb-2.5">
          <h2 className="text-base font-bold uppercase tracking-wider text-neutral-900 font-mono">
            Detailed Technical Specifications
          </h2>
          <span className="text-xs text-neutral-600 font-mono">
            Type-Approved Engineering Dataset
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {specSchema.groups && specSchema.groups.length > 0 ? (
            specSchema.groups.map((group) => (
              <div
                key={group.name}
                className="bg-white border border-neutral-300 overflow-hidden"
              >
                <div className="bg-neutral-900 text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider font-mono">
                  {group.name}
                </div>
                <div className="divide-y divide-neutral-200 text-sm">
                  {group.fields.map((field) => {
                    const rawVal = parsedSpecs[field.key];
                    const displayVal =
                      rawVal !== undefined && rawVal !== null && rawVal !== ""
                        ? `${rawVal}${field.unit ? ` ${field.unit}` : ""}`
                        : "Standard / OEM Proprietary";

                    return (
                      <div
                        key={field.key}
                        className="px-4 py-2.5 flex items-center justify-between hover:bg-[#edf2f7] transition-none"
                      >
                        <span className="text-neutral-700 font-medium">{field.label}</span>
                        <span className="font-mono font-bold text-neutral-900 text-right">
                          {displayVal}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          ) : (
            <div className="p-4 bg-white border border-neutral-300 text-sm text-neutral-500 font-mono">
              No custom technical schema specified.
            </div>
          )}

          {/* Physical Dimensions & Civil Foundation Table */}
          <div className="bg-white border border-neutral-300 overflow-hidden">
            <div className="bg-neutral-900 text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider font-mono">
              Physical Dimensions & Civil Foundation
            </div>
            <div className="divide-y divide-neutral-200 text-sm">
              <div className="px-4 py-2.5 flex items-center justify-between hover:bg-[#edf2f7]">
                <span className="text-neutral-700 font-medium">Overall Length</span>
                <span className="font-mono font-bold text-neutral-900">{model.lengthMm} mm</span>
              </div>
              <div className="px-4 py-2.5 flex items-center justify-between hover:bg-[#edf2f7]">
                <span className="text-neutral-700 font-medium">Overall Width</span>
                <span className="font-mono font-bold text-neutral-900">{model.widthMm} mm</span>
              </div>
              <div className="px-4 py-2.5 flex items-center justify-between hover:bg-[#edf2f7]">
                <span className="text-neutral-700 font-medium">Overall Height</span>
                <span className="font-mono font-bold text-neutral-900">{model.heightMm} mm</span>
              </div>
              <div className="px-4 py-2.5 flex items-center justify-between hover:bg-[#edf2f7]">
                <span className="text-neutral-700 font-medium">Dry Operational Weight</span>
                <span className="font-mono font-bold text-neutral-900">{model.dryWeightKg} kg</span>
              </div>
              <div className="px-4 py-2.5 flex items-center justify-between hover:bg-[#edf2f7]">
                <span className="text-neutral-700 font-medium">Canopy Clearance (Sides/Top)</span>
                <span className="font-mono font-bold text-neutral-900">1500 mm / 2000 mm</span>
              </div>
              <div className="px-4 py-2.5 flex items-center justify-between hover:bg-[#edf2f7]">
                <span className="text-neutral-700 font-medium">Recommended Plinth Thickness</span>
                <span className="font-mono font-bold text-neutral-900">150 mm RCC (1:2:4)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Consumables & Maintenance Spares Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-300 pb-2.5">
          <div className="flex items-center gap-2">
            <Wrench className="w-5 h-5 text-neutral-800" />
            <h2 className="text-base font-bold uppercase tracking-wider text-neutral-900 font-mono">
              Consumables & OEM Filter Cross-References
            </h2>
          </div>
          <span className="text-xs text-neutral-600 font-mono">
            Fleetguard / OEM Genuine Equivalents
          </span>
        </div>

        {(!model.consumables || model.consumables.length === 0) ? (
          <div className="p-4 bg-white border border-neutral-300 text-sm text-neutral-500 font-mono">
            Standard OEM maintenance kit details available upon request or in downloadable datasheet.
          </div>
        ) : (
          <div className="bg-white border border-neutral-300 overflow-x-auto shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-neutral-100 text-neutral-700 font-mono text-xs uppercase border-b border-neutral-300">
                  <th scope="col" className="p-3 font-bold">Consumable Type</th>
                  <th scope="col" className="p-3 font-bold">OEM Part Number</th>
                  <th scope="col" className="p-3 font-bold">Aftermarket Equivalents</th>
                  <th scope="col" className="p-3 font-bold text-right">Spares Availability</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {model.consumables.map((c) => (
                  <tr key={c.id} className="hover:bg-[#edf2f7]">
                    <td className="p-3 font-medium text-neutral-900">{c.partType}</td>
                    <td className="p-3 font-mono font-bold text-neutral-900">{c.oemPartNumber}</td>
                    <td className="p-3 font-mono text-neutral-800 text-sm">{c.aftermarketEquivalents}</td>
                    <td className="p-3 text-right">
                      <CheckStockButton
                        modelTitle={`${model.brand.name} ${model.modelCode}`}
                        modelId={model.id}
                        partName={c.partType}
                        partNumber={c.oemPartNumber}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <SparesMonetizationBar
          modelId={model.id}
          modelTitle={`${model.brand.name} ${model.modelCode}`}
          categorySlug={model.category.slug}
          primaryPartNumber={model.consumables?.[0]?.oemPartNumber}
        />

        <PartnerProcurementStrip
          modelId={model.id}
          modelTitle={`${model.brand.name} ${model.modelCode}`}
          categorySlug={model.category.slug}
          brandName={model.brand.name}
        />
      </div>

      {/* Brand Service Network & Support */}
      <div className="bg-white border border-neutral-300 p-6 space-y-3">
        <div className="flex items-center gap-2.5 border-b border-neutral-200 pb-2.5">
          <Building2 className="w-5 h-5 text-neutral-800" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900 font-mono">
            {model.brand.name} Manufacturer Information & Service
          </h3>
        </div>

        <p className="text-sm text-neutral-600 leading-relaxed">
          {model.brand.description}
        </p>

        {model.brand.serviceNotes && (
          <div className="p-3 bg-neutral-50 border border-neutral-200 text-sm text-neutral-800 font-mono">
            <strong>Service Dispatch SLA:</strong> {model.brand.serviceNotes}
          </div>
        )}
      </div>

      {/* Frequently Asked Questions (AEO & AI Search Snippet Grounding) */}
      <div className="bg-white border border-neutral-300 p-6 space-y-5">
        <div className="space-y-1">
          <h2 className="text-base font-bold uppercase tracking-wider text-neutral-900 font-mono flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-neutral-800" />
            <span>Frequently Asked Questions: {model.brand.name} {model.modelCode}</span>
          </h2>
          <p className="text-xs text-neutral-500 font-mono">
            Standardized technical Q&amp;A for plant engineers, procurement specialists, and field mechanics.
          </p>
        </div>

        <div className="divide-y divide-neutral-200">
          {modelFaqs.map((faq, idx) => (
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

      {/* Alternative Models in Same Rating Tier */}
      {alternatives.length > 0 && (
        <div className="space-y-4 pt-2 no-print">
          <div className="flex items-center justify-between border-b border-neutral-300 pb-2.5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900 font-mono">
              Alternative {model.primaryRatingValue} {model.primaryRatingUnit} {model.category.name}
            </h3>
            <Link
              href={`/${model.category.slug}/rating/${model.primaryRatingValue.toString().replace(".", "-")}-${model.primaryRatingUnit.toLowerCase()}`}
              className="text-sm text-neutral-900 underline underline-offset-2 decoration-neutral-400 hover:decoration-neutral-900 font-semibold"
            >
              Compare All {model.primaryRatingValue} {model.primaryRatingUnit} Models →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {alternatives.map((alt) => {
              const altSpecs = JSON.parse(alt.specsJson || "{}");
              const pairSlug = [model.slug, alt.slug].sort().join("-vs-");
              return (
                <div
                  key={alt.id}
                  className="bg-white border border-neutral-300 p-4 hover:border-neutral-900 transition-none flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-neutral-600 uppercase font-mono">
                        {alt.brand.name}
                      </span>
                      <Badge variant={alt.complianceStandard === "CPCB IV+" ? "cpcb-iv" : "cpcb-ii"}>
                        {alt.complianceStandard}
                      </Badge>
                    </div>
                    <h4 className="text-sm font-bold text-neutral-900 mb-0.5">
                      <Link
                        href={`/${alt.category.slug}/${alt.brand.slug}/${alt.slug}`}
                        className="underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900"
                      >
                        {alt.brand.name} {alt.modelCode}
                      </Link>
                    </h4>
                    <div className="text-xs text-neutral-500 font-mono mb-3">{alt.seriesName}</div>

                    <div className="text-sm text-neutral-800 space-y-1 mb-4 bg-neutral-50 p-2.5 border border-neutral-200 font-mono text-xs">
                      {altSpecs.fuelConsumption75Lph && (
                        <div>Fuel 75%: {altSpecs.fuelConsumption75Lph} L/h</div>
                      )}
                      {altSpecs.freeAirDeliveryCfm && (
                        <div>Air Delivery: {altSpecs.freeAirDeliveryCfm} CFM</div>
                      )}
                      <div>Dry Weight: {alt.dryWeightKg} kg</div>
                      <div>Noise: {alt.noiseLevelDba} dB(A)</div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 pt-2 border-t border-neutral-100">
                    <Link
                      href={`/compare/${pairSlug}`}
                      className="btn-mcmaster-primary text-xs py-1.5 text-center font-mono font-bold"
                    >
                      Compare vs {alt.modelCode} →
                    </Link>
                    <Link
                      href={`/${alt.category.slug}/${alt.brand.slug}/${alt.slug}`}
                      className="text-xs text-neutral-600 text-center hover:underline font-mono"
                    >
                      View Datasheet
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
