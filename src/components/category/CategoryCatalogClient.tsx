"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Badge } from "@/components/common/Badge";
import { useCompare } from "@/context/CompareContext";
import {
  Grid,
  List,
  GitCompare,
  Calculator,
} from "lucide-react";

interface CategoryModel {
  id: string;
  modelCode: string;
  slug: string;
  seriesName: string;
  productionStatus: string;
  complianceStandard: string;
  primaryRatingValue: number;
  primaryRatingUnit: string;
  phaseOrPowerType: string;
  lengthMm: number;
  widthMm: number;
  heightMm: number;
  dryWeightKg: number;
  noiseLevelDba: number;
  specsJson: string;
  imageUrl?: string | null;
  brochureR2Url?: string | null;
  brand: {
    id: string;
    name: string;
    slug: string;
  };
  category: {
    name: string;
    slug: string;
  };
}

interface CategoryCatalogClientProps {
  category: {
    name: string;
    slug: string;
    description: string;
  };
  models: CategoryModel[];
  brands: Array<{ id: string; name: string; slug: string }>;
  ratingTiers: number[];
  standards: string[];
}

export function CategoryCatalogClient({
  category,
  models,
  brands,
  ratingTiers,
  standards,
}: CategoryCatalogClientProps) {
  const searchParams = useSearchParams();
  const initialBrand = searchParams.get("brand") || "all";
  const initialRating = searchParams.get("rating") || "all";

  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [selectedRating, setSelectedRating] = useState<string>(initialRating);
  const [selectedStandard, setSelectedStandard] = useState<string>("all");
  const [selectedPhase, setSelectedPhase] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [sortBy, setSortBy] = useState<"rating-asc" | "rating-desc" | "fuel-asc" | "weight-asc">("rating-asc");

  const isDg = category.slug === "diesel-generators";
  const isCompressor = category.slug === "industrial-air-compressors";
  const isTractor = category.slug === "agricultural-machinery";
  const isFood = category.slug === "commercial-food-processing";
  const primaryUnit = models[0]?.primaryRatingUnit || (isTractor || isFood ? "HP" : isCompressor ? "CFM" : "kVA");

  const { addItem, isInCompare, openQuoteModal } = useCompare();

  // Filter models (strict requirement: do not list if brochure is not available)
  const filteredModels = useMemo(() => {
    return models
      .filter((m) => {
        if (!m.brochureR2Url) return false;
        if (selectedBrand !== "all" && m.brand.slug !== selectedBrand) return false;
        if (selectedRating !== "all" && m.primaryRatingValue !== parseFloat(selectedRating)) return false;
        if (selectedStandard !== "all" && m.complianceStandard !== selectedStandard) return false;
        if (selectedPhase !== "all" && m.phaseOrPowerType !== selectedPhase) return false;
        return true;
      })
      .sort((a, b) => {
        const specsA = JSON.parse(a.specsJson || "{}");
        const specsB = JSON.parse(b.specsJson || "{}");

        if (sortBy === "rating-asc") return a.primaryRatingValue - b.primaryRatingValue;
        if (sortBy === "rating-desc") return b.primaryRatingValue - a.primaryRatingValue;
        if (sortBy === "fuel-asc") {
          const fA = specsA.fuelConsumption75Lph || 999;
          const fB = specsB.fuelConsumption75Lph || 999;
          return fA - fB;
        }
        if (sortBy === "weight-asc") return a.dryWeightKg - b.dryWeightKg;
        return 0;
      });
  }, [models, selectedBrand, selectedRating, selectedStandard, selectedPhase, sortBy]);

  const activeFilterCount =
    (selectedBrand !== "all" ? 1 : 0) +
    (selectedRating !== "all" ? 1 : 0) +
    (selectedStandard !== "all" ? 1 : 0) +
    (selectedPhase !== "all" ? 1 : 0);

  const resetFilters = () => {
    setSelectedBrand("all");
    setSelectedRating("all");
    setSelectedStandard("all");
    setSelectedPhase("all");
  };

  return (
    <div className="space-y-6">
      {/* Category Header Box */}
      <div className="bg-white border border-neutral-300 p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 font-bold">
              TECHNICAL CATALOG • {category.name}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 uppercase">
              {category.name} Specifications
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              {category.description}
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {isDg && (
              <Link
                href="/tools/kva-sizing-calculator"
                className="btn-mcmaster-secondary"
              >
                <Calculator className="w-4 h-4 text-neutral-600" />
                <span>kVA Sizing Calculator</span>
              </Link>
            )}
            <button
              onClick={() => openQuoteModal()}
              className="btn-mcmaster-primary"
            >
              Request RFQ / Pricing
            </button>
          </div>
        </div>

        {/* Quick Tier Jump Matrix */}
        <div className="pt-3 border-t border-neutral-200 flex items-center gap-2 overflow-x-auto text-sm">
          <span className="text-xs font-mono text-neutral-500 shrink-0 uppercase font-bold">Jump by {primaryUnit}:</span>
          {ratingTiers.map((tier) => (
            <Link
              key={tier}
              href={`/${category.slug}/rating/${tier.toString().replace(".", "-")}-${primaryUnit.toLowerCase()}`}
              className="px-2.5 py-1 bg-neutral-100 hover:bg-neutral-900 hover:text-white border border-neutral-300 font-mono text-xs text-neutral-800 shrink-0 transition-colors"
            >
              {tier} {primaryUnit}
            </Link>
          ))}
        </div>
      </div>

      {/* Main Grid: Filters + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Filters */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white p-5 border border-neutral-300 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-900 font-mono">
                Filter Specs {activeFilterCount > 0 && `(${activeFilterCount})`}
              </span>
              {activeFilterCount > 0 && (
                <button
                  onClick={resetFilters}
                  className="text-xs text-neutral-900 underline underline-offset-2 decoration-neutral-400 hover:decoration-neutral-900 font-semibold"
                >
                  Reset
                </button>
              )}
            </div>

            {/* Brand Facet */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono block">
                Manufacturer
              </label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full mcmaster-input"
              >
                <option value="all">All Manufacturers</option>
                {brands.map((b) => (
                  <option key={b.id} value={b.slug}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Rating Tier Facet */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono block">
                Capacity ({primaryUnit})
              </label>
              <select
                value={selectedRating}
                onChange={(e) => setSelectedRating(e.target.value)}
                className="w-full mcmaster-input"
              >
                <option value="all">All Capacities</option>
                {ratingTiers.map((t) => (
                  <option key={t} value={t.toString()}>
                    {t} {primaryUnit}
                  </option>
                ))}
              </select>
            </div>

            {/* Compliance Standard Facet */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono block">
                Emission Compliance
              </label>
              <div className="space-y-1.5">
                {["all", ...standards].map((std) => (
                  <label
                    key={std}
                    className="flex items-center gap-2 text-sm text-neutral-800 cursor-pointer hover:text-black"
                  >
                    <input
                      type="radio"
                      name="standard"
                      checked={selectedStandard === std}
                      onChange={() => setSelectedStandard(std)}
                      className="accent-neutral-900"
                    />
                    <span className="font-mono text-sm">{std === "all" ? "All Standards" : std}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Phase Facet */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono block">
                Phase Configuration
              </label>
              <div className="flex gap-1.5">
                {["all", "3-Phase", "1-Phase"].map((phase) => (
                  <button
                    key={phase}
                    type="button"
                    onClick={() => setSelectedPhase(phase)}
                    className={`flex-1 py-1.5 text-xs border transition-none font-mono ${
                      selectedPhase === phase
                        ? "bg-neutral-900 text-white font-bold border-neutral-900"
                        : "bg-white text-neutral-800 border-neutral-300 hover:bg-neutral-100"
                    }`}
                  >
                    {phase === "all" ? "All" : phase}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Catalog Listing Area */}
        <div className="lg:col-span-3 space-y-3.5">
          {/* Controls Bar */}
          <div className="bg-white px-4 py-2.5 border border-neutral-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-sm text-neutral-700 font-mono">
              Showing <span className="font-bold text-neutral-900">{filteredModels.length}</span> matching equipment models
            </div>

            <div className="flex items-center gap-3">
              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2 text-sm">
                <span className="text-neutral-500 font-mono">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-white border border-neutral-300 p-1.5 text-sm text-neutral-900 font-medium focus:outline-none focus:border-neutral-900"
                >
                  <option value="rating-asc">Capacity ({primaryUnit}): Low to High</option>
                  <option value="rating-desc">Capacity ({primaryUnit}): High to Low</option>
                  {isDg && <option value="fuel-asc">Fuel Efficiency (L/hr)</option>}
                  <option value="weight-asc">Lowest Weight (kg)</option>
                </select>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center border border-neutral-300">
                <button
                  type="button"
                  onClick={() => setViewMode("table")}
                  className={`p-2 text-sm ${
                    viewMode === "table" ? "bg-neutral-900 text-white" : "bg-white text-neutral-700 hover:bg-neutral-100"
                  }`}
                  title="Spec Table View"
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`p-2 text-sm ${
                    viewMode === "grid" ? "bg-neutral-900 text-white" : "bg-white text-neutral-700 hover:bg-neutral-100"
                  }`}
                  title="Card Grid View"
                >
                  <Grid className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {filteredModels.length === 0 ? (
            <div className="bg-white p-10 text-center border border-neutral-300 space-y-3">
              <div className="text-neutral-600 font-mono text-sm">No models match your selected filters.</div>
              <button
                onClick={resetFilters}
                className="btn-mcmaster-primary"
              >
                Reset Filters
              </button>
            </div>
          ) : viewMode === "table" ? (
            /* Spec Table */
            <div className="bg-white border border-neutral-300 overflow-x-auto">
              <table className="industrial-table">
                <thead>
                  <tr>
                    <th>Model Code & Manufacturer</th>
                    <th>{isTractor ? "Engine Power" : isCompressor ? "Free Air Delivery" : isFood ? "Motor Power" : "Capacity"}</th>
                    <th>{isTractor ? "PTO & Lift" : isCompressor ? "Working Pressure" : isFood ? "Throughput / Batch" : "Compliance"}</th>
                    <th>{isTractor ? "Transmission" : isCompressor ? "Cooling Method" : isFood ? "Metallurgy" : isDg ? "Fuel @ 75% Load" : "Dimensions (L×W×H)"}</th>
                    <th>{isTractor ? "Engine Spec" : isCompressor ? "Motor Power" : isFood ? "Speed & Mesh" : isDg ? "Engine Model" : "Power / Phase"}</th>
                    <th>{isTractor ? "Operating Weight" : "Dry Weight"}</th>
                    <th>{isTractor ? "Compliance" : isCompressor ? "Compliance" : isFood ? "Standard" : isDg ? "Noise Level" : "Noise / Rating"}</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredModels.map((m) => {
                    const specs = JSON.parse(m.specsJson || "{}");
                    const inCompare = isInCompare(m.id);

                    return (
                      <tr key={m.id}>
                        <td>
                          <div>
                            <div className="font-bold text-neutral-900 text-sm">
                              <Link
                                href={`/${m.category.slug}/${m.brand.slug}/${m.slug}`}
                                className="underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900"
                              >
                                {m.brand.name} {m.modelCode}
                              </Link>
                            </div>
                            <div className="text-xs text-neutral-500 font-mono mt-0.5">{m.seriesName}</div>
                          </div>
                        </td>
                        <td className="whitespace-nowrap font-mono font-bold text-neutral-900 text-sm">
                          {m.primaryRatingValue} {m.primaryRatingUnit}
                          <span className="text-xs text-neutral-500 font-normal block font-sans">
                            {isTractor
                              ? (specs.ptoHp ? `${specs.ptoHp} HP PTO` : m.phaseOrPowerType)
                              : isCompressor
                              ? (specs.motorPowerHp ? `${specs.motorPowerHp} HP Motor` : "")
                              : isFood
                              ? `${specs.motorPowerKw || 2.2} kW • ${m.phaseOrPowerType}`
                              : isDg
                              ? `${specs.primeRatingKw || 0} kW • ${m.phaseOrPowerType}`
                              : m.phaseOrPowerType}
                          </span>
                        </td>
                        <td>
                          {isTractor ? (
                            <div>
                              <span className="font-mono font-bold text-neutral-900 text-sm">
                                {specs.liftingCapacityKg ? `${specs.liftingCapacityKg} kg Lift` : "—"}
                              </span>
                              <span className="text-xs text-neutral-500 block font-mono">
                                {specs.ptoSpeedRpm ? specs.ptoSpeedRpm.split("/")[0] : ""}
                              </span>
                            </div>
                          ) : isCompressor ? (
                            <div>
                              <span className="font-mono font-bold text-neutral-900 text-sm">
                                {specs.workingPressureBar ? `${specs.workingPressureBar} bar` : "—"}
                              </span>
                              <span className="text-xs text-neutral-500 block font-mono">
                                {specs.motorPowerKw ? `${specs.motorPowerKw} kW` : ""}
                              </span>
                            </div>
                          ) : isFood ? (
                            <div>
                              <span className="font-mono font-bold text-neutral-900 text-sm">
                                {specs.processingCapacityKgHr ? `${specs.processingCapacityKgHr} kg/hr` : "—"}
                              </span>
                              <span className="text-xs text-neutral-500 block font-mono">
                                {specs.batchCapacityKg ? `Batch: ${specs.batchCapacityKg} kg` : specs.bowlOrChamberVolumeLiters ? `Vol: ${specs.bowlOrChamberVolumeLiters} L` : ""}
                              </span>
                            </div>
                          ) : (
                            <Badge variant={m.complianceStandard === "CPCB IV+" ? "cpcb-iv" : "cpcb-ii"}>
                              {m.complianceStandard}
                            </Badge>
                          )}
                        </td>
                        <td className="whitespace-nowrap font-mono font-bold text-neutral-900 text-sm">
                          {isTractor ? (
                            <div>
                              <span className="font-medium text-neutral-900 text-sm">
                                {specs.gearbox || specs.transmissionType || "—"}
                              </span>
                              <span className="text-xs text-neutral-500 block font-mono">
                                {m.phaseOrPowerType}
                              </span>
                            </div>
                          ) : isCompressor ? (
                            <div>
                              <span className="font-medium text-neutral-900 text-sm">{specs.coolingMethod || "Air Cooled"}</span>
                              <span className="text-xs text-neutral-500 block font-mono">{specs.airendType || ""}</span>
                            </div>
                          ) : isFood ? (
                            <div>
                              <span className="font-medium text-neutral-900 text-sm">
                                {specs.contactMaterialGrade ? String(specs.contactMaterialGrade).split(" ")[0] : "SS 304"} Grade
                              </span>
                              <span className="text-xs text-neutral-500 block font-mono">{m.phaseOrPowerType}</span>
                            </div>
                          ) : isDg ? (
                            <>
                              {specs.fuelConsumption75Lph ? `${specs.fuelConsumption75Lph} L/h` : "—"}
                              <span className="text-xs text-neutral-500 font-normal block">
                                100%: {specs.fuelConsumption100Lph || "—"} L/h
                              </span>
                            </>
                          ) : (
                            <span className="font-mono text-neutral-900 font-medium text-xs">
                              {m.lengthMm}×{m.widthMm}×{m.heightMm} mm
                            </span>
                          )}
                        </td>
                        <td className="text-sm text-neutral-700">
                          {isTractor ? (
                            <div>
                              <span className="font-mono text-neutral-900 font-medium">{specs.engineMake || specs.engineCylinders || "—"}</span>
                              <span className="text-xs text-neutral-500 block font-mono">
                                {specs.displacementCc ? `${specs.displacementCc} cc` : ""}
                              </span>
                            </div>
                          ) : isCompressor ? (
                            <div>
                              <span className="font-mono text-neutral-900 font-medium">{specs.motorPowerHp ? `${specs.motorPowerHp} HP` : "—"}</span>
                              <span className="text-xs text-neutral-500 block font-mono">{m.phaseOrPowerType}</span>
                            </div>
                          ) : isFood ? (
                            <div>
                              <span className="font-mono text-neutral-900 font-medium">{String(specs.operatingSpeedRpm || "1440 RPM").split("/")[0]}</span>
                              <span className="text-xs text-neutral-500 block font-mono">
                                {specs.finenessMesh ? String(specs.finenessMesh).slice(0, 20) : ""}
                              </span>
                            </div>
                          ) : isDg ? (
                            <>
                              <span className="font-mono text-neutral-900 font-medium">{specs.engineModel || "—"}</span>
                              <span className="text-xs text-neutral-500 block font-mono">
                                {specs.displacementCc ? `${specs.displacementCc} cc` : ""}
                              </span>
                            </>
                          ) : (
                            <span className="font-mono text-neutral-900 font-medium">{m.phaseOrPowerType}</span>
                          )}
                        </td>
                        <td className="whitespace-nowrap font-mono text-sm text-neutral-800">
                          {m.dryWeightKg.toLocaleString("en-IN")} kg
                        </td>
                        <td className="whitespace-nowrap font-mono text-sm text-neutral-800">
                          {isTractor ? (
                            <Badge variant="outline">{m.complianceStandard}</Badge>
                          ) : isCompressor ? (
                            <Badge variant="outline">{m.complianceStandard}</Badge>
                          ) : isFood ? (
                            <Badge variant="outline">{m.complianceStandard.split(" / ")[0]}</Badge>
                          ) : (
                            `${m.noiseLevelDba} dB(A)`
                          )}
                        </td>
                        <td className="text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() =>
                                addItem({
                                  id: m.id,
                                  modelCode: m.modelCode,
                                  slug: m.slug,
                                  brandName: m.brand.name,
                                  brandSlug: m.brand.slug,
                                  categorySlug: m.category.slug,
                                  primaryRating: `${m.primaryRatingValue} ${m.primaryRatingUnit}`,
                                  complianceStandard: m.complianceStandard,
                                })
                              }
                              className={`p-1.5 border text-sm transition-none ${
                                inCompare
                                  ? "bg-neutral-900 text-white border-neutral-900"
                                  : "bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-100"
                              }`}
                              title="Add to side-by-side comparison"
                            >
                              <GitCompare className="w-4 h-4" />
                            </button>
                            <Link
                              href={`/${m.category.slug}/${m.brand.slug}/${m.slug}`}
                              className="btn-mcmaster-primary text-xs py-1.5 px-3"
                            >
                              Specs →
                            </Link>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            /* Card Grid View */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredModels.map((m) => {
                const specs = JSON.parse(m.specsJson || "{}");
                const inCompare = isInCompare(m.id);

                return (
                  <div
                    key={m.id}
                    className="bg-white border border-neutral-300 hover:border-neutral-900 p-5 transition-none flex flex-col justify-between"
                  >
                    <div>
                      {/* Product Visual Canopy Thumbnail */}
                      <Link
                        href={`/${m.category.slug}/${m.brand.slug}/${m.slug}`}
                        className="block w-full h-36 bg-neutral-950 overflow-hidden mb-3.5 border border-neutral-200 p-2 relative"
                      >
                        <img
                          src={m.imageUrl || `/uploads/generators/${m.brand.slug}/${m.slug}.png`}
                          alt={`${m.brand.name} ${m.modelCode}`}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                        <span className="absolute top-2 right-2 text-xs font-mono font-bold bg-black text-white border border-neutral-700 px-2 py-0.5">
                          {m.primaryRatingValue} {m.primaryRatingUnit}
                        </span>
                      </Link>

                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-neutral-600 uppercase tracking-wider font-mono">
                          {m.brand.name}
                        </span>
                        <Badge variant={m.complianceStandard === "CPCB IV+" ? "cpcb-iv" : "cpcb-ii"}>
                          {m.complianceStandard}
                        </Badge>
                      </div>

                      <h3 className="text-base font-bold text-neutral-900 mb-0.5">
                        <Link
                          href={`/${m.category.slug}/${m.brand.slug}/${m.slug}`}
                          className="underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900"
                        >
                          {m.brand.name} {m.modelCode}
                        </Link>
                      </h3>
                      <div className="text-xs text-neutral-500 font-mono mb-3">{m.seriesName}</div>

                      <div className="grid grid-cols-2 gap-2.5 p-3 bg-neutral-50 border border-neutral-200 text-sm mb-3.5 font-mono">
                        <div>
                          <span className="text-neutral-500 text-xs uppercase block font-sans">
                            {isTractor ? "Engine Power:" : isCompressor ? "Free Air Delivery:" : isFood ? "Motor Power:" : "Prime Capacity:"}
                          </span>
                          <span className="font-bold text-neutral-900">
                            {m.primaryRatingValue} {m.primaryRatingUnit}
                          </span>
                        </div>
                        <div>
                          <span className="text-neutral-500 text-xs uppercase block font-sans">
                            {isTractor ? "PTO Power:" : isCompressor ? "Working Pressure:" : isFood ? "Throughput:" : isDg ? "Fuel (75% Load):" : "Standard:"}
                          </span>
                          <span className="font-bold text-neutral-900">
                            {isTractor
                              ? (specs.ptoHp ? `${specs.ptoHp} HP` : "—")
                              : isCompressor
                              ? (specs.workingPressureBar ? `${specs.workingPressureBar} bar` : "—")
                              : isFood
                              ? (specs.processingCapacityKgHr ? `${specs.processingCapacityKgHr} kg/hr` : "—")
                              : isDg
                              ? (specs.fuelConsumption75Lph ? `${specs.fuelConsumption75Lph} L/hr` : "—")
                              : m.complianceStandard}
                          </span>
                        </div>
                        <div>
                          <span className="text-neutral-500 text-xs uppercase block font-sans">
                            {isTractor ? "Hydraulic Lift:" : isCompressor ? "Motor Power:" : isFood ? "Metallurgy:" : "Dry Weight:"}
                          </span>
                          <span className="text-neutral-800">
                            {isTractor
                              ? (specs.liftingCapacityKg ? `${specs.liftingCapacityKg} kg` : `${m.dryWeightKg} kg`)
                              : isCompressor
                              ? (specs.motorPowerHp ? `${specs.motorPowerHp} HP` : `${m.dryWeightKg} kg`)
                              : isFood
                              ? (specs.contactMaterialGrade ? String(specs.contactMaterialGrade).split(" ")[0] : "SS 304")
                              : `${m.dryWeightKg} kg`}
                          </span>
                        </div>
                        <div>
                          <span className="text-neutral-500 text-xs uppercase block font-sans">
                            {isTractor ? "Drive Type:" : isCompressor ? "Cooling:" : isFood ? "Batch / Vol:" : "Noise Level:"}
                          </span>
                          <span className="text-neutral-800">
                            {isTractor
                              ? m.phaseOrPowerType
                              : isCompressor
                              ? (specs.coolingMethod || "Air Cooled")
                              : isFood
                              ? (specs.batchCapacityKg ? `${specs.batchCapacityKg} kg` : specs.bowlOrChamberVolumeLiters ? `${specs.bowlOrChamberVolumeLiters} L` : "Standard")
                              : `${m.noiseLevelDba} dB(A)`}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-neutral-200">
                      <Link
                        href={`/${m.category.slug}/${m.brand.slug}/${m.slug}`}
                        className="btn-mcmaster-primary flex-1 text-center"
                      >
                        Specs & Filters
                      </Link>
                      <button
                        onClick={() =>
                          addItem({
                            id: m.id,
                            modelCode: m.modelCode,
                            slug: m.slug,
                            brandName: m.brand.name,
                            brandSlug: m.brand.slug,
                            categorySlug: m.category.slug,
                            primaryRating: `${m.primaryRatingValue} ${m.primaryRatingUnit}`,
                            complianceStandard: m.complianceStandard,
                          })
                        }
                        className={`p-2 border text-sm transition-none ${
                          inCompare
                            ? "bg-neutral-900 text-white border-neutral-900"
                            : "bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-100"
                        }`}
                        title="Add to comparison"
                      >
                        <GitCompare className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
