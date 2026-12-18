"use client";

import React from "react";
import { useCompare } from "@/context/CompareContext";
import { GitCompare, Send, Printer, Check } from "lucide-react";

interface ModelActionButtonsProps {
  model: {
    id: string;
    modelCode: string;
    slug: string;
    brandName: string;
    brandSlug: string;
    categorySlug: string;
    primaryRating: string;
    complianceStandard: string;
  };
}

export function ModelActionButtons({ model }: ModelActionButtonsProps) {
  const { addItem, isInCompare, openQuoteModal } = useCompare();
  const inCompare = isInCompare(model.id);

  return (
    <div className="flex items-center gap-2.5 flex-wrap no-print">
      <button
        onClick={() => openQuoteModal(model.id, `${model.brandName} ${model.modelCode}`)}
        className="btn-mcmaster-primary"
      >
        <Send className="w-4 h-4" />
        <span>Request Quote / Spares</span>
      </button>

      <button
        onClick={() =>
          addItem({
            id: model.id,
            modelCode: model.modelCode,
            slug: model.slug,
            brandName: model.brandName,
            brandSlug: model.brandSlug,
            categorySlug: model.categorySlug,
            primaryRating: model.primaryRating,
            complianceStandard: model.complianceStandard,
          })
        }
        className={`px-3.5 py-2 border text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-none ${
          inCompare
            ? "bg-neutral-900 text-white border-neutral-900"
            : "bg-white text-neutral-900 border-neutral-300 hover:bg-neutral-100"
        }`}
      >
        {inCompare ? (
          <>
            <Check className="w-4 h-4" />
            <span>In Compare</span>
          </>
        ) : (
          <>
            <GitCompare className="w-4 h-4 text-neutral-600" />
            <span>Compare</span>
          </>
        )}
      </button>

      <button
        onClick={() => window.print()}
        className="btn-mcmaster-secondary"
        title="Print Spec Sheet"
      >
        <Printer className="w-4 h-4 text-neutral-600" />
        <span>Print</span>
      </button>
    </div>
  );
}

export function CheckStockButton({
  modelTitle,
  modelId,
  partName,
  partNumber,
}: {
  modelTitle: string;
  modelId: string;
  partName: string;
  partNumber: string;
}) {
  const { openQuoteModal } = useCompare();

  return (
    <button
      onClick={() => openQuoteModal(modelId, `${modelTitle} (${partName}: ${partNumber})`)}
      className="text-xs text-neutral-900 underline underline-offset-2 decoration-neutral-400 hover:decoration-neutral-900 font-semibold inline-flex items-center gap-1 transition-none"
    >
      <span>Inquire Stock</span>
    </button>
  );
}
