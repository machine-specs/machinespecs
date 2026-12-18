import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { getCategoryBySlug } from "@/lib/db/categories";
import { getModelsByCategory } from "@/lib/db/models";
import {
  generateCategoryJsonLd,
  generateBreadcrumbJsonLd,
  generateFaqJsonLd,
  SITE_URL,
} from "@/lib/seo";
import { CategoryCatalogClient } from "@/components/category/CategoryCatalogClient";
import { ArrowLeft, CheckCircle2, HelpCircle } from "lucide-react";

interface Props {
  params: {
    categorySlug: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await getCategoryBySlug(params.categorySlug);

  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  const isDg = category.slug === "diesel-generators";
  const isCompressor = category.slug === "industrial-air-compressors";
  const isTractor = category.slug === "agricultural-machinery";
  const isSolar = category.slug === "solar-inverters";
  const isFood = category.slug === "commercial-food-processing";

  const title = isFood
    ? "Commercial Food Processing Machinery Technical Specs & Matrix | MachineSpecs.in"
    : isSolar
    ? "Commercial & Industrial Solar Inverters Technical Matrix | MachineSpecs.in"
    : isTractor
    ? "Agricultural Machinery & Tractor Specifications (India) | MachineSpecs.in"
    : isCompressor
    ? "Industrial Air Compressors Technical Matrix & Specs | MachineSpecs.in"
    : isDg
    ? "Diesel Generators Specifications & Technical Matrix | MachineSpecs.in"
    : `${category.name} Specifications & Technical Matrix | MachineSpecs.in`;

  const description = isFood
    ? "Complete technical specification directory for commercial food processing equipment in India. Compare pulverizers, dough kneaders, planetary mixers, and steam jacketed kettles with verified motor ratings, SS 304/316 metallurgy, throughput (kg/hr), and FSSAI sanitary compliance."
    : isSolar
    ? "Complete technical specification directory for commercial grid-tied and string solar inverters in India. Compare MPPT efficiency, DC input voltage, AFCI protection, and BIS IS 16221 compliance."
    : isTractor
    ? "Complete technical specification directory for tractors and agricultural machinery in India. Compare horsepower, PTO power, hydraulic lift capacity, and OEM spare filter cross-references."
    : isCompressor
    ? "Complete technical specification directory for industrial air compressors in India. Free air delivery (CFM), working pressure (bar), motor ratings, and spare filters."
    : isDg
    ? `Complete technical specification directory for ${category.name} in India. Compare verified models with CPCB IV+ compliance, fuel consumption curves, canopy dimensions, and OEM filter cross-references.`
    : `${category.description} Compare verified ${category.name.toLowerCase()} models in India with technical specs, physical dimensions, PDF datasheets, and OEM spare parts cross-references.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/${category.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${category.slug}`,
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const category = await getCategoryBySlug(params.categorySlug);

  if (!category) {
    notFound();
  }

  // If category is Coming Soon / Inactive
  if (!category.isActive) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-14">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 underline underline-offset-2 decoration-neutral-400 hover:decoration-neutral-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Machinery Directory</span>
        </Link>

        <div className="bg-white border border-neutral-300 p-8 sm:p-10 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 font-mono">
              STATUS: UNDER VERIFICATION
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 uppercase">
              {category.name} Specification Database
            </h1>
            <p className="text-sm text-neutral-600 max-w-xl leading-relaxed">
              Technical datasheets, motor ratings, and compliance test certificates for Indian {category.name.toLowerCase()} are currently being indexed.
            </p>
          </div>

          <div className="max-w-md p-4 bg-neutral-50 border border-neutral-300 space-y-3">
            <div className="text-xs font-bold text-neutral-800 uppercase font-mono">
              Notification Registry
            </div>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter engineering / procurement email"
                className="flex-1 px-3 py-2 text-sm bg-white border border-neutral-300 text-neutral-900 focus:outline-none focus:border-neutral-900"
              />
              <button className="px-4 py-2 bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider hover:bg-black transition-colors">
                Notify
              </button>
            </div>
          </div>

          <div className="pt-2">
            <Link href="/diesel-generators" className="btn-mcmaster-primary">
              <span>Explore Active Catalog: Diesel Generators →</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const models = await getModelsByCategory(category.slug);

  // Extract unique brands, rating tiers, and standards
  const brands = Array.from(
    new Map(models.map((m) => [m.brand.id, m.brand])).values()
  );

  const ratingTiers = Array.from(
    new Set(models.map((m) => m.primaryRatingValue))
  ).sort((a, b) => a - b);

  const standards = Array.from(
    new Set(models.map((m) => m.complianceStandard))
  );

  const isDg = category.slug === "diesel-generators";
  const isCompressor = category.slug === "industrial-air-compressors";
  const isTractor = category.slug === "agricultural-machinery";
  const isSolar = category.slug === "solar-inverters";
  const isFood = category.slug === "commercial-food-processing";

  const brandNamesList = brands.slice(0, 6).map((b) => b.name).join(", ");
  const standardsList = standards.slice(0, 4).join(", ");

  const categoryFaqs = isFood
    ? [
        {
          question: `What food contact metallurgy standards are required for commercial food machinery in India?`,
          answer: `Under FSSAI (Food Safety and Standards Authority of India) Schedule 4 and BIS IS 11461, all surfaces coming into direct contact with food must be fabricated from non-corrosive, non-toxic stainless steel. AISI 304 (18/8 Chrome-Nickel) is standard for dry grain, bakery dough, and non-acidic foods, while AISI 316 / 316L (containing 2-3% Molybdenum) is mandatory for acidic sauces, tomato pastes, pickles, and high-temperature steam boiling pans.`,
        },
        {
          question: `What is the difference between an Impact Pulverizer and a Hammer Mill?`,
          answer: `Impact Pulverizers utilize high-speed whirling beaters (operating at 2880 to 4500 RPM) against serrated chamber liners with an integrated air blower or cyclone to produce ultra-fine powders (60 to 200 Mesh) suitable for spices, sugar, and grains. Hammer mills feature swinging heavy-duty rectangular hammers designed for coarse to medium grinding (20 to 60 Mesh) and fibrous materials like cattle feed and turmeric rhizomes.`,
        },
        {
          question: `Why is a spiral dough kneader preferred over a planetary mixer for bread dough?`,
          answer: `Spiral dough kneaders feature a rotating stainless steel bowl synchronized with a stationary spiral hook tool. This delivers gentle, progressive stretching that aligns gluten molecules without tearing them or imparting excess frictional heat (keeping dough rise temperature below 2°C). Planetary mixers use a fixed bowl with a multi-axis revolving agitator, ideal for cake batters, creams, meringues, and soft cookie dough.`,
        },
        {
          question: `What pressure certifications apply to steam jacketed boiling pans in India?`,
          answer: `Tilting and stationary steam jacketed kettles operate under pressurized steam (typically 2.5 to 5.0 bar). In India, steam vessels operating above 3.5 bar with high-capacity volumes must comply with the Indian Boiler Regulations (IBR) and feature dual pop-action ASME safety relief valves, vacuum breakers, and calibrated pressure gauges.`,
        },
      ]
    : isSolar
    ? [
        {
          question: `What mandatory standards apply to grid-tied solar inverters in India?`,
          answer: `Grid-tied and string solar inverters in India must comply with Bureau of Indian Standards (BIS) certification under IS 16221 (Part 2) for safety of power converters and IS 16169 for anti-islanding protection and utility interconnection. Globally, they adhere to IEC 62109-1/2 safety codes and IEC 61727 / IEC 62116 grid compliance.`,
        },
        {
          question: `What is the significance of MPPT count in commercial rooftop solar inverters?`,
          answer: `Maximum Power Point Tracking (MPPT) optimizes the DC voltage-current curve of solar PV strings. Multiple independent MPPTs (typically 2 to 10 trackers in C&I string inverters) prevent power yield losses caused by partial roof shading, uneven module orientation, string azimuth variations, and differing string lengths across industrial shed roofs.`,
        },
        {
          question: `What is AI Arc Fault Circuit Interruption (AFCI) on solar inverters?`,
          answer: `DC arc faults represent the primary fire hazard in high-voltage PV arrays (up to 1100V or 1500V DC). Modern commercial inverters (such as Huawei FusionSolar and Sungrow CX) utilize machine-learning AFCI to detect micro-arcs within 0.5 seconds, triggering an immediate inverter shutdown before arcing can ignite cable trays or roof membranes.`,
        },
        {
          question: `Which solar inverter brands are widely used in Indian industrial rooftop projects?`,
          answer: `Top OEM manufacturers for Indian industrial and commercial installations include Sungrow (operating a 10 GW facility in Bengaluru), Growatt, Huawei FusionSolar, Solis (Ginlong Technologies), GoodWe, and Havells Solar (Enviro GTi series). All technical datasheets and OEM parts are indexed here on MachineSpecs.in.`,
        },
      ]
    : isTractor
    ? [
        {
          question: `What emission norms apply to agricultural tractors in India?`,
          answer: `Agricultural tractors in India are governed by TREM (Tractor Emission Norms) IV and Bharat Stage emission standards, which mandate stringent limits on Particulate Matter (PM) and Nitrogen Oxides (NOx) for tractors above 50 HP (37 kW) through electronic common rail (CRDi) engine management and advanced exhaust gas recirculation (EGR).`,
        },
        {
          question: `What is the difference between Engine HP and PTO HP in tractors?`,
          answer: `Engine Horsepower (HP) is the gross mechanical power generated at the flywheel. Power Take-Off (PTO) Horsepower is the actual usable mechanical power delivered through the rear splined shaft to driven agricultural implements like rotavators, threshers, and balers. In Indian tractors, PTO HP is typically 85% to 90% of rated Engine HP.`,
        },
        {
          question: `How much hydraulic lift capacity is required for Indian farm implements?`,
          answer: `For standard 35 to 45 HP utility tractors, a hydraulic lift capacity of 1,200 to 1,700 kg is standard for 7-to-9 tyne cultivators, disc harrows, and 5-to-6 foot rotavators. Heavy-duty 50+ HP commercial farming and haulage tractors feature lift capacities of 2,000 to 2,500 kg to handle heavy multi-bottom reversible MB plows, subsoilers, and loaded laser land levelers.`,
        },
        {
          question: `Which brands offer agricultural tractors in India?`,
          answer: `Major OEM manufacturers include Mahindra Tractors, Swaraj Tractors, John Deere India, Sonalika Tractors, Massey Ferguson (TAFE), Farmtrac & Powertrac (Escorts Kubota), New Holland India, and Eicher Tractors. All verified technical datasheets are cataloged here on MachineSpecs.in.`,
        },
      ]
    : isCompressor
    ? [
        {
          question: `What standard governs industrial air compressor performance ratings in India?`,
          answer: `Industrial rotary screw and reciprocating compressors are rated in accordance with ISO 1217:2009 (Annex C for fixed speed, Annex E for variable speed VFD). This measures Free Air Delivery (FAD in CFM or m³/min) under standard reference atmospheric conditions (1 bar, 20°C, 0% relative humidity).`,
        },
        {
          question: `What is the relationship between CFM, working pressure (bar), and motor horsepower?`,
          answer: `At standard 7.5 to 8.5 bar industrial working pressure, a screw compressor typically delivers approximately 4.5 to 5.0 CFM of compressed air per electric motor horsepower (HP). For example, a 15 HP compressor delivers roughly 68 CFM, while a 50 HP unit delivers approximately 235 CFM.`,
        },
        {
          question: `Which brands manufacture industrial rotary screw compressors in India?`,
          answer: `Major OEM manufacturers include ELGi Equipments (EG & EN series), Atlas Copco India (G & GA VSD+ series), Ingersoll Rand India, Kaeser Compressors India, and Chicago Pneumatic India.`,
        },
      ]
    : isDg
    ? [
        {
          question: `What are the CPCB IV+ emission norms for diesel generators in India?`,
          answer: `CPCB IV+ (effective from July 2023 and July 2024 across power brackets) mandates approximately 90% reduction in Particulate Matter (PM) and significant cuts in Nitrogen Oxides (NOx) compared to older CPCB II gensets. CPCB IV+ generators utilize common-rail CRDi electronic fuel systems and advanced aftertreatment devices like DOC, DPF, or SCR.`,
        },
        {
          question: `How do I calculate the fuel consumption of an industrial diesel generator?`,
          answer: `Specific fuel consumption for modern Indian CRDi diesel generators averages 0.17 to 0.19 liters of high-speed diesel per kVA per hour at 75% prime loading. For example, a 62.5 kVA generator consumes roughly 11.5 to 12.0 L/hr, and a 125 kVA generator consumes approximately 22 L/hr at 75% load.`,
        },
        {
          question: `Which brands offer CPCB IV+ silent diesel generators in India?`,
          answer: `Major OEM manufacturers include Kirloskar Oil Engines (KOEL iGreen 2.0), Cummins India, Mahindra Powerol, Ashok Leyland, TMTL (Eicher Engines), and Baudouin India. All verified datasheets are cataloged here on MachineSpecs.in.`,
        },
        {
          question: `What acoustic noise level is legally permitted for DG sets in India?`,
          answer: `Under Central Pollution Control Board (CPCB) sound attenuation regulations, silent acoustic canopies must ensure the sound pressure level does not exceed 75 dB(A) measured at a distance of 1 meter in free-field conditions.`,
        },
      ]
    : [
        {
          question: `What technical standards apply to ${category.name} in India?`,
          answer: `Indexed ${category.name.toLowerCase()} models on MachineSpecs.in conform to recognized Indian and international standards${standardsList ? ` including ${standardsList}` : ""}. Always verify site-specific electrical, safety, and environmental compliance with the OEM datasheet before commissioning.`,
        },
        {
          question: `Which OEM manufacturers offer ${category.name} in India?`,
          answer: `${brandNamesList ? `Verified OEMs indexed in this category include ${brandNamesList}. ` : ""}Every model page provides standardized ratings, physical footprints, downloadable PDF datasheets, and OEM/aftermarket spares cross-references.`,
        },
        {
          question: `How can I compare ${category.name} models and request B2B quotes?`,
          answer: `Use the side-by-side comparison selector on any row or card to evaluate ratings, dimensions, and dry weights, or click Request Quote to route your project specifications to authorized Indian dealers.`,
        },
      ];

  const jsonLd = generateCategoryJsonLd({
    name: category.name,
    slug: category.slug,
    description: category.description,
    modelCount: models.length,
    models: models.map((m) => ({
      name: `${m.brand.name} ${m.modelCode} (${m.primaryRatingValue} ${m.primaryRatingUnit})`,
      url: `/${category.slug}/${m.brand.slug}/${m.slug}`,
    })),
  });

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: category.name, url: `/${category.slug}` },
  ]);

  const faqJsonLd = generateFaqJsonLd(categoryFaqs);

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

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-neutral-600 font-mono">
        <Link
          href="/"
          className="underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900 text-neutral-700"
        >
          Home
        </Link>
        <span>/</span>
        <span className="font-bold text-neutral-900">{category.name}</span>
      </nav>

      {/* Main Catalog Component */}
      <CategoryCatalogClient
        category={{
          name: category.name,
          slug: category.slug,
          description: category.description,
        }}
        models={models as any}
        brands={brands}
        ratingTiers={ratingTiers}
        standards={standards}
      />

      {/* Category Level FAQ Section for AI Search Grounding */}
      <div className="bg-white border border-neutral-300 p-6 space-y-5">
        <div className="space-y-1">
          <h2 className="text-base font-bold uppercase tracking-wider text-neutral-900 font-mono flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-neutral-800" />
            <span>Frequently Asked Questions: {category.name} in India</span>
          </h2>
          <p className="text-xs text-neutral-500 font-mono">
            Regulatory standards, fuel metrics, and technical considerations for Indian plant engineers.
          </p>
        </div>

        <div className="divide-y divide-neutral-200">
          {categoryFaqs.map((faq, idx) => (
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
