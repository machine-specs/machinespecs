-- Cloudflare D1 Schema for MachineSpecs.in
-- Industrial & Commercial Machinery Technical Specification Database

CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  icon_name TEXT NOT NULL DEFAULT 'Zap',
  description TEXT NOT NULL,
  spec_schema_json TEXT NOT NULL DEFAULT '{}',
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS brands (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  country TEXT NOT NULL DEFAULT 'India',
  description TEXT NOT NULL,
  service_notes TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS equipment_models (
  id TEXT PRIMARY KEY,
  category_id TEXT NOT NULL,
  brand_id TEXT NOT NULL,
  model_code TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  series_name TEXT NOT NULL,
  production_status TEXT NOT NULL DEFAULT 'Active',
  compliance_standard TEXT NOT NULL,
  primary_rating_value REAL NOT NULL,
  primary_rating_unit TEXT NOT NULL DEFAULT 'kVA',
  phase_or_power_type TEXT NOT NULL DEFAULT '3-Phase',
  length_mm INTEGER NOT NULL,
  width_mm INTEGER NOT NULL,
  height_mm INTEGER NOT NULL,
  dry_weight_kg INTEGER NOT NULL,
  noise_level_dba REAL NOT NULL,
  specs_json TEXT NOT NULL DEFAULT '{}',
  image_url TEXT,
  brochure_r2_url TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
  FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS consumables (
  id TEXT PRIMARY KEY,
  equipment_model_id TEXT NOT NULL,
  part_type TEXT NOT NULL,
  oem_part_number TEXT NOT NULL,
  aftermarket_equivalents TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (equipment_model_id) REFERENCES equipment_models(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS quote_requests (
  id TEXT PRIMARY KEY,
  equipment_model_id TEXT,
  customer_name TEXT NOT NULL,
  company_name TEXT,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  city TEXT NOT NULL,
  request_type TEXT NOT NULL DEFAULT 'Price Quote',
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (equipment_model_id) REFERENCES equipment_models(id) ON DELETE SET NULL
);

-- Indices for rapid edge queries
CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);
CREATE INDEX IF NOT EXISTS idx_brands_slug ON brands(slug);
CREATE INDEX IF NOT EXISTS idx_models_category ON equipment_models(category_id);
CREATE INDEX IF NOT EXISTS idx_models_brand ON equipment_models(brand_id);
CREATE INDEX IF NOT EXISTS idx_models_slug ON equipment_models(slug);
CREATE INDEX IF NOT EXISTS idx_models_rating ON equipment_models(primary_rating_value);
CREATE INDEX IF NOT EXISTS idx_models_standard ON equipment_models(compliance_standard);
CREATE INDEX IF NOT EXISTS idx_consumables_model ON consumables(equipment_model_id);
CREATE INDEX IF NOT EXISTS idx_quotes_model ON quote_requests(equipment_model_id);
