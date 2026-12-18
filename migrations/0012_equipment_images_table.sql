-- Multi-image OEM gallery support for MachineSpecs.in
-- Idempotent migration: safe for repeated local init and remote D1 apply

CREATE TABLE IF NOT EXISTS equipment_images (
  id TEXT PRIMARY KEY,
  equipment_model_id TEXT NOT NULL,
  image_url TEXT NOT NULL,
  caption TEXT,
  source_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (equipment_model_id) REFERENCES equipment_models(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_equipment_images_model ON equipment_images(equipment_model_id, sort_order);

-- Backfill primary OEM raster images into equipment_images (never backfill generic SVGs)
INSERT OR IGNORE INTO equipment_images (id, equipment_model_id, image_url, caption, sort_order)
SELECT
  'img_' || id || '_0',
  id,
  image_url,
  'Primary OEM Product Image',
  0
FROM equipment_models
WHERE image_url IS NOT NULL
  AND image_url != ''
  AND LOWER(image_url) NOT LIKE '%.svg';
