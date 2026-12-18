import { DieselGeneratorSpecs } from "./types";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://machinespecs.in";
export const SITE_NAME = "MachineSpecs.in | Industrial Machinery & Technical Specification Directory";
export const ALTERNATE_DOMAINS = ["machinespecs.com"];

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function generateBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url.startsWith("/") ? "" : "/"}${item.url}`,
    })),
  };
}

export function generateFaqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function generateWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "MachineSpecs.in",
    alternateName: "MachineSpecs",
    url: SITE_URL,
    description: "Standardized technical specification directory for industrial machinery, diesel generators, and commercial equipment in India.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/diesel-generators?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function generateOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MachineSpecs.in",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    description: "Verified engineering and technical specification directory for industrial equipment and diesel generator sets in India.",
    foundingLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressCountry: "IN",
      },
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "technical support & quotes",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [
      "https://twitter.com/machinespecsin",
      "https://www.linkedin.com/company/machinespecs",
    ],
  };
}

export function generateCategoryJsonLd(category: {
  name: string;
  slug: string;
  description: string;
  modelCount: number;
  models?: Array<{
    name: string;
    url: string;
  }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.name} Specifications & Technical Directory`,
    description: category.description,
    url: `${SITE_URL}/${category.slug}`,
    mainEntity: {
      "@type": "ItemList",
      name: `Indian ${category.name} Catalog`,
      numberOfItems: category.modelCount,
      itemListElement: (category.models || []).slice(0, 30).map((m, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: m.name,
        url: m.url.startsWith("http") ? m.url : `${SITE_URL}${m.url.startsWith("/") ? "" : "/"}${m.url}`,
      })),
    },
  };
}

