"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  LogOut,
  Loader2,
  Lock,
  Bot,
} from "lucide-react";

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  // If on login page, render clean full-screen login without admin chrome
  if (pathname === "/admin/login" || pathname === "/login") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch {
      window.location.href = "/admin/login";
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Admin Header Bar */}
      <header className="bg-slate-900 border-b border-slate-800 px-4 sm:px-6 py-3 shrink-0">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-black text-sm">
                MS
              </div>
              <div>
                <span className="font-mono text-xs font-bold text-amber-400 block tracking-wider">
                  ADMIN CONSOLE
                </span>
                <span className="text-xs text-slate-400 font-mono">admin.machinespecs.in</span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-[11px] text-emerald-400 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Cloudflare D1 & R2 Connected</span>
            </div>

            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-medium transition"
            >
              <span>Public Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-950/40 hover:bg-red-900/60 border border-red-800/50 text-red-300 hover:text-white text-xs font-medium transition disabled:opacity-50"
              title="Sign out of Admin Console"
            >
              {loggingOut ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <LogOut className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Body with Navigation */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 flex-1 flex flex-col md:flex-row gap-6">
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-56 shrink-0 space-y-3">
          <nav className="bg-slate-900/60 p-2 rounded-xl border border-slate-800 space-y-1">
            <Link
              href="/admin"
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${
                pathname === "/admin"
                  ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                  : "text-slate-300 hover:text-white hover:bg-slate-800"
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-amber-400" />
              <span>Overview</span>
            </Link>

            <Link
              href="/admin/products"
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${
                pathname?.startsWith("/admin/products")
                  ? "bg-sky-500/10 text-sky-400 border border-sky-500/20"
                  : "text-slate-300 hover:text-white hover:bg-slate-800"
              }`}
            >
              <Package className="w-4 h-4 text-sky-400" />
              <span>Edit Products</span>
            </Link>

            <Link
              href="/admin/enrich"
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${
                pathname === "/admin/enrich"
                  ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                  : "text-slate-300 hover:text-white hover:bg-slate-800"
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Cloudflare Enrichment</span>
            </Link>

            <Link
              href="/admin/autonomous"
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${
                pathname === "/admin/autonomous"
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  : "text-slate-300 hover:text-white hover:bg-slate-800"
              }`}
            >
              <Bot className="w-4 h-4 text-emerald-400" />
              <span>Autonomous Team</span>
            </Link>
          </nav>

          {/* Non-Destructive Protection Notice */}
          <div className="p-3.5 bg-slate-900/40 rounded-xl border border-slate-800/80 text-[11px] text-slate-400 space-y-1.5">
            <div className="flex items-center gap-1.5 text-emerald-400 font-semibold font-mono text-[10px] uppercase">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Safe-Mode Active</span>
            </div>
            <p className="leading-relaxed">
              Cloudflare enrichment is non-destructive. Product data and manual edits are permanently protected from being overwritten.
            </p>
          </div>

          {/* Auth Status Widget */}
          <div className="p-3 bg-slate-900/30 rounded-xl border border-slate-800/60 text-[11px] text-slate-400 space-y-1">
            <div className="flex items-center gap-1.5 text-amber-400/90 font-mono text-[10px] uppercase font-bold">
              <Lock className="w-3 h-3" />
              <span>Protected Session</span>
            </div>
            <p className="text-[10px] text-slate-500 font-mono">
              Authenticated via SHA-256 edge cookie
            </p>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 min-w-0">{children}</main>
      </div>

      {/* Admin Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 px-6 py-4 text-center text-xs text-slate-600 font-mono">
        admin.machinespecs.in • Cloudflare D1 & Workers Serverless Edge Administration
      </footer>
    </div>
  );
}
