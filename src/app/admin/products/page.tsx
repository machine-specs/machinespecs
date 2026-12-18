"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  Package,
  Wrench,
  Edit,
  ExternalLink,
  RefreshCw,
  Plus,
} from "lucide-react";

interface ModelSummary {
  id: string;
  modelCode: string;
  slug: string;
  seriesName: string;
  productionStatus: string;
  complianceStandard: string;
  primaryRatingValue: number;
  primaryRatingUnit: string;
  phaseOrPowerType: string;
  imageUrl: string | null;
  updatedAt: string;
  brand: {
    id: string;
    name: string;
    slug: string;
  };
  category: {
    id: string;
    name: string;
    slug: string;
  };
}

export default function AdminProductsPage() {
  const [models, setModels] = useState<ModelSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all");

  const fetchModels = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (selectedCategory !== "all") params.set("category", selectedCategory);
      if (selectedBrand !== "all") params.set("brand", selectedBrand);

      const res = await fetch(`/api/admin/models?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setModels(data.models || []);
      }
    } catch (err) {
      console.error("Failed to load models:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchModels();
  }, [selectedCategory, selectedBrand]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchModels();
  };

  // Extract unique brands from current models for dropdown
  const uniqueBrands = Array.from(new Set(models.map((m) => m.brand.name))).sort();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
            <Package className="w-5 h-5 text-sky-400" />
            <span>Industrial Equipment Catalog Editor</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            View, inspect, and customize technical specifications for all machinery models stored in Cloudflare D1.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchModels}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition"
            title="Refresh database records"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
          <Link
            href="/admin/enrich"
            className="px-3.5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition inline-flex items-center gap-1.5"
          >
            <span>+ Enrich New Models</span>
          </Link>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 flex flex-col md:flex-row gap-3">
        <form onSubmit={handleSearchSubmit} className="flex-1 relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by model code (e.g. KG1-62.5WS, C25D5e), brand, or series..."
            className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </form>

        <div className="flex gap-2 flex-wrap">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="all">All Categories</option>
            <option value="diesel-generators">Diesel Generators</option>
            <option value="industrial-air-compressors">Industrial Air Compressors</option>
            <option value="agricultural-machinery">Agricultural Machinery</option>
            <option value="commercial-food-processing">Food Processing</option>
            <option value="textile-packaging">Textile & Packaging</option>
          </select>

          <button
            type="button"
            onClick={fetchModels}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition"
          >
            Filter
          </button>
        </div>
      </div>

      {/* Models Table */}
      <div className="bg-slate-900/80 rounded-xl border border-slate-800 overflow-hidden shadow-sm">
        <div className="p-3 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>{loading ? "Querying Cloudflare D1..." : `Showing ${models.length} Machinery Models`}</span>
          <span className="text-[11px] text-emerald-400">Edits Protected Against Overwrite</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-mono text-[11px] bg-slate-950/60">
                <th className="p-3 w-12">Canopy</th>
                <th className="p-3">Model Code</th>
                <th className="p-3">Manufacturer</th>
                <th className="p-3">Category</th>
                <th className="p-3">Primary Rating</th>
                <th className="p-3">Standard</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {loading && models.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-500 font-mono">
                    Loading records from Cloudflare D1...
                  </td>
                </tr>
              ) : models.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-500 font-mono">
                    No matching equipment models found. Try adjusting your search query.
                  </td>
                </tr>
              ) : (
                models.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-800/40 transition">
                    <td className="p-2.5">
                      <div className="w-12 h-9 bg-slate-950 rounded border border-slate-800 overflow-hidden flex items-center justify-center p-0.5">
                        <img
                          src={m.imageUrl || `/uploads/generators/${m.brand.slug}/${m.slug}.png`}
                          alt={m.modelCode}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    </td>
                    <td className="p-3">
                      <div className="font-bold text-white font-mono hover:text-amber-400 transition">
                        <Link href={`/admin/products/${m.id}`}>{m.modelCode}</Link>
                      </div>
                      <div className="text-[11px] text-slate-400">{m.seriesName}</div>
                    </td>
                    <td className="p-3 text-slate-300 font-medium">{m.brand.name}</td>
                    <td className="p-3 text-slate-400">{m.category.name}</td>
                    <td className="p-3 font-mono font-bold text-amber-400 whitespace-nowrap">
                      {m.primaryRatingValue} {m.primaryRatingUnit}
                    </td>
                    <td className="p-3">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 whitespace-nowrap">
                        {m.complianceStandard}
                      </span>
                    </td>
                    <td className="p-3">
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded font-mono ${
                          m.productionStatus === "Active"
                            ? "bg-emerald-950 text-emerald-400 border border-emerald-800/80"
                            : "bg-slate-800 text-slate-400"
                        }`}
                      >
                        {m.productionStatus}
                      </span>
                    </td>
                    <td className="p-3 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/${m.category.slug}/${m.brand.slug}/${m.slug}`}
                          target="_blank"
                          className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition"
                          title="View live public page"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href={`/admin/products/${m.id}`}
                          className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] rounded transition inline-flex items-center gap-1"
                        >
                          <Edit className="w-3 h-3" />
                          <span>Edit Specs</span>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
