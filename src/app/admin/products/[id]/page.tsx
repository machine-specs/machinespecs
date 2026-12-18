"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Trash2,
  Plus,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Wrench,
  Fuel,
  Maximize2,
  Scale,
  Volume2,
} from "lucide-react";

interface Props {
  params: {
    id: string;
  };
}

export default function EditProductPage({ params }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Form state
  const [form, setForm] = useState<any>({
    modelCode: "",
    seriesName: "",
    productionStatus: "Active",
    complianceStandard: "CPCB IV+",
    primaryRatingValue: 0,
    primaryRatingUnit: "kVA",
    phaseOrPowerType: "3-Phase",
    lengthMm: 0,
    widthMm: 0,
    heightMm: 0,
    dryWeightKg: 0,
    noiseLevelDba: 0,
    imageUrl: "",
    brochureR2Url: "",
    specs: {},
    consumables: [],
    brand: { name: "", slug: "" },
    category: { name: "", slug: "" },
  });

  useEffect(() => {
    async function loadModel() {
      setLoading(true);
      try {
        const res = await fetch(`/api/admin/models/${params.id}`);
        const data = await res.json();
        if (data.success && data.model) {
          setForm({
            ...data.model,
            imageUrl: data.model.rawImageUrl || data.model.imageUrl || "",
          });
        }
      } catch (err) {
        console.error("Failed to load model:", err);
      } finally {
        setLoading(false);
      }
    }
    loadModel();
  }, [params.id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setForm((prev: any) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleSpecChange = (key: string, value: any) => {
    setForm((prev: any) => ({
      ...prev,
      specs: {
        ...prev.specs,
        [key]: typeof value === "number" ? Number(value) : value,
      },
    }));
  };

  const handleAddConsumable = () => {
    setForm((prev: any) => ({
      ...prev,
      consumables: [
        ...prev.consumables,
        {
          id: `con_new_${Date.now()}`,
          partType: "Fuel Filter",
          oemPartNumber: "",
          aftermarketEquivalents: "",
        },
      ],
    }));
  };

  const handleConsumableChange = (index: number, field: string, value: string) => {
    const updated = [...form.consumables];
    updated[index] = { ...updated[index], [field]: value };
    setForm((prev: any) => ({ ...prev, consumables: updated }));
  };

  const handleRemoveConsumable = (index: number) => {
    const updated = form.consumables.filter((_: any, i: number) => i !== index);
    setForm((prev: any) => ({ ...prev, consumables: updated }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch(`/api/admin/models/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: "Product specifications updated in Cloudflare D1. Custom edits are protected." });
      } else {
        setMessage({ type: "error", text: data.error || "Failed to update equipment model." });
      }
    } catch (err: any) {
      setMessage({ type: "error", text: err.message || "Network error while saving to Cloudflare D1." });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-slate-400 font-mono">
        Loading product specification from Cloudflare D1...
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Top Breadcrumb & Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Link
            href="/admin/products"
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="text-xs text-amber-400 font-mono font-bold uppercase">
              {form.brand?.name} • {form.category?.name}
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white font-mono">
              Edit {form.modelCode} Specs
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/${form.category?.slug}/${form.brand?.slug}/${form.slug}`}
            target="_blank"
            className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold rounded-lg border border-slate-800 transition inline-flex items-center gap-1.5"
          >
            <span>Preview Live</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition inline-flex items-center gap-1.5 shadow-sm disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Saving to D1..." : "Save Changes"}</span>
          </button>
        </div>
      </div>

      {/* Non-Destructive Protection Banner */}
      <div className="bg-emerald-950/40 border border-emerald-800/80 rounded-xl p-4 flex items-center justify-between text-xs text-emerald-300">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          <div>
            <strong className="text-white block font-mono">Non-Destructive Protection Active</strong>
            Any parameters you modify here are permanently preserved in Cloudflare D1. Re-running automated enrichment will never overwrite your manual edits.
          </div>
        </div>
      </div>

      {message && (
        <div
          className={`p-3.5 rounded-xl border text-xs font-semibold ${
            message.type === "success"
              ? "bg-emerald-950 text-emerald-300 border-emerald-800"
              : "bg-rose-950 text-rose-300 border-rose-800"
          }`}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Section 1: Visual Asset & Preview */}
        <div className="bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono text-amber-400">
            1. Equipment Imagery & Media Assets
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 bg-slate-950 rounded-xl border border-slate-800 p-4 flex items-center justify-center h-48 relative overflow-hidden">
              <img
                src={form.imageUrl || `/uploads/generators/${form.brand?.slug}/${form.slug}.png`}
                alt={form.modelCode}
                className="max-h-full max-w-full object-contain"
              />
              <span className="absolute bottom-2 right-2 text-[10px] font-mono text-slate-400 bg-slate-900/90 px-2 py-0.5 rounded border border-slate-800">
                Live Image Preview
              </span>
            </div>

            <div className="md:col-span-7 space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Image URL or R2 Asset Path</label>
                <input
                  type="text"
                  name="imageUrl"
                  value={form.imageUrl || ""}
                  onChange={handleInputChange}
                  placeholder="/uploads/generators/... or https://media.machinespecs.in/..."
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <span className="text-[11px] text-slate-500 mt-1 block">
                  Supports local relative path (`/uploads/generators/...`) or Cloudflare R2 URL (`https://media.machinespecs.in/...`)
                </span>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">OEM Brochure PDF URL</label>
                <input
                  type="text"
                  name="brochureR2Url"
                  value={form.brochureR2Url || ""}
                  onChange={handleInputChange}
                  placeholder="https://media.machinespecs.in/brochures/..."
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: General Model Identity & Ratings */}
        <div className="bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono text-amber-400">
            2. General Classification & Primary Ratings
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Model Code</label>
              <input
                type="text"
                name="modelCode"
                value={form.modelCode}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Series Name</label>
              <input
                type="text"
                name="seriesName"
                value={form.seriesName}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Compliance Standard</label>
              <select
                name="complianceStandard"
                value={form.complianceStandard}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="CPCB IV+">CPCB IV+ (Current National Emission Norms)</option>
                <option value="CPCB II">CPCB II (Previous Norms)</option>
                <option value="TREM IV">TREM IV (Tractor Emission)</option>
                <option value="ISO 1217">ISO 1217 (Compressors)</option>
                <option value="BEE 5-Star">BEE 5-Star Efficiency</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Primary Rating Value</label>
              <input
                type="number"
                step="0.1"
                name="primaryRatingValue"
                value={form.primaryRatingValue}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-amber-400 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Primary Rating Unit</label>
              <input
                type="text"
                name="primaryRatingUnit"
                value={form.primaryRatingUnit}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Production Status</label>
              <select
                name="productionStatus"
                value={form.productionStatus}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="Active">Active Production</option>
                <option value="Discontinued">Discontinued / Legacy</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 3: Physical Canopy & Footprint Specs */}
        <div className="bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono text-amber-400">
            3. Physical Footprint & Enclosure Specifications
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-xs">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Length (mm)</label>
              <input
                type="number"
                name="lengthMm"
                value={form.lengthMm}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Width (mm)</label>
              <input
                type="number"
                name="widthMm"
                value={form.widthMm}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Height (mm)</label>
              <input
                type="number"
                name="heightMm"
                value={form.heightMm}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Dry Weight (kg)</label>
              <input
                type="number"
                name="dryWeightKg"
                value={form.dryWeightKg}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-amber-400 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Noise dB(A) @ 1m</label>
              <input
                type="number"
                step="0.1"
                name="noiseLevelDba"
                value={form.noiseLevelDba}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Engine Architecture & Operational Fuel Economics */}
        <div className="bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono text-amber-400">
            4. Engine Architecture & Fuel Economics (Specific Domain Specs)
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Engine Make</label>
              <input
                type="text"
                value={form.specs?.engineMake || ""}
                onChange={(e) => handleSpecChange("engineMake", e.target.value)}
                placeholder="e.g. Kirloskar, Cummins"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Engine Model</label>
              <input
                type="text"
                value={form.specs?.engineModel || ""}
                onChange={(e) => handleSpecChange("engineModel", e.target.value)}
                placeholder="e.g. 4R1040TA-CRDI"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Displacement (cc)</label>
              <input
                type="number"
                value={form.specs?.displacementCc || ""}
                onChange={(e) => handleSpecChange("displacementCc", Number(e.target.value))}
                placeholder="e.g. 4160"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Rated Engine RPM</label>
              <input
                type="number"
                value={form.specs?.ratedRpm || 1500}
                onChange={(e) => handleSpecChange("ratedRpm", Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-amber-400 font-semibold mb-1">75% Load Fuel (L/hr)</label>
              <input
                type="number"
                step="0.1"
                value={form.specs?.fuelConsumption75Lph || ""}
                onChange={(e) => handleSpecChange("fuelConsumption75Lph", Number(e.target.value))}
                placeholder="e.g. 11.2"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-amber-400 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">100% Load Fuel (L/hr)</label>
              <input
                type="number"
                step="0.1"
                value={form.specs?.fuelConsumption100Lph || ""}
                onChange={(e) => handleSpecChange("fuelConsumption100Lph", Number(e.target.value))}
                placeholder="e.g. 14.5"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Fuel Tank Capacity (Liters)</label>
              <input
                type="number"
                value={form.specs?.fuelTankCapacityLiters || ""}
                onChange={(e) => handleSpecChange("fuelTankCapacityLiters", Number(e.target.value))}
                placeholder="e.g. 150"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Lube Oil Capacity (Liters)</label>
              <input
                type="number"
                step="0.5"
                value={form.specs?.lubeOilCapacityLiters || ""}
                onChange={(e) => handleSpecChange("lubeOilCapacityLiters", Number(e.target.value))}
                placeholder="e.g. 14.5"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Section 5: Consumables & Cross-Reference Mapping */}
        <div className="bg-slate-900/80 rounded-xl p-5 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono text-amber-400 flex items-center gap-2">
              <Wrench className="w-4 h-4" />
              <span>5. OEM & Aftermarket Consumable Cross-References</span>
            </h2>
            <button
              type="button"
              onClick={handleAddConsumable}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Filter / Part</span>
            </button>
          </div>

          <div className="space-y-2">
            {form.consumables?.map((c: any, index: number) => (
              <div
                key={c.id || index}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-3 bg-slate-950 rounded-lg border border-slate-800 items-center text-xs"
              >
                <div className="sm:col-span-3">
                  <input
                    type="text"
                    value={c.partType}
                    onChange={(e) => handleConsumableChange(index, "partType", e.target.value)}
                    placeholder="Part Type (e.g. Fuel Filter)"
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded text-slate-200"
                  />
                </div>
                <div className="sm:col-span-4">
                  <input
                    type="text"
                    value={c.oemPartNumber}
                    onChange={(e) => handleConsumableChange(index, "oemPartNumber", e.target.value)}
                    placeholder="OEM Part # (e.g. KOEL-620101)"
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded text-slate-100 font-mono font-semibold"
                  />
                </div>
                <div className="sm:col-span-4">
                  <input
                    type="text"
                    value={c.aftermarketEquivalents}
                    onChange={(e) => handleConsumableChange(index, "aftermarketEquivalents", e.target.value)}
                    placeholder="Aftermarket Equivalents (e.g. Fleetguard FS19732)"
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded text-slate-300 font-mono text-[11px]"
                  />
                </div>
                <div className="sm:col-span-1 text-right">
                  <button
                    type="button"
                    onClick={() => handleRemoveConsumable(index)}
                    className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-slate-900 rounded transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Save Bar */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <Link
            href="/admin/products"
            className="text-xs text-slate-400 hover:text-slate-200 font-semibold"
          >
            ← Back to Equipment Catalog
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition inline-flex items-center gap-2 shadow-sm disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Updating Cloudflare D1..." : "Save Product Specifications"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
