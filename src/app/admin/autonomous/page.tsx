"use client";

import React, { useEffect, useState } from "react";
import {
  Bot,
  RefreshCw,
  IndianRupee,
  AlertTriangle,
  Search,
  CheckCircle2,
  Clock,
  TrendingUp,
} from "lucide-react";

interface OverviewData {
  policy: {
    reinvestmentRate: number;
    upgradeThresholdInr: number;
    cloudflareTier: string;
    autoDeploy: boolean;
    maxModelsPerWeeklyBatch: number;
  };
  budget: {
    totalRevenueInr: number;
    allocatedBudgetInr: number;
    spentBudgetInr: number;
    availableBudgetInr: number;
    upgradeReady: boolean;
  };
  tasks: Array<{
    id: string;
    task_type: string;
    target_slug: string;
    priority: number;
    status: string;
    assigned_agent: string;
    created_at: string;
  }>;
  demandSignals: Array<{
    normalized_query: string;
    searches: number;
    last_seen: string;
  }>;
  revenueByStream: Array<{
    stream: string;
    event_type: string;
    events: number;
    revenue_inr: number;
  }>;
  leadStats: Array<{
    status: string;
    count: number;
    pipeline_inr: number;
  }>;
}

export default function AutonomousTeamPage() {
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [revenueAmount, setRevenueAmount] = useState("");
  const [revenueStream, setRevenueStream] = useState("lead_gen");
  const [message, setMessage] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/autonomous");
      const json = await res.json();
      if (json.success) setData(json);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const runAudit = async () => {
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/autonomous", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "run_audit" }),
      });
      const json = await res.json();
      if (json.success) {
        setMessage(
          `Audit complete: ${json.audit.queuedTasks} new tasks queued (${json.audit.missingImages} missing images, ${json.audit.missingBrochures} missing brochures).`
        );
        await load();
      }
    } finally {
      setBusy(false);
    }
  };

  const recordRevenue = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(revenueAmount);
    if (!amount || amount <= 0) return;
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/autonomous", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "record_revenue",
          stream: revenueStream,
          revenueInr: amount,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setMessage(
          `Recorded ₹${amount} settled revenue. Allocated ₹${json.allocatedAgentBudgetInr} to Agent Compute Pool.`
        );
        setRevenueAmount("");
        await load();
      }
    } finally {
      setBusy(false);
    }
  };

  if (loading && !data) {
    return (
      <div className="p-8 text-slate-400 font-mono text-sm">
        Loading autonomous agent team telemetry...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs text-amber-400 font-mono font-bold uppercase tracking-wider mb-1">
            <Bot className="w-4 h-4" />
            <span>Autonomous Agent Team &amp; Treasury</span>
          </div>
          <h1 className="text-xl font-black text-white">
            Self-Sustaining Operations Control
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Tracks GitHub Actions + Cloudflare Edge task queue, zero-result search demand, multi-stream revenue, and agent budget reinvestment.
          </p>
        </div>

        <button
          onClick={runAudit}
          disabled={busy}
          className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl inline-flex items-center gap-2 disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${busy ? "animate-spin" : ""}`} />
          <span>Run Health &amp; Demand Audit</span>
        </button>
      </div>

      {message && (
        <div className="p-3 bg-emerald-950/60 border border-emerald-700/50 rounded-xl text-xs text-emerald-300 font-mono">
          {message}
        </div>
      )}

      {data?.budget.upgradeReady && (
        <div className="p-4 bg-amber-950/60 border border-amber-500/60 rounded-xl flex items-center gap-3 text-amber-200 text-xs">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
          <div>
            <strong>Cloudflare Paid Upgrade Threshold Reached:</strong> Settled revenue (₹
            {data.budget.totalRevenueInr.toFixed(0)}) exceeded ₹
            {data.policy.upgradeThresholdInr}. Safe to approve the $5/mo Cloudflare Workers Paid upgrade.
          </div>
        </div>
      )}

      {/* Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center justify-between">
            <span>Settled Revenue</span>
            <IndianRupee className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black font-mono text-white mt-1">
            ₹{data?.budget.totalRevenueInr.toFixed(0) ?? 0}
          </div>
          <div className="text-[11px] text-slate-400 mt-1 font-mono">
            Tier: {data?.policy.cloudflareTier.toUpperCase()} (Free limit guard active)
          </div>
        </div>

        <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center justify-between">
            <span>Agent Budget Pool</span>
            <TrendingUp className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black font-mono text-white mt-1">
            ₹{data?.budget.availableBudgetInr.toFixed(0) ?? 0}
          </div>
          <div className="text-[11px] text-slate-400 mt-1 font-mono">
            {Math.round((data?.policy.reinvestmentRate || 0.25) * 100)}% auto-allocated from net revenue
          </div>
        </div>

        <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center justify-between">
            <span>Pending Agent Tasks</span>
            <Clock className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-black font-mono text-white mt-1">
            {data?.tasks.filter((t) => t.status === "pending").length ?? 0}
          </div>
          <div className="text-[11px] text-slate-400 mt-1 font-mono">
            Auto-processed by GitHub Actions
          </div>
        </div>

        <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800">
          <div className="text-xs text-slate-400 flex items-center justify-between">
            <span>Unmet Search Demand</span>
            <Search className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-black font-mono text-white mt-1">
            {data?.demandSignals.length ?? 0}
          </div>
          <div className="text-[11px] text-slate-400 mt-1 font-mono">
            Unique zero-result queries
          </div>
        </div>
      </div>

      {/* Record Settled Payout (Human-in-the-loop) */}
      <form
        onSubmit={recordRevenue}
        className="bg-slate-900/70 p-5 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-end gap-3"
      >
        <div className="flex-1 w-full">
          <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
            Log Settled Revenue Stream (HITL Payout Confirmation)
          </label>
          <select
            value={revenueStream}
            onChange={(e) => setRevenueStream(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
          >
            <option value="lead_gen">B2B Dealer Lead Gen</option>
            <option value="consumables_affiliate">Consumables / Spares Affiliate</option>
            <option value="display_ads">Display Ads (AdSense)</option>
            <option value="oem_sponsorship">OEM Sponsored Placement</option>
            <option value="data_api">Bulk Spec CSV / Data API</option>
          </select>
        </div>
        <div className="w-full sm:w-44">
          <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
            Amount (INR)
          </label>
          <input
            type="number"
            min="1"
            step="1"
            value={revenueAmount}
            onChange={(e) => setRevenueAmount(e.target.value)}
            placeholder="e.g. 2500"
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
          />
        </div>
        <button
          type="submit"
          disabled={busy}
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg shrink-0"
        >
          Credit Revenue &amp; Allocate 25%
        </button>
      </form>

      {/* Task Queue + Demand Signals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900/70 p-5 rounded-xl border border-slate-800 space-y-3">
          <h2 className="text-sm font-bold text-white font-mono uppercase">
            Agent Work Queue
          </h2>
          {(!data?.tasks || data.tasks.length === 0) ? (
            <p className="text-xs text-slate-500 font-mono">
              Queue empty. Run Health Audit or wait for search demand / daily cron.
            </p>
          ) : (
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {data.tasks.map((t) => (
                <div
                  key={t.id}
                  className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-mono font-bold text-white">
                      [{t.assigned_agent}] {t.task_type}
                    </div>
                    <div className="text-slate-400 font-mono text-[11px]">
                      {t.target_slug} • P{t.priority}
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded font-mono text-[10px] uppercase ${
                      t.status === "done"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : t.status === "pending"
                        ? "bg-amber-500/20 text-amber-300"
                        : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-slate-900/70 p-5 rounded-xl border border-slate-800 space-y-3">
          <h2 className="text-sm font-bold text-white font-mono uppercase">
            Zero-Result Search Demand &amp; Revenue Events
          </h2>
          <div className="space-y-2">
            {(data?.demandSignals || []).slice(0, 6).map((d) => (
              <div
                key={d.normalized_query}
                className="p-2.5 bg-slate-950/70 border border-slate-800 rounded-lg flex items-center justify-between text-xs font-mono"
              >
                <span className="text-slate-200">{d.normalized_query}</span>
                <span className="text-amber-400">{d.searches} misses</span>
              </div>
            ))}
            {(!data?.demandSignals || data.demandSignals.length === 0) && (
              <p className="text-xs text-slate-500 font-mono">
                No unmatched search demand logged yet.
              </p>
            )}
          </div>

          <div className="pt-3 border-t border-slate-800 space-y-2">
            <div className="text-xs font-mono text-slate-400 uppercase">
              Monetization Funnel Activity
            </div>
            {(data?.revenueByStream || []).map((r, i) => (
              <div
                key={i}
                className="flex items-center justify-between text-xs font-mono text-slate-300"
              >
                <span>
                  {r.stream} ({r.event_type})
                </span>
                <span>
                  {r.events} events • ₹{Number(r.revenue_inr || 0).toFixed(0)}
                </span>
              </div>
            ))}
            {(!data?.revenueByStream || data.revenueByStream.length === 0) && (
              <div className="text-xs text-slate-500 font-mono flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>Tracking active across all 5 monetization streams.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
