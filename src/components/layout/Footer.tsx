import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300 border-t border-neutral-800 text-sm font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand & Purpose */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-black tracking-tight text-white uppercase">
                Machine<span className="text-neutral-400">Specs</span>
              </span>
              <span className="text-xs font-mono px-1.5 py-0.5 bg-neutral-800 text-neutral-300 border border-neutral-700 font-bold">
                .IN
              </span>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              Standardized engineering specifications, physical clearances, fuel consumption curves, and OEM filter cross-references for industrial machinery in India.
            </p>
            <div className="text-xs text-neutral-400 font-mono">
              CPCB IV+ / CPCB II Technical Registry
            </div>
          </div>

          {/* Machinery Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3 font-mono">
              Categories
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/diesel-generators"
                  className="text-neutral-200 hover:text-white underline decoration-neutral-600 hover:decoration-white underline-offset-2 flex items-center justify-between"
                >
                  <span>Diesel Generators</span>
                  <span className="text-xs bg-neutral-800 text-neutral-300 px-2 py-0.5 font-mono border border-neutral-700">
                    Live
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/industrial-air-compressors"
                  className="text-neutral-200 hover:text-white underline decoration-neutral-600 hover:decoration-white underline-offset-2 flex items-center justify-between"
                >
                  <span>Air Compressors</span>
                  <span className="text-xs bg-neutral-800 text-neutral-300 px-2 py-0.5 font-mono border border-neutral-700">
                    Live
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/agricultural-machinery"
                  className="text-neutral-200 hover:text-white underline decoration-neutral-600 hover:decoration-white underline-offset-2 flex items-center justify-between"
                >
                  <span>Agricultural Machinery</span>
                  <span className="text-xs bg-neutral-800 text-neutral-300 px-2 py-0.5 font-mono border border-neutral-700">
                    Live
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/commercial-food-processing"
                  className="text-neutral-400 hover:text-white underline decoration-neutral-600 hover:decoration-white underline-offset-2 flex items-center justify-between"
                >
                  <span>Food Processing</span>
                  <span className="text-xs text-neutral-500 font-mono">In Verification</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/textile-packaging"
                  className="text-neutral-400 hover:text-white underline decoration-neutral-600 hover:decoration-white underline-offset-2 flex items-center justify-between"
                >
                  <span>Textile & Packaging</span>
                  <span className="text-xs text-neutral-500 font-mono">In Verification</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/solar-inverters"
                  className="text-neutral-500 hover:text-white underline decoration-neutral-600 hover:decoration-white underline-offset-2 flex items-center justify-between"
                >
                  <span>Solar Inverters</span>
                  <span className="text-xs text-neutral-600 font-mono">Coming Soon</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Rating Tiers */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3 font-mono">
              Capacity Tiers (kVA)
            </h4>
            <ul className="space-y-2 text-sm font-mono">
              {[
                { kva: "15 kVA", slug: "15-kva" },
                { kva: "25 kVA", slug: "25-kva" },
                { kva: "40 kVA", slug: "40-kva" },
                { kva: "62.5 kVA", slug: "62-5-kva" },
                { kva: "125 kVA", slug: "125-kva" },
                { kva: "250 kVA", slug: "250-kva" },
              ].map((tier) => (
                <li key={tier.slug}>
                  <Link
                    href={`/diesel-generators/rating/${tier.slug}`}
                    className="text-neutral-300 hover:text-white underline decoration-neutral-600 hover:decoration-white underline-offset-2"
                  >
                    {tier.kva} Gensets
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Tools */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3 font-mono">
              Tools & References
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/tools/kva-sizing-calculator"
                  className="text-neutral-300 hover:text-white underline decoration-neutral-600 hover:decoration-white underline-offset-2"
                >
                  kVA Sizing Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/compare"
                  className="text-neutral-300 hover:text-white underline decoration-neutral-600 hover:decoration-white underline-offset-2"
                >
                  Side-by-Side Comparator
                </Link>
              </li>
              <li>
                <Link
                  href="/diesel-generators"
                  className="text-neutral-300 hover:text-white underline decoration-neutral-600 hover:decoration-white underline-offset-2"
                >
                  Filter Cross-Reference
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-neutral-500 hover:text-neutral-300 underline decoration-neutral-700 underline-offset-2"
                >
                  Catalog Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="mt-10 pt-4 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 font-mono gap-2">
          <div>
            © {new Date().getFullYear()} MachineSpecs.in. Technical reference database.
          </div>
          <div>
            Specifications based on OEM type-approval datasheets.
          </div>
        </div>
      </div>
    </footer>
  );
}
