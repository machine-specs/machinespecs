"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useCompare } from "@/context/CompareContext";
import {
  GitCompare,
  ChevronDown,
  LayoutGrid,
  Menu,
  X,
  Zap,
  Wind,
  Tractor,
  Utensils,
  Package,
  Sun,
} from "lucide-react";

export const MACHINERY_CATEGORIES = [
  {
    name: "Diesel Generators",
    slug: "diesel-generators",
    icon: Zap,
    description: "CPCB IV+ & II prime & standby power systems",
    status: "46 Models",
    isLive: true,
  },
  {
    name: "Industrial Air Compressors",
    slug: "industrial-air-compressors",
    icon: Wind,
    description: "Rotary screw, reciprocating & scroll compressors",
    status: "36 Models",
    isLive: true,
  },
  {
    name: "Agricultural Machinery",
    slug: "agricultural-machinery",
    icon: Tractor,
    description: "Tractors, rotavators & agrarian implements",
    status: "42 Models",
    isLive: true,
  },
  {
    name: "Commercial Food Processing",
    slug: "commercial-food-processing",
    icon: Utensils,
    description: "Pulverizers, oil expellers & industrial mixers",
    status: "In Verification",
    isLive: false,
  },
  {
    name: "Textile & Packaging Machinery",
    slug: "textile-packaging",
    icon: Package,
    description: "Form-fill-seal, strapping & weaving looms",
    status: "In Verification",
    isLive: false,
  },
  {
    name: "Solar Inverters",
    slug: "solar-inverters",
    icon: Sun,
    description: "Grid-tied, hybrid & commercial solar PCS units",
    status: "Coming Soon",
    isLive: false,
  },
];

