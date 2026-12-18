"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, GitCompare } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { useCompare } from "@/context/CompareContext";

interface AvailableModel {
  id: string;
  modelCode: string;
  slug: string;
  seriesName: string;
  primaryRatingValue: number;
  primaryRatingUnit: string;
  complianceStandard: string;
  noiseLevelDba: number;
  brand: {
    name: string;
    slug: string;
  };
  category: {
    slug: string;
  };
}

export function KvaSizingCalculator({ models }: { models: AvailableModel[] }) {
  const { addItem, isInCompare } = useCompare();

  // Load inputs
  const [motorKw, setMotorKw] = useState<number>(22);
  const [motorStartMethod, setMotorStartMethod] = useState<"dol" | "star-delta" | "vfd">("star-delta");
  const [hvacTons, setHvacTons] = useState<number>(8);
  const [lightingKw, setLightingKw] = useState<number>(6);
  const [upsKva, setUpsKva] = useState<number>(5);
  const [diversityFactor, setDiversityFactor] = useState<number>(0.8);
  const [safetyMargin, setSafetyMargin] = useState<number>(0.25);

  // Calculations
  const calculation = useMemo(() => {
    const startMultiplier = motorStartMethod === "dol" ? 3.0 : motorStartMethod === "star-delta" ? 2.0 : 1.25;
    const motorStartingKw = motorKw * startMultiplier;

    const hvacKw = hvacTons * 1.2;

    const totalRunningKw = (motorKw + hvacKw + lightingKw) * diversityFactor + upsKva * 0.8;
    const runningKva = totalRunningKw / 0.8;

    const peakStartingKw = (motorStartingKw + hvacKw + lightingKw) * diversityFactor + upsKva * 0.8;
    const peakStartingKva = peakStartingKw / 0.8;

    const recommendedKvaRaw = runningKva * (1 + safetyMargin);

    const standardTiers = [15, 25, 40, 62.5, 125, 250, 500];
    let recommendedTier = standardTiers.find((t) => t >= recommendedKvaRaw) || 500;
    if (peakStartingKva > recommendedTier * 1.3) {
      const nextTier = standardTiers.find((t) => t >= peakStartingKva / 1.3);
      if (nextTier) recommendedTier = nextTier;
    }

    return {
      runningKw: Math.round(totalRunningKw * 10) / 10,
      runningKva: Math.round(runningKva * 10) / 10,
      peakStartingKva: Math.round(peakStartingKva * 10) / 10,
      recommendedKvaRaw: Math.round(recommendedKvaRaw * 10) / 10,
      recommendedTier,
    };
  }, [motorKw, motorStartMethod, hvacTons, lightingKw, upsKva, diversityFactor, safetyMargin]);

  // Filter matching models
  const matchingModels = useMemo(() => {
    return models.filter((m) => m.primaryRatingValue === calculation.recommendedTier);
  }, [models, calculation.recommendedTier]);

  return (
    <div className="space-y-6">
      {/* Tool Header Box */}
      <div className="bg-white border border-neutral-300 p-6 space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 font-bold">
              ENGINEERING CALCULATION TOOL
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-neutral-900 uppercase">
              Generator kVA Capacity Sizing Calculator
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Calculate generator capacity for industrial inductive motors, HVAC chillers, and utility loads. Computes inrush starting multipliers and standard 75% load operating headroom.
            </p>
          </div>

          <div className="bg-neutral-900 text-white p-4 border border-neutral-900 text-left md:text-right shrink-0 min-w-[200px]">
            <div className="text-xs uppercase text-neutral-400 font-mono">Recommended Rating</div>
            <div className="text-3xl font-black text-white font-mono mt-0.5">
              {calculation.recommendedTier} kVA
            </div>
            <div className="text-xs text-neutral-300 font-mono mt-0.5">
              Standard 3-Phase Prime Tier
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Load Input Controls */}
        <div className="lg:col-span-7 bg-white p-6 border border-neutral-300 space-y-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 font-mono border-b border-neutral-200 pb-2.5">
            1. Connected Equipment Load Profile
          </h2>

          {/* Motor / Inductive Loads */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-neutral-900">
                Induction Motors, Pumps & Compressors (kW)
              </label>
              <span className="text-sm font-mono font-bold text-neutral-900">
                {motorKw} kW (~{(motorKw * 1.341).toFixed(0)} HP)
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={150}
              step={1}
              value={motorKw}
              onChange={(e) => setMotorKw(parseFloat(e.target.value))}
              className="w-full accent-neutral-900 h-2 bg-neutral-200 cursor-pointer"
            />

            <div>
              <span className="text-xs text-neutral-500 font-mono block mb-1.5">
                Motor Starting Method (Inrush Surge Multiplier):
              </span>
              <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                {[
                  { id: "dol", label: "DOL (3.0x)", desc: "Direct On-Line" },
                  { id: "star-delta", label: "Star-Delta (2.0x)", desc: "Standard" },
                  { id: "vfd", label: "VFD (1.25x)", desc: "Soft Start" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMotorStartMethod(item.id as "dol" | "star-delta" | "vfd")}
                    className={`p-2.5 border text-left transition-none ${
                      motorStartMethod === item.id
                        ? "bg-neutral-900 text-white font-bold border-neutral-900"
                        : "bg-neutral-50 text-neutral-800 border-neutral-300 hover:bg-neutral-100"
                    }`}
                  >
                    <div className="font-bold">{item.label}</div>
                    <div className="text-[11px] opacity-75">{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* HVAC & Chillers */}
          <div className="space-y-2 pt-3 border-t border-neutral-200">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-neutral-900">
                HVAC, Air Conditioning & Chillers (TR)
              </label>
              <span className="text-sm font-mono font-bold text-neutral-900">
                {hvacTons} TR (~{(hvacTons * 1.2).toFixed(1)} kW)
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={60}
              step={1}
              value={hvacTons}
              onChange={(e) => setHvacTons(parseFloat(e.target.value))}
              className="w-full accent-neutral-900 h-2 bg-neutral-200 cursor-pointer"
            />
          </div>

          {/* Lighting & Resistive Utility */}
          <div className="space-y-2 pt-3 border-t border-neutral-200">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-neutral-900">
                Facility Lighting, Heaters & General Utility (kW)
              </label>
              <span className="text-sm font-mono font-bold text-neutral-900">{lightingKw} kW</span>
            </div>
            <input
              type="range"
              min={0}
              max={50}
              step={1}
              value={lightingKw}
              onChange={(e) => setLightingKw(parseFloat(e.target.value))}
              className="w-full accent-neutral-900 h-2 bg-neutral-200 cursor-pointer"
            />
          </div>

          {/* UPS / Sensitive IT */}
          <div className="space-y-2 pt-3 border-t border-neutral-200">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-neutral-900">
                Data Center, CNC Controls & Online UPS (kVA)
              </label>
              <span className="text-sm font-mono font-bold text-neutral-900">{upsKva} kVA</span>
            </div>
            <input
              type="range"
              min={0}
              max={40}
              step={1}
              value={upsKva}
              onChange={(e) => setUpsKva(parseFloat(e.target.value))}
              className="w-full accent-neutral-900 h-2 bg-neutral-200 cursor-pointer"
            />
          </div>

          {/* Operational Factors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-neutral-200">
            <div>
              <label className="text-xs font-bold text-neutral-600 uppercase font-mono block mb-1.5">
                Diversity Factor: {(diversityFactor * 100).toFixed(0)}%
              </label>
              <div className="flex gap-1.5 font-mono text-sm">
                {[0.7, 0.8, 0.9, 1.0].map((df) => (
                  <button
                    key={df}
                    type="button"
                    onClick={() => setDiversityFactor(df)}
                    className={`flex-1 py-1.5 border transition-none ${
                      diversityFactor === df
                        ? "bg-neutral-900 text-white font-bold border-neutral-900"
                        : "bg-neutral-50 text-neutral-800 border-neutral-300 hover:bg-neutral-100"
                    }`}
                  >
                    {(df * 100).toFixed(0)}%
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-neutral-600 uppercase font-mono block mb-1.5">
                Safety Headroom: {(safetyMargin * 100).toFixed(0)}%
              </label>
              <div className="flex gap-1.5 font-mono text-sm">
                {[0.15, 0.2, 0.25, 0.3].map((sm) => (
                  <button
                    key={sm}
                    type="button"
                    onClick={() => setSafetyMargin(sm)}
                    className={`flex-1 py-1.5 border transition-none ${
                      safetyMargin === sm
                        ? "bg-neutral-900 text-white font-bold border-neutral-900"
                        : "bg-neutral-50 text-neutral-800 border-neutral-300 hover:bg-neutral-100"
                    }`}
                  >
                    {(sm * 100).toFixed(0)}%
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Calculation Summary Box */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-neutral-900 text-white p-6 border border-neutral-900">
            <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-400 mb-4 font-mono">
              2. Technical Load Calculation
            </h2>

            <div className="space-y-3.5 font-mono text-sm">
              <div className="flex justify-between items-center pb-2.5 border-b border-neutral-800">
                <span className="text-neutral-400 font-sans">Continuous Demand:</span>
                <span className="text-base font-bold text-white">
                  {calculation.runningKw} kW / {calculation.runningKva} kVA
                </span>
              </div>

              <div className="flex justify-between items-center pb-2.5 border-b border-neutral-800">
                <span className="text-neutral-400 font-sans">Motor Inrush Peak:</span>
                <span className="text-base font-bold text-white">
                  {calculation.peakStartingKva} kVA
                </span>
              </div>

              <div className="flex justify-between items-center pb-2.5 border-b border-neutral-800">
                <span className="text-neutral-400 font-sans">Minimum Sizing:</span>
                <span className="text-base font-bold text-white">
                  {calculation.recommendedKvaRaw} kVA
                </span>
              </div>

              <div className="p-4 bg-neutral-800 border border-neutral-700 mt-2.5">
                <div className="text-xs text-neutral-400 uppercase tracking-wider">
                  Recommended Standard Capacity
                </div>
                <div className="text-3xl font-black font-mono text-white mt-1">
                  {calculation.recommendedTier} kVA
                </div>
                <div className="text-xs text-neutral-300 font-sans mt-1.5 leading-relaxed">
                  Operates at optimal ~{Math.round((calculation.runningKva / calculation.recommendedTier) * 100)}% load, ensuring fuel efficiency and equipment longevity.
                </div>
              </div>

              <div className="pt-3">
                <Link
                  href={`/diesel-generators/rating/${calculation.recommendedTier.toString().replace(".", "-")}-kva`}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-white text-black hover:bg-neutral-200 font-bold text-xs uppercase tracking-wider transition-none"
                >
                  <span>Explore {calculation.recommendedTier} kVA Generators</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended DG Models Table */}
      <div className="border border-neutral-300 bg-white">
        <div className="bg-neutral-100 border-b border-neutral-300 px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900 font-mono">
              Matching {calculation.recommendedTier} kVA Equipment Models
            </h3>
          </div>
          <Link
            href={`/diesel-generators/rating/${calculation.recommendedTier.toString().replace(".", "-")}-kva`}
            className="text-sm text-neutral-900 underline underline-offset-2 decoration-neutral-400 hover:decoration-neutral-900 font-semibold"
          >
            <span>View Tier Comparison Table →</span>
          </Link>
        </div>

        {matchingModels.length === 0 ? (
          <div className="p-8 text-center text-sm text-neutral-500 font-mono">
            No exact models found for {calculation.recommendedTier} kVA in this snapshot. Please inspect adjacent brackets.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="industrial-table">
              <thead>
                <tr>
                  <th>Manufacturer & Model</th>
                  <th>Series</th>
                  <th>Compliance</th>
                  <th>Capacity</th>
                  <th>Noise @ 1m</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {matchingModels.map((m) => (
                  <tr key={m.id}>
                    <td className="font-bold text-neutral-900 whitespace-nowrap text-sm">
                      <Link
                        href={`/${m.category.slug}/${m.brand.slug}/${m.slug}`}
                        className="underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900"
                      >
                        {m.brand.name} {m.modelCode}
                      </Link>
                    </td>
                    <td className="text-sm text-neutral-600 whitespace-nowrap">{m.seriesName}</td>
                    <td>
                      <Badge variant={m.complianceStandard === "CPCB IV+" ? "cpcb-iv" : "cpcb-ii"}>
                        {m.complianceStandard}
                      </Badge>
                    </td>
                    <td className="font-mono font-bold text-neutral-900 whitespace-nowrap text-sm">
                      {m.primaryRatingValue} {m.primaryRatingUnit}
                    </td>
                    <td className="font-mono text-sm text-neutral-800 whitespace-nowrap">
                      {m.noiseLevelDba} dB(A)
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
                            isInCompare(m.id)
                              ? "bg-neutral-900 text-white border-neutral-900"
                              : "bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-100"
                          }`}
                          title="Add to comparison"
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
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
