import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { getModelsByIdsOrSlugs, getAllModelSummaries } from "@/lib/db/models";
import { CompareClient } from "@/components/comparison/CompareClient";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Side-by-Side Equipment Comparison | MachineSpecs.in",
  description:
    "Compare 2 to 3 equipment models side-by-side. Technical analysis of engines, specific fuel consumption curves (LPH), acoustic noise, dimensions, and OEM filter cross-references.",
  alternates: {
    canonical: `${SITE_URL}/compare`,
  },
};

interface Props {
  searchParams: {
    models?: string;
  };
}

export default async function ComparePage({ searchParams }: Props) {
  const modelQuery = searchParams.models?.trim() || "";
  const identifiers = modelQuery
    ? modelQuery.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  const [selectedModels, allAvailableModels] = await Promise.all([
    identifiers.length > 0 ? getModelsByIdsOrSlugs(identifiers) : Promise.resolve([]),
    getAllModelSummaries(),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-neutral-600 font-mono">
        <Link href="/" className="underline underline-offset-2 decoration-neutral-300 hover:decoration-neutral-900 text-neutral-700">
          Home
        </Link>
        <span>/</span>
        <span className="font-bold text-neutral-900">Side-by-Side Comparison</span>
      </nav>

      <CompareClient
        initialModels={selectedModels as any}
        allAvailableModels={allAvailableModels}
      />
    </div>
  );
}
