"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Sparkles,
  ShieldCheck,
  Zap,
  Wind,
  Tractor,
  Utensils,
  Package,
  Play,
  CheckCircle2,
  Clock,
  Layers,
  ArrowRight,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

interface CategoryMeta {
  id: string;
  name: string;
  slug: string;
  iconName: string;
  description: string;
  isActive: boolean;
  availableModelsCount: number;
  brands: Array<{ id: string; name: string; slug: string }>;
}

export default function AdminEnrichmentPage() {
  return (
    <React.Suspense fallback={<div className="p-12 text-center text-slate-400 font-mono">Loading enrichment center...</div>}>
      <AdminEnrichmentContent />
    </React.Suspense>
  );
}

function AdminEnrichmentContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const [categories, setCategories] = useState<CategoryMeta[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [dryRun, setDryRun] = useState(false);
  const [enrichMode, setEnrichMode] = useState<"add_missing_only" | "fill_empty_assets_only">("add_missing_only");

  const [running, setRunning] = useState(false);
  const [report, setReport] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  // Fetch available categories and registry metadata
  const loadRegistry = async () => {
    try {
      const res = await fetch("/api/admin/enrich");
      const data = await res.json();
      if (data.registeredCategories) {
        setCategories(data.registeredCategories);
      }
    } catch (err) {
      console.error("Failed to load enrichment registry:", err);
    }
  };

  useEffect(() => {
    loadRegistry();
  }, []);

  const handleRunEnrichment = async (catSlug?: string) => {
    setRunning(true);
    setError(null);
    setReport(null);

    const targetCategory = catSlug || selectedCategory;

    try {
      const res = await fetch("/api/admin/enrich", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          categorySlug: targetCategory,
          brandSlug: selectedBrand !== "all" ? selectedBrand : undefined,
          dryRun,
          mode: enrichMode,
        }),
      });

      const data = await res.json();
      if (data.success && data.report) {
        setReport(data.report);
      } else {
        setError(data.error || "Cloudflare enrichment execution failed.");
      }
    } catch (err: any) {
      setError(err.message || "Failed to communicate with Cloudflare Worker API.");
    } finally {
      setRunning(false);
    }
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Zap":
        return <Zap className="w-5 h-5 text-amber-400" />;
      case "Wind":
        return <Wind className="w-5 h-5 text-sky-400" />;
      case "Tractor":
        return <Tractor className="w-5 h-5 text-emerald-400" />;
      case "Utensils":
        return <Utensils className="w-5 h-5 text-rose-400" />;
      case "Package":
        return <Package className="w-5 h-5 text-violet-400" />;
      default:
        return <Layers className="w-5 h-5 text-slate-400" />;
    }
  };

  // Find selected category definition for brands list
  const currentCategoryDef = categories.find((c) => c.slug === selectedCategory);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs text-amber-400 font-mono font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Cloudflare Serverless Machinery Enrichment Center</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white">
            Automated Database & Image Enrichment
          </h1>
          <p className="text-xs text-slate-400 max-w-2xl mt-1 leading-relaxed">
            Execute serverless enrichment pipelines directly within Cloudflare Workers & D1 Edge database. The enrichment runs in Cloudflare, does not overwrite existing records, and supports category-specific ingestion.
          </p>
        </div>

        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800/80 text-[11px] text-emerald-300 font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Non-Destructive Guarantee Active</span>
          </div>
          <span className="text-[11px] text-slate-500 font-mono">
            Existing user edits are 100% preserved
          </span>
        </div>
      </div>

      {/* Category Ingestion Cards Grid */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono text-slate-400 flex items-center justify-between">
          <span>Select Category to Enrich in Cloudflare</span>
          <span className="text-[11px] font-normal text-slate-500 lowercase">
            click a category to run targeted enrichment
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.slug;

            return (
              <div
                key={cat.id}
                className={`rounded-xl p-4 border transition flex flex-col justify-between ${
                  isSelected
                    ? "bg-slate-900 border-amber-500/80 shadow-md ring-1 ring-amber-500/30"
                    : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center">
                      {getCategoryIcon(cat.iconName)}
                    </div>
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-950 border border-slate-800 text-amber-400">
                      {cat.availableModelsCount} models catalog
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white mb-1">{cat.name}</h3>
                  <p className="text-[11px] text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.slug);
                    }}
                    className={`text-[11px] font-semibold transition ${
                      isSelected ? "text-amber-400" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {isSelected ? "✓ Selected" : "Select"}
                  </button>

                  <button
                    type="button"
                    disabled={running}
                    onClick={() => handleRunEnrichment(cat.slug)}
                    className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition inline-flex items-center gap-1 disabled:opacity-50"
                  >
                    <Play className="w-3 h-3 fill-slate-950" />
                    <span>Enrich on Cloudflare</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Control Panel / Form */}
      <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-4">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono text-amber-400 flex items-center gap-2">
          <Layers className="w-4 h-4" />
          <span>Execution Parameters & Safe-Mode Options</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block text-slate-400 font-semibold mb-1">Target Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setSelectedBrand("all");
              }}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500 font-semibold"
            >
              <option value="all">⚡ All Registered Categories</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name} ({c.availableModelsCount} models)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-400 font-semibold mb-1">Brand Sub-filter (Optional)</label>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="all">All Brands in Category</option>
              {currentCategoryDef?.brands.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-400 font-semibold mb-1">Enrichment Strategy</label>
            <select
              value={enrichMode}
              onChange={(e) => setEnrichMode(e.target.value as any)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500 font-semibold"
            >
              <option value="add_missing_only">
                🛡️ Safe Mode: Add Missing Models Only (Preserve All Existing)
              </option>
              <option value="fill_empty_assets_only">
                🖼️ Fill Missing Image Assets Only (Keep All Specs Untouched)
              </option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 flex-wrap gap-4">
          <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={dryRun}
              onChange={(e) => setDryRun(e.target.checked)}
              className="w-4 h-4 rounded bg-slate-950 border-slate-800 text-amber-500 focus:ring-amber-500"
            />
            <span>Dry Run Mode (Preview execution logs without writing to Cloudflare D1)</span>
          </label>

          <button
            type="button"
            disabled={running}
            onClick={() => handleRunEnrichment()}
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition inline-flex items-center gap-2 shadow-sm disabled:opacity-50"
          >
            {running ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                <span>Executing on Cloudflare Edge...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Execute Enrichment on Cloudflare</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Execution Results Console */}
      {error && (
        <div className="p-4 bg-rose-950/80 border border-rose-800 rounded-xl text-xs text-rose-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {report && (
        <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-lg space-y-4 p-5 animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 font-bold uppercase mb-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Cloudflare Execution Succeeded</span>
              </div>
              <h3 className="text-base font-black text-white">
                Enrichment Execution Report {report.dryRun ? "(Dry Run)" : ""}
              </h3>
            </div>
            <div className="text-right text-[11px] text-slate-400 font-mono">
              <div>Runtime: <span className="text-emerald-400">{report.environment}</span></div>
              <div>Timestamp: {new Date(report.executionTimestamp).toLocaleTimeString()}</div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <div className="text-xs text-slate-400 font-mono">Scanned</div>
              <div className="text-xl font-black text-white font-mono">{report.totalModelsScanned}</div>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <div className="text-xs text-slate-400 font-mono">New Added</div>
              <div className="text-xl font-black text-emerald-400 font-mono">+{report.newModelsAdded}</div>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <div className="text-xs text-slate-400 font-mono">Preserved (Untouched)</div>
              <div className="text-xl font-black text-sky-400 font-mono">{report.existingModelsPreserved}</div>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <div className="text-xs text-slate-400 font-mono">Consumables</div>
              <div className="text-xl font-black text-amber-400 font-mono">+{report.consumablesAdded}</div>
            </div>
          </div>

          {/* Detailed Audit Log Table */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-300 font-mono uppercase">
              Item-by-Item Audit Log ({report.logs?.length || 0} entries)
            </div>

            <div className="max-h-80 overflow-y-auto border border-slate-800 rounded-lg bg-slate-950">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-mono text-[11px] bg-slate-900 sticky top-0">
                    <th className="p-2.5">Model</th>
                    <th className="p-2.5">Manufacturer</th>
                    <th className="p-2.5">Category</th>
                    <th className="p-2.5">Action Status</th>
                    <th className="p-2.5">Protection / Execution Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
                  {report.logs?.map((item: any, idx: number) => (
                    <tr key={idx} className="hover:bg-slate-900/50">
                      <td className="p-2.5 font-bold text-white whitespace-nowrap">{item.modelCode}</td>
                      <td className="p-2.5 text-slate-300 whitespace-nowrap">{item.brandName}</td>
                      <td className="p-2.5 text-slate-400 whitespace-nowrap">{item.categoryName}</td>
                      <td className="p-2.5 whitespace-nowrap">
                        {item.status === "added" ? (
                          <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                            + ADDED
                          </span>
                        ) : item.status === "asset_updated" ? (
                          <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-800">
                            ✓ ASSET UPDATED
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded bg-sky-950 text-sky-400 border border-sky-800">
                            🛡️ PRESERVED
                          </span>
                        )}
                      </td>
                      <td className="p-2.5 text-slate-400">{item.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
