"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/common/Badge";
import { useCompare } from "@/context/CompareContext";
import { DieselGeneratorSpecs } from "@/lib/types";
import {
  X,
  Send,
} from "lucide-react";

interface CompareModelData {
  id: string;
  modelCode: string;
  slug: string;
  seriesName: string;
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
  brand: {
    id: string;
    name: string;
    slug: string;
  };
  category: {
    id: string;
    name: string;
    slug: string;
    specSchemaJson: string;
  };
  consumables: Array<{
    partType: string;
    oemPartNumber: string;
    aftermarketEquivalents: string;
  }>;
}

interface CompareClientProps {
  initialModels: CompareModelData[];
  allAvailableModels: Array<{
    id: string;
    modelCode: string;
    primaryRatingValue: number;
    primaryRatingUnit: string;
    complianceStandard: string;
    brand: { name: string };
  }>;
}

export function CompareClient({
  initialModels,
  allAvailableModels,
}: CompareClientProps) {
  const router = useRouter();
  const { openQuoteModal } = useCompare();

  const [selectedModels, setSelectedModels] = useState<CompareModelData[]>(initialModels);
  const [addModelSelect, setAddModelSelect] = useState<string>("");

  const handleRemoveModel = (id: string) => {
    const updated = selectedModels.filter((m) => m.id !== id);
    setSelectedModels(updated);
    router.replace(`/compare?models=${updated.map((m) => m.id).join(",")}`);
  };

  const handleAddModel = (id: string) => {
    if (!id) return;
    const modelToAdd = allAvailableModels.find((m) => m.id === id);
    if (!modelToAdd) return;
    if (selectedModels.length >= 3) {
      alert("Maximum 3 models can be compared side-by-side.");
      return;
    }
    const newIds = [...selectedModels.map((m) => m.id), id];
    router.replace(`/compare?models=${newIds.join(",")}`);
  };

  // Parse specs for each selected model
  const parsedModels = selectedModels.map((m) => ({
    ...m,
    parsedSpecs: JSON.parse(m.specsJson || "{}") as DieselGeneratorSpecs,
  }));

  // Calculate best-in-class values
  const bestSpecs = React.useMemo(() => {
    if (parsedModels.length < 2) return {};

    const fuel75Vals = parsedModels
      .map((m) => m.parsedSpecs.fuelConsumption75Lph)
      .filter((v): v is number => typeof v === "number");
    const lowestFuel75 = fuel75Vals.length > 0 ? Math.min(...fuel75Vals) : null;

    const weights = parsedModels.map((m) => m.dryWeightKg);
    const lowestWeight = Math.min(...weights);

    const noiseVals = parsedModels.map((m) => m.noiseLevelDba);
    const lowestNoise = Math.min(...noiseVals);

    const displVals = parsedModels
      .map((m) => m.parsedSpecs.displacementCc)
      .filter((v): v is number => typeof v === "number");
    const highestDispl = displVals.length > 0 ? Math.max(...displVals) : null;

    const tankVals = parsedModels
      .map((m) => m.parsedSpecs.fuelTankCapacityLiters)
      .filter((v): v is number => typeof v === "number");
    const largestTank = tankVals.length > 0 ? Math.max(...tankVals) : null;

    return {
      lowestFuel75,
      lowestWeight,
      lowestNoise,
      highestDispl,
      largestTank,
    };
  }, [parsedModels]);

  return (
    <div className="space-y-6">
      {/* Header & Model Selector Toolbar */}
      <div className="bg-white border border-neutral-300 p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2">
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 font-bold">
            TECHNICAL MATRIX COMPARATOR
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 uppercase">
            Side-by-Side Equipment Comparison
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 max-w-xl">
            Compare engine performance, specific fuel consumption, acoustic attenuation, and OEM consumables across Indian manufacturers.
          </p>
        </div>

        {/* Add Model Selector Dropdown */}
        {selectedModels.length < 3 && (
          <div className="p-4 bg-neutral-50 border border-neutral-300 space-y-2 shrink-0">
            <label className="text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono block">
              + Add Model ({selectedModels.length}/3)
            </label>
            <div className="flex gap-2">
              <select
                value={addModelSelect}
                onChange={(e) => {
                  setAddModelSelect(e.target.value);
                  handleAddModel(e.target.value);
                }}
                className="text-sm bg-white border border-neutral-300 p-2 text-neutral-900 font-mono focus:outline-none focus:border-neutral-900"
              >
                <option value="">Select equipment model...</option>
                {allAvailableModels
                  .filter((m) => !selectedModels.some((sm) => sm.id === m.id))
                  .map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.brand.name} {m.modelCode} ({m.primaryRatingValue} {m.primaryRatingUnit} - {m.complianceStandard})
                    </option>
                  ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {selectedModels.length === 0 ? (
        <div className="bg-white border border-neutral-300 p-12 text-center space-y-4">
          <h3 className="text-base font-bold uppercase tracking-wider text-neutral-900 font-mono">
            No Models Selected for Comparison
          </h3>
          <p className="text-sm text-neutral-600 max-w-md mx-auto">
            Select 2 or 3 models from the catalog or launch our benchmark 62.5 kVA comparison preset.
          </p>

          <div className="pt-2 flex justify-center gap-3 flex-wrap">
            <Link
              href="/compare?models=koel-kg1-62-5ws-62-5kva,cummins-c62-5d5e-62-5kva,ashok-leyland-al62-5d-62-5kva"
              className="btn-mcmaster-primary"
            >
              Compare 62.5 kVA Flagships (KOEL vs Cummins vs Leyland)
            </Link>
            <Link
              href="/diesel-generators"
              className="btn-mcmaster-secondary"
            >
              Browse Catalog
            </Link>
          </div>
        </div>
      ) : (
        /* Comparison Spec Matrix */
        <div className="bg-white border border-neutral-300 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              {/* Header: Models Cards */}
              <thead>
                <tr className="bg-neutral-900 text-white divide-x divide-neutral-800">
                  <th className="p-4 w-1/4 min-w-[200px] text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono">
                    Specification Parameter
                  </th>
                  {parsedModels.map((m) => (
                    <th key={m.id} className="p-4 w-1/4 min-w-[240px] align-top bg-neutral-900">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono">
                            {m.brand.name}
                          </div>
                          <Link
                            href={`/${m.category.slug}/${m.brand.slug}/${m.slug}`}
                            className="text-base font-black text-white hover:underline underline-offset-2"
                          >
                            {m.modelCode}
                          </Link>
                          <div className="text-xs text-neutral-400 font-mono mt-0.5">{m.seriesName}</div>
                        </div>

                        <button
                          onClick={() => handleRemoveModel(m.id)}
                          className="text-neutral-400 hover:text-white p-1 hover:bg-neutral-800 transition-none"
                          title="Remove from comparison"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Visual Canopy Thumbnail */}
                      <div className="w-full h-28 bg-black overflow-hidden my-3 border border-neutral-700 p-2 flex items-center justify-center">
                        <img
                          src={m.imageUrl || `/uploads/generators/${m.brand.slug}/${m.slug}.png`}
                          alt={`${m.brand.name} ${m.modelCode}`}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      </div>

                      <div className="mt-2 flex items-center gap-2 flex-wrap">
                        <Badge variant={m.complianceStandard === "CPCB IV+" ? "cpcb-iv" : "cpcb-ii"}>
                          {m.complianceStandard}
                        </Badge>
                        <span className="px-2 py-0.5 bg-neutral-800 text-neutral-200 border border-neutral-700 font-mono text-xs">
                          {m.primaryRatingValue} {m.primaryRatingUnit}
                        </span>
                      </div>

                      <div className="mt-3.5 pt-3 border-t border-neutral-800">
                        <button
                          onClick={() => openQuoteModal(m.id, `${m.brand.name} ${m.modelCode}`)}
                          className="w-full py-2 px-3 bg-white text-black hover:bg-neutral-200 font-bold text-xs uppercase tracking-wider transition-none flex items-center justify-center gap-1.5"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Request RFQ</span>
                        </button>
                      </div>
                    </th>
                  ))}
                  {/* Fill empty column if fewer than 3 */}
                  {Array.from({ length: 3 - parsedModels.length }).map((_, idx) => (
                    <th
                      key={`empty-${idx}`}
                      className="p-4 w-1/4 min-w-[200px] bg-neutral-950 text-center align-middle border-l border-neutral-800"
                    >
                      <div className="text-neutral-500 text-sm py-12 font-mono">
                        <span>[ AVAILABLE COMPARISON SLOT ]</span>
                        <div className="text-xs text-neutral-600 mt-1 font-sans">
                          Select model in dropdown above
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-neutral-200 text-sm">
                {/* 75% Load Fuel Rate */}
                <tr className="hover:bg-[#edf2f7]">
                  <td className="p-3 font-semibold text-neutral-900 border-r border-neutral-200 font-mono text-sm">
                    Fuel Rate (75% Load)
                  </td>
                  {parsedModels.map((m) => {
                    const fuel = m.parsedSpecs.fuelConsumption75Lph;
                    const isBest = fuel !== undefined && fuel === bestSpecs.lowestFuel75;

                    return (
                      <td key={m.id} className="p-3 font-mono text-sm border-r border-neutral-200">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-neutral-900">{fuel ? `${fuel} L/hr` : "—"}</span>
                          {isBest && (
                            <span className="px-1.5 py-0.5 bg-neutral-900 text-white text-[11px] font-mono uppercase font-bold">
                              Lowest L/h
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                  {Array.from({ length: 3 - parsedModels.length }).map((_, i) => (
                    <td key={i} className="p-3 bg-neutral-50 border-r border-neutral-200"></td>
                  ))}
                </tr>

                {/* 100% Load Fuel */}
                <tr className="hover:bg-[#edf2f7]">
                  <td className="p-3 font-semibold text-neutral-700 border-r border-neutral-200 font-mono text-sm">
                    Fuel Rate (100% Load)
                  </td>
                  {parsedModels.map((m) => (
                    <td key={m.id} className="p-3 font-mono text-neutral-900 border-r border-neutral-200 text-sm">
                      {m.parsedSpecs.fuelConsumption100Lph ? `${m.parsedSpecs.fuelConsumption100Lph} L/hr` : "—"}
                    </td>
                  ))}
                  {Array.from({ length: 3 - parsedModels.length }).map((_, i) => (
                    <td key={i} className="p-3 bg-neutral-50 border-r border-neutral-200"></td>
                  ))}
                </tr>

                {/* Dry Weight */}
                <tr className="hover:bg-[#edf2f7]">
                  <td className="p-3 font-semibold text-neutral-700 border-r border-neutral-200 font-mono text-sm">
                    Dry Operational Weight
                  </td>
                  {parsedModels.map((m) => {
                    const isLightest = m.dryWeightKg === bestSpecs.lowestWeight;
                    return (
                      <td key={m.id} className="p-3 font-mono border-r border-neutral-200 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-neutral-900">{m.dryWeightKg} kg</span>
                          {isLightest && (
                            <span className="text-[11px] text-neutral-900 font-bold bg-neutral-200 px-1.5 py-0.5 border border-neutral-300">
                              Lightest
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                  {Array.from({ length: 3 - parsedModels.length }).map((_, i) => (
                    <td key={i} className="p-3 bg-neutral-50 border-r border-neutral-200"></td>
                  ))}
                </tr>

                {/* Sound Attenuation */}
                <tr className="hover:bg-[#edf2f7]">
                  <td className="p-3 font-semibold text-neutral-700 border-r border-neutral-200 font-mono text-sm">
                    Acoustic Noise dB(A) @ 1m
                  </td>
                  {parsedModels.map((m) => {
                    const isQuietest = m.noiseLevelDba === bestSpecs.lowestNoise;
                    return (
                      <td key={m.id} className="p-3 font-mono border-r border-neutral-200 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-neutral-900">{m.noiseLevelDba} dB(A)</span>
                          {isQuietest && (
                            <span className="text-[11px] text-neutral-900 font-bold bg-neutral-200 px-1.5 py-0.5 border border-neutral-300">
                              Quietest
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                  {Array.from({ length: 3 - parsedModels.length }).map((_, i) => (
                    <td key={i} className="p-3 bg-neutral-50 border-r border-neutral-200"></td>
                  ))}
                </tr>

                {/* Engine Make & Model */}
                <tr className="hover:bg-[#edf2f7]">
                  <td className="p-3 font-semibold text-neutral-700 border-r border-neutral-200 font-mono text-sm">
                    Engine Make & Model
                  </td>
                  {parsedModels.map((m) => (
                    <td key={m.id} className="p-3 text-neutral-900 font-mono text-sm border-r border-neutral-200">
                      {m.parsedSpecs.engineMake || m.brand.name} {m.parsedSpecs.engineModel || ""}
                    </td>
                  ))}
                  {Array.from({ length: 3 - parsedModels.length }).map((_, i) => (
                    <td key={i} className="p-3 bg-neutral-50 border-r border-neutral-200"></td>
                  ))}
                </tr>

                {/* Displacement cc */}
                <tr className="hover:bg-[#edf2f7]">
                  <td className="p-3 font-semibold text-neutral-700 border-r border-neutral-200 font-mono text-sm">
                    Engine Displacement
                  </td>
                  {parsedModels.map((m) => {
                    const displ = m.parsedSpecs.displacementCc;
                    const isHighest = displ !== undefined && displ === bestSpecs.highestDispl;
                    return (
                      <td key={m.id} className="p-3 font-mono border-r border-neutral-200 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-neutral-900">{displ ? `${displ} cc` : "—"}</span>
                          {isHighest && (
                            <span className="text-[11px] text-neutral-900 font-bold bg-neutral-200 px-1.5 py-0.5 border border-neutral-300">
                              Max Displacement
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                  {Array.from({ length: 3 - parsedModels.length }).map((_, i) => (
                    <td key={i} className="p-3 bg-neutral-50 border-r border-neutral-200"></td>
                  ))}
                </tr>

                {/* Fuel Tank Liters */}
                <tr className="hover:bg-[#edf2f7]">
                  <td className="p-3 font-semibold text-neutral-700 border-r border-neutral-200 font-mono text-sm">
                    Fuel Tank Capacity
                  </td>
                  {parsedModels.map((m) => {
                    const tank = m.parsedSpecs.fuelTankCapacityLiters;
                    const isLargest = tank !== undefined && tank === bestSpecs.largestTank;
                    return (
                      <td key={m.id} className="p-3 font-mono border-r border-neutral-200 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-neutral-900">{tank ? `${tank} L` : "—"}</span>
                          {isLargest && (
                            <span className="text-[11px] text-neutral-900 font-bold bg-neutral-200 px-1.5 py-0.5 border border-neutral-300">
                              Max Tank
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                  {Array.from({ length: 3 - parsedModels.length }).map((_, i) => (
                    <td key={i} className="p-3 bg-neutral-50 border-r border-neutral-200"></td>
                  ))}
                </tr>

                {/* Canopy Dimensions */}
                <tr className="hover:bg-[#edf2f7]">
                  <td className="p-3 font-semibold text-neutral-700 border-r border-neutral-200 font-mono text-sm">
                    Canopy Dimensions (L×W×H)
                  </td>
                  {parsedModels.map((m) => (
                    <td key={m.id} className="p-3 font-mono text-neutral-900 border-r border-neutral-200 text-sm">
                      {m.lengthMm} × {m.widthMm} × {m.heightMm} mm
                    </td>
                  ))}
                  {Array.from({ length: 3 - parsedModels.length }).map((_, i) => (
                    <td key={i} className="p-3 bg-neutral-50 border-r border-neutral-200"></td>
                  ))}
                </tr>

                {/* Consumable Part Numbers */}
                <tr className="hover:bg-[#edf2f7]">
                  <td className="p-3 font-semibold text-neutral-700 border-r border-neutral-200 font-mono text-sm">
                    Primary Filter Cross-Ref
                  </td>
                  {parsedModels.map((m) => {
                    const fuelFilter = m.consumables.find((c) => c.partType.includes("Fuel"));
                    return (
                      <td key={m.id} className="p-3 text-neutral-800 border-r border-neutral-200 font-mono text-xs">
                        <div className="font-bold text-neutral-900">{fuelFilter?.oemPartNumber || "OEM Spec"}</div>
                        <div className="text-neutral-600 mt-0.5">{fuelFilter?.aftermarketEquivalents || "Fleetguard"}</div>
                      </td>
                    );
                  })}
                  {Array.from({ length: 3 - parsedModels.length }).map((_, i) => (
                    <td key={i} className="p-3 bg-neutral-50 border-r border-neutral-200"></td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
