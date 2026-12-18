"use client";

import React from "react";
import Link from "next/link";
import { useCompare } from "@/context/CompareContext";
import { X, ArrowRight, GitCompare } from "lucide-react";

export function CompareFloatingBar() {
  const { items, removeItem, clearItems } = useCompare();

  if (items.length === 0) return null;

  const compareUrl = `/compare?models=${items.map((i) => i.id).join(",")}`;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-full max-w-4xl px-4 no-print">
      <div className="bg-neutral-900 text-white border border-neutral-700 p-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xl">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-2 text-neutral-300 font-mono text-sm uppercase tracking-wider shrink-0 font-bold">
            <GitCompare className="w-4 h-4 text-neutral-400" />
            <span>Comparing ({items.length}/3):</span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto py-0.5 max-w-full">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-2 bg-neutral-800 text-neutral-200 text-sm px-2.5 py-1 border border-neutral-700 whitespace-nowrap shrink-0 font-mono"
              >
                <span className="font-bold text-white">{item.modelCode}</span>
                <span className="text-neutral-400 text-xs">{item.primaryRating}</span>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-neutral-400 hover:text-white p-0.5 transition-none"
                  title="Remove"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <button
            onClick={clearItems}
            className="text-sm text-neutral-400 hover:text-white px-2 py-1 font-mono transition-none underline underline-offset-2"
          >
            Clear
          </button>

          <Link
            href={compareUrl}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-white text-black hover:bg-neutral-200 font-bold text-sm uppercase tracking-wider whitespace-nowrap transition-none"
          >
            <span>Compare Specs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
