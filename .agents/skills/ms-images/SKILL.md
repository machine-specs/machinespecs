---
name: ms-images
description: >-
  Product Image Specialist for MachineSpecs.in. Use when downloading OEM
  product photos, generating clean fallback imagery, uploading images to
  Cloudflare R2 (media.machinespecs.in), or repairing missing image_url fields.
---

# Product Image Specialist (`/ms-images`)

Owns visual asset sourcing, optimization, R2 upload, and `equipment_models.image_url` health.

## Owned Files & Scripts
- [scripts/enrichment/download-oem-assets.ts](file:///c:/Users/pings/Data/Projects/MachineSpecs/scripts/enrichment/download-oem-assets.ts)
- [scripts/enrichment/download-oem-catalog-images.ts](file:///c:/Users/pings/Data/Projects/MachineSpecs/scripts/enrichment/download-oem-catalog-images.ts)
- [scripts/enrichment/image-generator.ts](file:///c:/Users/pings/Data/Projects/MachineSpecs/scripts/enrichment/image-generator.ts)
- [scripts/enrichment/upload-assets-to-r2.ts](file:///c:/Users/pings/Data/Projects/MachineSpecs/scripts/enrichment/upload-assets-to-r2.ts)
- `public/uploads/` & R2 bucket `machinespecs-r2` (`media.machinespecs.in`)

## Procedure

1. **Audit Missing/Broken Images**
   - Query `equipment_models` where `image_url IS NULL OR image_url = ''` or inspect `repair_image` tasks in `agent_tasks`.
2. **Acquire or Generate Clean Assets**
   - Prefer official OEM product images (`download-oem-catalog-images.ts`) or clean technical SVG/PNG renders (`generate-*-svgs.ts` / `image-generator.ts`) when OEM images are unavailable or hotlink-blocked.
   - Store under `public/uploads/<category-or-brand>/<slug>.<ext>` using compact web-friendly formats (`.webp`, `.png`, `.svg`).
3. **Upload to R2 with Immutable Caching**
   - Dry-run first: `bun scripts/enrichment/upload-assets-to-r2.ts --dry-run`
   - Upload only changed/new assets (`--limit=...`) to keep R2 Class A ops well inside the 1M/month free tier, with `Cache-Control: public, max-age=31536000, immutable`.
4. **Update D1 & Verify**
   - Ensure `image_url` points to `https://media.machinespecs.in/...` (or `/uploads/...` normalized by `getR2AssetUrl`).
   - Verify HTTP `200` and valid `image/*` content-type, then mark `repair_image` tasks `done`.
