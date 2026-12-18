import React from "react";
import Link from "next/link";
import { getD1 } from "@/lib/cloudflare/d1";
import { CATEGORY_REGISTRY } from "@/lib/enrichment/category-registry";
import {
  Package,
  Sparkles,
  Database,
  Building2,
  Wrench,
  ArrowRight,
  ShieldCheck,
  Zap,
  Wind,
  Tractor,
  Utensils,
  CheckCircle2,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const d1 = getD1();

  // Fetch summary counts
  const [modelCountRes, brandCountRes, catCountRes, conCountRes] = await Promise.all([
    d1.prepare(`SELECT COUNT(*) as count FROM equipment_models`).first<{ count: number }>(),
    d1.prepare(`SELECT COUNT(*) as count FROM brands`).first<{ count: number }>(),
    d1.prepare(`SELECT COUNT(*) as count FROM categories WHERE is_active = 1`).first<{ count: number }>(),
    d1.prepare(`SELECT COUNT(*) as count FROM consumables`).first<{ count: number }>(),
  ]);

  // Fetch category counts
  const { results: catCounts } = await d1
    .prepare(`
      SELECT c.slug, c.name, COUNT(m.id) as model_count 
      FROM categories c
      LEFT JOIN equipment_models m ON m.category_id = c.id
      GROUP BY c.id
    `)
    .all<{ slug: string; name: string; model_count: number }>();

  const catCountMap = new Map((catCounts || []).map((c) => [c.slug, c.model_count]));

  // Recent 6 models
  const { results: recentModels } = await d1
    .prepare(`
      SELECT m.id, m.model_code, m.slug, m.primary_rating_value, m.primary_rating_unit, m.compliance_standard, m.updated_at,
             b.name as brand_name, c.name as category_name, c.slug as category_slug
      FROM equipment_models m
      INNER JOIN brands b ON b.id = m.brand_id
      INNER JOIN categories c ON c.id = m.category_id
      ORDER BY m.updated_at DESC
      LIMIT 6
    `)
    .all<any>();

  const totalModels = modelCountRes?.count || 0;
  const totalBrands = brandCountRes?.count || 0;
  const activeCategories = catCountRes?.count || 0;
  const totalConsumables = conCountRes?.count || 0;

  const categoriesList = Object.values(CATEGORY_REGISTRY);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs text-amber-400 font-mono font-bold uppercase tracking-wider mb-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Cloudflare Edge Database Management</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white">
            MachineSpecs.in Admin Control Center
          </h1>
          <p className="text-xs text-slate-400 max-w-xl mt-1 leading-relaxed">
            Manage technical product datasheets, edit machinery parameters, and execute serverless Cloudflare enrichment pipelines across Indian equipment categories.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/enrich"
            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>Run Cloudflare Enrichment</span>
          </Link>
          <Link
            href="/admin/products"
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl transition"
          >
            Edit Products
          </Link>
        </div>
      </div>

      {/* 4 Essential Industrial DB Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Verified Models</span>
            <Package className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black font-mono text-white">{totalModels}</div>
          <div className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1 font-mono">
            <CheckCircle2 className="w-3 h-3" />
            <span>Active in Cloudflare D1</span>
          </div>
        </div>

        <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Machinery Categories</span>
            <Database className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-black font-mono text-white">{categoriesList.length}</div>
          <div className="text-[11px] text-slate-400 mt-1 font-mono">
            {activeCategories} Active in Public Catalog
          </div>
        </div>

        <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Indian Manufacturers</span>
            <Building2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black font-mono text-white">{totalBrands}</div>
          <div className="text-[11px] text-slate-400 mt-1 font-mono">
            KOEL, Cummins, Mahindra, TMTL...
          </div>
        </div>

        <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Consumables Mapped</span>
            <Wrench className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-black font-mono text-white">{totalConsumables}</div>
          <div className="text-[11px] text-slate-400 mt-1 font-mono">
            Fleetguard, Donaldson, Bosch
          </div>
        </div>
      </div>

      {/* Category Enrichment Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Industrial Categories & Cloudflare Enrichment Status</span>
          </h2>
          <Link
            href="/admin/enrich"
            className="text-xs font-semibold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1"
          >
            <span>Open Enrichment Center</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categoriesList.map((cat) => {
            const currentCount = catCountMap.get(cat.slug) || 0;
            const availableCatalog = cat.models.length;

            return (
              <div
                key={cat.id}
                className="bg-slate-900/80 rounded-xl p-4 border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-300">{cat.name}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                      {currentCount} Live in D1
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-2 mb-3">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-500 font-mono">
                    Ready: {availableCatalog} models
                  </span>
                  <Link
                    href={`/admin/enrich?category=${cat.slug}`}
                    className="px-2.5 py-1 bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-200 text-[11px] font-semibold rounded-lg transition"
                  >
                    Enrich Category →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recently Updated Products */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Package className="w-4 h-4 text-sky-400" />
            <span>Recently Updated Equipment Models</span>
          </h2>
          <Link
            href="/admin/products"
            className="text-xs font-semibold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1"
          >
            <span>View All {totalModels} Products</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="bg-slate-900/80 rounded-xl border border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-mono text-[11px]">
                  <th className="p-3">Model Code</th>
                  <th className="p-3">Manufacturer</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Rating</th>
                  <th className="p-3">Compliance</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {(recentModels || []).map((m: any) => (
                  <tr key={m.id} className="hover:bg-slate-800/40 transition">
                    <td className="p-3 font-bold text-white font-mono">{m.model_code}</td>
                    <td className="p-3 text-slate-300">{m.brand_name}</td>
                    <td className="p-3 text-slate-400">{m.category_name}</td>
                    <td className="p-3 font-mono font-bold text-amber-400">
                      {m.primary_rating_value} {m.primary_rating_unit}
                    </td>
                    <td className="p-3">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                        {m.compliance_standard}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <Link
                        href={`/admin/products/${m.id}`}
                        className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-semibold rounded transition"
                      >
                        Edit Specs
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
