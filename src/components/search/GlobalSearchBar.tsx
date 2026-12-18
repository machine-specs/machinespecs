"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X, Loader2, ArrowRight } from "lucide-react";

interface SearchResult {
  models: Array<{
    id: string;
    modelCode: string;
    slug: string;
    seriesName: string;
    rating: string;
    brandName: string;
    brandSlug: string;
    categoryName: string;
    categorySlug: string;
    complianceStandard: string;
  }>;
  brands: Array<{
    id: string;
    name: string;
    slug: string;
  }>;
  categories: Array<{
    id: string;
    name: string;
    slug: string;
    isActive: boolean;
  }>;
}

export function GlobalSearchBar({ className = "" }: { className?: string }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults(null);
      setLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query.trim())}`);
        if (res.ok) {
          const data = await res.json();
          setResults(data);
          setIsOpen(true);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelectQuickTag = (tag: string) => {
    setQuery(tag);
  };

  return (
    <div ref={searchRef} className={`relative w-full ${className}`}>
      <div className="relative flex items-center">
        <div className="absolute left-3.5 text-neutral-500">
          <Search className="w-5 h-5" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (results) setIsOpen(true);
          }}
          placeholder="Search by kVA (e.g. 62.5 kVA), Model (C25D5e), Brand (KOEL, Cummins), or Compliance..."
          className="w-full pl-11 pr-11 py-3 text-sm bg-white border border-neutral-400 text-neutral-900 placeholder-neutral-500 focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900"
        />
        {query && (
          <button
            onClick={() => {
              setQuery("");
              setResults(null);
              setIsOpen(false);
            }}
            className="absolute right-3.5 text-neutral-400 hover:text-neutral-800"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin text-neutral-800" /> : <X className="w-5 h-5" />}
          </button>
        )}
      </div>

      {/* Dropdown Results */}
      {isOpen && results && (
        <div className="absolute top-full left-0 right-0 mt-0.5 bg-white border border-neutral-400 z-50 overflow-hidden max-h-[500px] overflow-y-auto shadow-md">
          {results.models.length === 0 && results.brands.length === 0 && results.categories.length === 0 ? (
            <div className="p-4 text-center text-sm text-neutral-600 font-mono">
              No equipment models or brands match &quot;{query}&quot;. Search by kVA rating or OEM code.
            </div>
          ) : (
            <div className="divide-y divide-neutral-200">
              {/* Models Section */}
              {results.models.length > 0 && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-neutral-600 bg-neutral-100 px-4 py-1.5 border-b border-neutral-200 font-mono">
                    Matching Models ({results.models.length})
                  </div>
                  {results.models.map((model) => (
                    <Link
                      key={model.id}
                      href={`/${model.categorySlug}/${model.brandSlug}/${model.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between px-4 py-2.5 hover:bg-[#edf2f7] transition-none group border-b border-neutral-100"
                    >
                      <div>
                        <div className="text-sm font-bold text-neutral-900 group-hover:underline flex items-center gap-2">
                          <span>{model.brandName} {model.modelCode}</span>
                          <span className="text-[11px] px-1.5 py-0.5 bg-neutral-100 border border-neutral-300 text-neutral-800 font-mono">
                            {model.rating}
                          </span>
                        </div>
                        <div className="text-xs text-neutral-600 font-mono flex items-center gap-2 mt-0.5">
                          <span>{model.seriesName}</span>
                          <span>•</span>
                          <span>{model.complianceStandard}</span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-black" />
                    </Link>
                  ))}
                </div>
              )}

              {/* Brands & Categories Section */}
              {(results.brands.length > 0 || results.categories.length > 0) && (
                <div className="p-3.5 bg-neutral-50">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {results.brands.length > 0 && (
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono mb-1">
                          Brands
                        </div>
                        <div className="space-y-1">
                          {results.brands.map((brand) => (
                            <Link
                              key={brand.id}
                              href={`/diesel-generators?brand=${brand.slug}`}
                              onClick={() => setIsOpen(false)}
                              className="block text-sm text-neutral-900 underline decoration-neutral-300 hover:decoration-neutral-900 hover:text-black"
                            >
                              {brand.name} Generators →
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {results.categories.length > 0 && (
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-neutral-600 font-mono mb-1">
                          Categories
                        </div>
                        <div className="space-y-1">
                          {results.categories.map((cat) => (
                            <Link
                              key={cat.id}
                              href={`/${cat.slug}`}
                              onClick={() => setIsOpen(false)}
                              className="block text-sm text-neutral-900 underline decoration-neutral-300 hover:decoration-neutral-900 hover:text-black"
                            >
                              {cat.name} {!cat.isActive && "(Coming Soon)"} →
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Direct Search Chips */}
      <div className="mt-2.5 flex items-center gap-1.5 flex-wrap text-xs text-neutral-600">
        <span className="font-mono text-xs uppercase text-neutral-500 font-bold">Quick:</span>
        {[
          { label: "15 kVA", query: "15 kVA" },
          { label: "25 kVA", query: "25 kVA" },
          { label: "40 kVA", query: "40 kVA" },
          { label: "62.5 kVA", query: "62.5 kVA" },
          { label: "125 kVA", query: "125 kVA" },
          { label: "250 kVA", query: "250 kVA" },
          { label: "Cummins", query: "Cummins" },
          { label: "KOEL", query: "KOEL" },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => handleSelectQuickTag(item.query)}
            className="px-2 py-0.5 border border-neutral-300 bg-neutral-100 hover:border-neutral-900 hover:bg-white text-neutral-800 text-xs font-mono transition-none"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