export function Navbar() {
  const { items, openQuoteModal } = useCompare();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setCategoriesDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-neutral-900 text-white border-b border-neutral-800">
      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Desktop Nav */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-baseline gap-2 group">
              <span className="text-2xl font-black tracking-tight text-white uppercase group-hover:underline underline-offset-2">
                Machine<span className="text-neutral-400">Specs</span>
              </span>
              <span className="text-xs font-mono px-1.5 py-0.5 bg-neutral-800 text-neutral-300 border border-neutral-700 font-bold">
                .IN
              </span>
            </Link>

            {/* Desktop Navigation - Multi-Category Focus */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-sm font-medium">
              {/* All Categories Dropdown */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setCategoriesDropdownOpen(true)}
                onMouseLeave={() => setCategoriesDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setCategoriesDropdownOpen((prev) => !prev)}
                  className="px-3 py-2 text-neutral-200 hover:text-white flex items-center gap-1.5 font-semibold transition-colors rounded hover:bg-neutral-800"
                  aria-expanded={categoriesDropdownOpen}
                >
                  <LayoutGrid className="w-4 h-4 text-neutral-400" />
                  <span>Equipment Categories</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-neutral-400 transition-transform duration-150 ${
                      categoriesDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {categoriesDropdownOpen && (
                  <div className="absolute top-full left-0 mt-1 w-96 bg-neutral-900 border border-neutral-700 shadow-2xl z-50 py-1">
                    <div className="px-4 py-2.5 border-b border-neutral-800 bg-neutral-950/80">
                      <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-bold">
                        Machinery Specification Categories
                      </div>
                      <p className="text-xs text-neutral-400 mt-0.5">
                        Standardized technical data, ratings & verified spec sheets
                      </p>
                    </div>

                    <div className="py-1">
                      {MACHINERY_CATEGORIES.map((cat) => {
                        const IconComponent = cat.icon;
                        return (
                          <Link
                            key={cat.slug}
                            href={`/${cat.slug}`}
                            onClick={() => setCategoriesDropdownOpen(false)}
                            className="flex items-start gap-3 px-4 py-2.5 hover:bg-neutral-800 transition-colors group"
                          >
                            <IconComponent className="w-5 h-5 text-neutral-400 group-hover:text-white mt-0.5 shrink-0" />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-semibold text-neutral-200 group-hover:text-white">
                                  {cat.name}
                                </span>
                                {cat.isLive ? (
                                  <span className="text-[11px] font-mono font-bold px-1.5 py-0.5 bg-neutral-800 text-neutral-300 border border-neutral-700">
                                    {cat.status}
                                  </span>
                                ) : (
                                  <span className="text-[11px] font-mono text-neutral-500">
                                    {cat.status}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-neutral-400 truncate mt-0.5">
                                {cat.description}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Direct Category Shortcuts */}
              <Link
                href="/diesel-generators"
                className="px-3 py-2 text-neutral-300 hover:text-white hover:bg-neutral-800 rounded transition-colors"
              >
                Diesel Generators
              </Link>
              <Link
                href="/industrial-air-compressors"
                className="px-3 py-2 text-neutral-300 hover:text-white hover:bg-neutral-800 rounded transition-colors"
              >
                Air Compressors
              </Link>
              <Link
                href="/agricultural-machinery"
                className="px-3 py-2 text-neutral-300 hover:text-white hover:bg-neutral-800 rounded transition-colors"
              >
                Agricultural
              </Link>
            </nav>
          </div>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3.5">
            <Link
              href="/compare"
              className="relative p-2 bg-neutral-800 border border-neutral-700 text-neutral-300 hover:text-white hover:border-neutral-500 transition-colors"
              title="Compare selected models"
            >
              <GitCompare className="w-4 h-4" />
              {items.length > 0 && (
                <span className="absolute -top-2 -right-2 px-1.5 bg-white text-black font-bold text-xs font-mono border border-black">
                  {items.length}
                </span>
              )}
            </Link>

            <button
              onClick={() => openQuoteModal()}
              className="px-4 py-2 bg-white text-black hover:bg-neutral-200 text-sm font-bold uppercase tracking-wider border border-white transition-colors"
            >
              Request Quote / RFQ
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/compare"
              className="p-2 bg-neutral-800 text-neutral-300 border border-neutral-700 relative"
              title="Compare"
            >
              <GitCompare className="w-4 h-4" />
              {items.length > 0 && (
                <span className="absolute -top-2 -right-2 px-1.5 bg-white text-black font-bold text-xs font-mono border border-black">
                  {items.length}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-neutral-900 border-b border-neutral-800 px-4 pt-3 pb-6 space-y-4">
          <div>
            <div className="px-3 py-1 text-xs font-bold text-neutral-400 uppercase tracking-wider font-mono">
              Equipment Categories
            </div>
            <div className="space-y-1 mt-1">
              {MACHINERY_CATEGORIES.map((cat) => {
                const IconComponent = cat.icon;
                return (
                  <Link
                    key={cat.slug}
                    href={`/${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2.5 text-sm font-medium text-neutral-200 hover:bg-neutral-800 rounded transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <IconComponent className="w-4 h-4 text-neutral-400" />
                      <span>{cat.name}</span>
                    </div>
                    {cat.isLive ? (
                      <span className="text-xs font-mono font-bold px-1.5 py-0.5 bg-neutral-800 text-neutral-300 border border-neutral-700">
                        {cat.status}
                      </span>
                    ) : (
                      <span className="text-xs font-mono text-neutral-500">
                        {cat.status}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="border-t border-neutral-800 pt-3 space-y-2">
            <Link
              href="/compare"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2 text-sm font-medium text-neutral-200 hover:bg-neutral-800"
            >
              <div className="flex items-center gap-2">
                <GitCompare className="w-4 h-4 text-neutral-400" />
                <span>Compare Equipment</span>
              </div>
              {items.length > 0 && (
                <span className="px-2 py-0.5 bg-white text-black text-xs font-mono font-bold">
                  {items.length}
                </span>
              )}
            </Link>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openQuoteModal();
              }}
              className="w-full py-2.5 bg-white text-black font-bold text-sm uppercase tracking-wider text-center hover:bg-neutral-200 transition-colors"
            >
              Request Quote / RFQ
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