export function generateBrandJsonLd(category: { name: string; slug: string }, brand: {
  name: string;
  slug: string;
  description: string;
  country: string;
  models?: Array<{
    name: string;
    url: string;
  }>;
}) {
  const isCompressor = category.slug === "industrial-air-compressors";
  const isTractor = category.slug === "agricultural-machinery";
  const isSolar = category.slug === "solar-inverters";
  const isFood = category.slug === "commercial-food-processing";
  
  const descriptionText = isFood
    ? `Complete technical specifications for ${brand.name} commercial food processing machinery in India. Motor power (HP), batch throughput (kg/hr), SS304/SS316 food-grade metallurgy, and service network.`
    : isSolar
    ? `Complete technical specifications for ${brand.name} solar inverters in India. Rated AC power (kW), MPPT efficiency, DC operating voltage, BIS certification, and warranty network.`
    : isCompressor
    ? `Complete technical specifications for ${brand.name} industrial air compressors in India. Free air delivery (CFM), working pressure (bar), motor ratings, energy efficiency, and service network.`
    : isTractor
    ? `Complete technical specifications for ${brand.name} tractors and farm equipment in India. Engine HP, PTO power, lifting capacity, fuel efficiency, and dealership network.`
    : `Complete technical specifications for ${brand.name} ${category.name} in India. Fuel consumption curves (LPH), CPCB IV+ compliance, engine models, and PAN-India service network.`;

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${brand.name} ${category.name} Specifications & Technical Directory (India)`,
    description: descriptionText,
    url: `${SITE_URL}/${category.slug}/${brand.slug}`,
    about: {
      "@type": "Brand",
      name: brand.name,
      description: brand.description,
      originAddress: {
        "@type": "PostalAddress",
        addressCountry: brand.country,
      },
    },
    mainEntity: {
      "@type": "ItemList",
      name: `${brand.name} ${category.name} Models`,
      numberOfItems: brand.models?.length || 0,
      itemListElement: (brand.models || []).map((m, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: m.name,
        url: m.url.startsWith("http") ? m.url : `${SITE_URL}${m.url.startsWith("/") ? "" : "/"}${m.url}`,
      })),
    },
  };
}

export function generateRatingTierJsonLd(
  categoryName: string,
  categorySlug: string,
  ratingValue: number,
  ratingUnit: string,
  count: number,
  models?: Array<{
    name: string;
    url: string;
  }>
) {
  const ratingSlug = `${ratingValue.toString().replace(".", "-")}-${ratingUnit.toLowerCase()}`;
  const isCompressor = categorySlug === "industrial-air-compressors";
  const isTractor = categorySlug === "agricultural-machinery";
  const isSolar = categorySlug === "solar-inverters";
  const isFood = categorySlug === "commercial-food-processing";

  const descriptionText = isFood
    ? `Compare all ${ratingValue} ${ratingUnit} commercial food processing machines in India. Technical specifications, motor horsepower, hourly throughput (kg/hr), SS 304 food contact grade, and spare parts.`
    : isSolar
    ? `Compare all ${ratingValue} ${ratingUnit} solar inverters in India. Technical specifications, MPPT efficiency, DC input voltage range, and BIS certified models.`
    : isCompressor
    ? `Compare all ${ratingValue} ${ratingUnit} industrial air compressor models in India. Technical specifications, free air delivery (FAD), working pressure (bar), and spare filters.`
    : isTractor
    ? `Compare all ${ratingValue} ${ratingUnit} tractors in India. Engine specs, PTO horsepower, hydraulic lifting capacity, and implement compatibility.`
    : `Compare all ${ratingValue} ${ratingUnit} ${categoryName} models in India. Technical specifications, CPCB IV+ / CPCB II compliance, fuel consumption (L/hr), and spare parts.`;

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${ratingValue} ${ratingUnit} ${categoryName} Specifications & Comparison (India)`,
    description: descriptionText,
    url: `${SITE_URL}/${categorySlug}/rating/${ratingSlug}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: count,
      itemListElement: (models || []).map((m, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: m.name,
        url: m.url.startsWith("http") ? m.url : `${SITE_URL}${m.url.startsWith("/") ? "" : "/"}${m.url}`,
      })),
    },
  };
}

export function generateComparisonJsonLd(
  modelA: {
    modelCode: string;
    slug: string;
    primaryRatingValue: number;
    primaryRatingUnit: string;
    brand: { name: string; slug: string };
    category: { name: string; slug: string };
  },
  modelB: {
    modelCode: string;
    slug: string;
    primaryRatingValue: number;
    primaryRatingUnit: string;
    brand: { name: string; slug: string };
    category: { name: string; slug: string };
  },
  canonicalUrl: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${modelA.brand.name} ${modelA.modelCode} vs ${modelB.brand.name} ${modelB.modelCode} Comparison`,
    description: `Side-by-side engineering comparison between ${modelA.brand.name} ${modelA.modelCode} and ${modelB.brand.name} ${modelB.modelCode}. Technical specs, fuel efficiency, dimensions, acoustic noise, and OEM spare parts cross-references.`,
    url: canonicalUrl,
    mainEntity: {
      "@type": "ItemList",
      name: `Comparison: ${modelA.brand.name} ${modelA.modelCode} vs ${modelB.brand.name} ${modelB.modelCode}`,
      numberOfItems: 2,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: `${modelA.brand.name} ${modelA.modelCode} (${modelA.primaryRatingValue} ${modelA.primaryRatingUnit})`,
          url: `${SITE_URL}/${modelA.category.slug}/${modelA.brand.slug}/${modelA.slug}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: `${modelB.brand.name} ${modelB.modelCode} (${modelB.primaryRatingValue} ${modelB.primaryRatingUnit})`,
          url: `${SITE_URL}/${modelB.category.slug}/${modelB.brand.slug}/${modelB.slug}`,
        },
      ],
    },
  };
}

export function generateProductJsonLd(model: {
  modelCode: string;
  slug: string;
  primaryRatingValue: number;
  primaryRatingUnit: string;
  seriesName: string;
  complianceStandard: string;
  phaseOrPowerType: string;
  dryWeightKg: number;
  noiseLevelDba: number;
  imageUrl?: string | null;
  brand: { name: string; slug: string };
  category: { name: string; slug: string };
  parsedSpecs: DieselGeneratorSpecs;
}) {
  const specs = model.parsedSpecs;
  const canonicalUrl = `${SITE_URL}/${model.category.slug}/${model.brand.slug}/${model.slug}`;
  const imageUrl = model.imageUrl ? (model.imageUrl.startsWith("http") ? model.imageUrl : `${SITE_URL}${model.imageUrl}`) : `${SITE_URL}/icon.svg`;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${model.brand.name} ${model.primaryRatingValue} ${model.primaryRatingUnit} ${model.category.name} (${model.modelCode})`,
    description: `${model.brand.name} ${model.seriesName} ${model.modelCode} - ${model.primaryRatingValue} ${model.primaryRatingUnit} (${specs.primeRatingKw || 0} kW) ${model.phaseOrPowerType} ${model.complianceStandard} compliant industrial machine. Rated fuel consumption ${specs.fuelConsumption75Lph ? `${specs.fuelConsumption75Lph} L/hr at 75% load` : "standard"}.`,
    url: canonicalUrl,
    image: [imageUrl],
    sku: model.modelCode,
    mpn: model.modelCode,
    brand: {
      "@type": "Brand",
      name: model.brand.name,
    },
    manufacturer: {
      "@type": "Organization",
      name: model.brand.name,
    },
    category: model.category.name,
    weight: {
      "@type": "QuantitativeValue",
      value: model.dryWeightKg,
      unitCode: "KGM",
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: "100000",
      highPrice: "5000000",
      offerCount: "1",
      priceValidUntil: "2027-12-31",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: "Authorized OEM Dealerships PAN-India",
      },
    },
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Prime Capacity",
        value: `${model.primaryRatingValue} ${model.primaryRatingUnit}`,
      },
      {
        "@type": "PropertyValue",
        name: "Prime Electric Power",
        value: specs.primeRatingKw ? `${specs.primeRatingKw} kW` : undefined,
      },
      {
        "@type": "PropertyValue",
        name: "Standby Capacity",
        value: specs.standbyRatingKva ? `${specs.standbyRatingKva} kVA` : undefined,
      },
      {
        "@type": "PropertyValue",
        name: "Emission Norm",
        value: model.complianceStandard,
      },
      {
        "@type": "PropertyValue",
        name: "Engine Make & Model",
        value: `${specs.engineMake || model.brand.name} ${specs.engineModel || ""}`.trim(),
      },
      {
        "@type": "PropertyValue",
        name: "Engine Displacement",
        value: specs.displacementCc ? `${specs.displacementCc} cc` : undefined,
      },
      {
        "@type": "PropertyValue",
        name: "Cylinder Configuration",
        value: specs.cylinders || undefined,
      },
      {
        "@type": "PropertyValue",
        name: "Aspiration",
        value: specs.aspiration || undefined,
      },
      {
        "@type": "PropertyValue",
        name: "Fuel Consumption 75% Prime Load",
        value: specs.fuelConsumption75Lph ? `${specs.fuelConsumption75Lph} L/hr` : undefined,
      },
      {
        "@type": "PropertyValue",
        name: "Fuel Consumption 100% Load",
        value: specs.fuelConsumption100Lph ? `${specs.fuelConsumption100Lph} L/hr` : undefined,
      },
      {
        "@type": "PropertyValue",
        name: "Fuel Consumption 50% Load",
        value: specs.fuelConsumption50Lph ? `${specs.fuelConsumption50Lph} L/hr` : undefined,
      },
      {
        "@type": "PropertyValue",
        name: "Fuel Tank Capacity",
        value: specs.fuelTankCapacityLiters ? `${specs.fuelTankCapacityLiters} Liters` : undefined,
      },
      {
        "@type": "PropertyValue",
        name: "Lube Oil Sump Capacity",
        value: specs.lubeOilCapacityLiters ? `${specs.lubeOilCapacityLiters} Liters` : undefined,
      },
      {
        "@type": "PropertyValue",
        name: "Recommended Lubricating Oil",
        value: specs.lubeOilGrade || undefined,
      },
      {
        "@type": "PropertyValue",
        name: "Acoustic Enclosure Noise Level",
        value: `${model.noiseLevelDba} dB(A) @ 1m`,
      },
      {
        "@type": "PropertyValue",
        name: "Alternator Make",
        value: specs.alternatorMake || undefined,
      },
      {
        "@type": "PropertyValue",
        name: "Controller Type",
        value: specs.controlPanelModel || undefined,
      },
    ].filter((p) => p.value !== undefined),
  };
}
