-- Autonomous Operations, Demand Signals & Multi-Stream Monetization Schema
-- Idempotent migration safe for repeated local init and remote D1 apply

CREATE TABLE IF NOT EXISTS search_logs (
  id TEXT PRIMARY KEY,
  query TEXT NOT NULL,
  normalized_query TEXT NOT NULL,
  result_count INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS agent_tasks (
  id TEXT PRIMARY KEY,
  task_type TEXT NOT NULL, -- 'new_category' | 'new_product' | 'repair_image' | 'repair_brochure' | 'enrich_consumables' | 'optimize_monetization' | 'infra_upgrade_alert'
  target_slug TEXT NOT NULL,
  priority INTEGER NOT NULL DEFAULT 50,
  status TEXT NOT NULL DEFAULT 'pending', -- 'pending' | 'in_progress' | 'done' | 'failed' | 'skipped'
  assigned_agent TEXT NOT NULL, -- 'ms-orchestrator' | 'ms-category' | 'ms-product' | 'ms-images' | 'ms-brochures' | 'ms-revenue' | 'ms-qa'
  payload_json TEXT NOT NULL DEFAULT '{}',
  result_json TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  completed_at TEXT
);

CREATE TABLE IF NOT EXISTS dealers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL DEFAULT 'India',
  category_slug TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  lead_price_inr REAL NOT NULL DEFAULT 250,
  credit_balance_inr REAL NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS lead_dispatches (
  id TEXT PRIMARY KEY,
  quote_request_id TEXT NOT NULL,
  dealer_id TEXT,
  category_slug TEXT,
  city TEXT NOT NULL,
  lead_score INTEGER NOT NULL DEFAULT 50,
  estimated_value_inr REAL NOT NULL DEFAULT 250,
  status TEXT NOT NULL DEFAULT 'unmatched', -- 'unmatched' | 'routed' | 'billed' | 'paid' | 'rejected'
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (quote_request_id) REFERENCES quote_requests(id) ON DELETE CASCADE,
  FOREIGN KEY (dealer_id) REFERENCES dealers(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS monetization_events (
  id TEXT PRIMARY KEY,
  stream TEXT NOT NULL, -- 'consumables_affiliate' | 'lead_gen' | 'display_ads' | 'oem_sponsorship' | 'data_api'
  event_type TEXT NOT NULL, -- 'impression' | 'click' | 'rfq' | 'conversion' | 'settled_revenue'
  model_id TEXT,
  category_slug TEXT,
  metadata_json TEXT NOT NULL DEFAULT '{}',
  revenue_inr REAL NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (model_id) REFERENCES equipment_models(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS agent_budget_ledger (
  id TEXT PRIMARY KEY,
  entry_type TEXT NOT NULL, -- 'revenue_credit' | 'reinvestment_allocation' | 'agent_spend' | 'infra_upgrade'
  amount_inr REAL NOT NULL,
  stream TEXT,
  notes TEXT,
  approved_by TEXT NOT NULL DEFAULT 'autonomous_policy',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS system_state (
  key TEXT PRIMARY KEY,
  value_json TEXT NOT NULL DEFAULT '{}',
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

INSERT OR IGNORE INTO system_state (key, value_json) VALUES
  ('budget_policy', '{"reinvestmentRate":0.25,"upgradeThresholdInr":1700,"cloudflareTier":"free","autoDeploy":true,"maxModelsPerWeeklyBatch":15}'),
  ('monetization_config', '{"amazonAffiliateTag":"","indiamartPartnerId":"","adsenseClientId":"","leadBaseValueInr":250,"featuredOemPriceInr":2500}'),
  ('last_runs', '{"daily":null,"weekly":null}');

CREATE INDEX IF NOT EXISTS idx_search_logs_norm ON search_logs(normalized_query);
CREATE INDEX IF NOT EXISTS idx_search_logs_zero ON search_logs(result_count, created_at);
CREATE INDEX IF NOT EXISTS idx_agent_tasks_status_prio ON agent_tasks(status, priority DESC, created_at ASC);
CREATE INDEX IF NOT EXISTS idx_agent_tasks_dedupe ON agent_tasks(task_type, target_slug, status);
CREATE INDEX IF NOT EXISTS idx_dealers_cat_city ON dealers(category_slug, city, is_active);
CREATE INDEX IF NOT EXISTS idx_lead_dispatches_status ON lead_dispatches(status, created_at);
CREATE INDEX IF NOT EXISTS idx_monetization_stream ON monetization_events(stream, event_type, created_at);
CREATE INDEX IF NOT EXISTS idx_budget_ledger_type ON agent_budget_ledger(entry_type, created_at);
