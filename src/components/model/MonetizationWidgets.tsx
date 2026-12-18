"use client";

import React from "react";
import { useCompare } from "@/context/CompareContext";
import { ExternalLink, PackageCheck, ShieldCheck, FileSpreadsheet } from "lucide-react";

interface SparesMonetizationBarProps {
  modelId: string;
  modelTitle: string;
  categorySlug: string;
  primaryPartNumber?: string;
}

function trackEvent(
  stream: "consumables_affiliate" | "lead_gen" | "display_ads" | "oem_sponsorship" | "data_api",
  eventType: "impression" | "click" | "rfq",
  modelId: string,
  categorySlug: string,
  metadata?: Record<string, unknown>
) {
  fetch("/api/monetization/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ stream, eventType, modelId, categorySlug, metadata }),
    keepalive: true,
  }).catch(() => {});
}

export function SparesMonetizationBar({
  modelId,
  modelTitle,
  categorySlug,
  primaryPartNumber,
}: SparesMonetizationBarProps) {
  const { openQuoteModal } = useCompare();
  const query = encodeURIComponent(primaryPartNumber || `${modelTitle} filter kit`);

  return (
    <div className="bg-neutral-50 border border-neutral-300 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print">
      <div className="space-y-0.5">
        <div className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-900 flex items-center gap-1.5">
          <PackageCheck className="w-4 h-4 text-emerald-700" />
          <span>Maintenance Spares &amp; AMC Procurement</span>
        </div>
        <p className="text-xs text-neutral-600">
          Source OEM or Fleetguard/Donaldson equivalent service kits for {modelTitle} from verified Indian stockists.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => {
            trackEvent("consumables_affiliate", "rfq", modelId, categorySlug, {
              action: "spares_kit_rfq",
            });
            openQuoteModal(modelId, `${modelTitle} — Complete 500hr Maintenance Spares Kit`);
          }}
          className="btn-mcmaster-primary text-xs py-1.5 px-3 font-mono font-bold"
        >
          Request Spares Kit Quote
        </button>

        <a
          href={`https://dir.indiamart.com/search.mp?ss=${query}`}
          target="_blank"
          rel="noopener noreferrer sponsored"
          onClick={() =>
            trackEvent("consumables_affiliate", "click", modelId, categorySlug, {
              partner: "indiamart",
              partNumber: primaryPartNumber || null,
            })
          }
          className="px-3 py-1.5 bg-white border border-neutral-300 hover:border-neutral-900 text-xs font-mono font-semibold text-neutral-800 inline-flex items-center gap-1"
        >
          <span>Compare Spares Prices</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}

export function PartnerProcurementStrip({
  modelId,
  modelTitle,
  categorySlug,
  brandName,
}: {
  modelId: string;
  modelTitle: string;
  categorySlug: string;
  brandName: string;
}) {
  const { openQuoteModal } = useCompare();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 no-print">
      <div className="bg-white border border-neutral-300 p-4 flex flex-col justify-between gap-3">
        <div className="space-y-1">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>Authorized Regional Dealer Desk</span>
          </div>
          <p className="text-xs text-neutral-700 leading-relaxed">
            Compare ex-works pricing, delivery lead time, and installation quotes for {brandName} equipment across India.
          </p>
        </div>
        <div>
          <button
            type="button"
            onClick={() => {
              trackEvent("oem_sponsorship", "click", modelId, categorySlug, {
                placement: "dealer_desk",
              });
              openQuoteModal(modelId, `${modelTitle} — Dealer Pricing & Delivery SLA`);
            }}
            className="text-xs font-mono font-bold text-neutral-900 underline underline-offset-2 hover:text-emerald-700"
          >
            Connect with Verified Regional Dealer →
          </button>
        </div>
      </div>

      <div className="bg-white border border-neutral-300 p-4 flex flex-col justify-between gap-3">
        <div className="space-y-1">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-800 flex items-center gap-1.5">
            <FileSpreadsheet className="w-4 h-4" />
            <span>EPC &amp; Procurement Bulk Spec Export</span>
          </div>
          <p className="text-xs text-neutral-700 leading-relaxed">
            Need normalized CSV/JSON comparison matrices or API access across this category for tender evaluation?
          </p>
        </div>
        <div>
          <button
            type="button"
            onClick={() => {
              trackEvent("data_api", "click", modelId, categorySlug, {
                placement: "bulk_export",
              });
              openQuoteModal(modelId, `Bulk Spec Data / API Access (${categorySlug})`);
            }}
            className="text-xs font-mono font-bold text-neutral-900 underline underline-offset-2 hover:text-neutral-700"
          >
            Request Category Spec Dataset →
          </button>
        </div>
      </div>
    </div>
  );
}
