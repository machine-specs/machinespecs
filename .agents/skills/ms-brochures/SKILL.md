---
name: ms-brochures
description: >-
  Brochure & Datasheet Maintainer for MachineSpecs.in. Use when generating or
  updating PDF technical datasheets, syncing brochures to Cloudflare R2, or
  verifying live brochure_r2_url HTTP 200 application/pdf integrity.
---

# Brochure & Datasheet Maintainer (`/ms-brochures`)

Owns PDF datasheet generation, R2 brochure storage, and live PDF verification. Note that public search and category model counts require a non-empty `brochure_r2_url`.

## Owned Files & Scripts
- [scripts/generate-pdf-brochures.ts](file:///c:/Users/pings/Data/Projects/MachineSpecs/scripts/generate-pdf-brochures.ts)
- [scripts/enrichment/upload-assets-to-r2.ts](file:///c:/Users/pings/Data/Projects/MachineSpecs/scripts/enrichment/upload-assets-to-r2.ts)
- [scripts/verify-live.ts](file:///c:/Users/pings/Data/Projects/MachineSpecs/scripts/verify-live.ts)

## Procedure

1. **Identify Missing or Broken Brochures**
   - Check `repair_brochure` tasks in `agent_tasks` and run `bun scripts/verify-live.ts` to catch any non-200 or wrong-MIME URLs on `media.machinespecs.in`.
2. **Generate / Refresh PDFs**
   - Run `bun scripts/generate-pdf-brochures.ts` (for new categories, ensure brand color palette & spec formatter are wired in).
   - Verify generated PDFs under `public/uploads/brochures/<slug>.pdf` are non-empty valid PDFs.
3. **Sync to Cloudflare R2 & D1**
   - Upload to `machinespecs-r2/brochures/<slug>.pdf` via `upload-assets-to-r2.ts` with `application/pdf` and `Cache-Control: public, max-age=31536000, immutable`.
   - Ensure `equipment_models.brochure_r2_url` is set to `https://media.machinespecs.in/brochures/<slug>.pdf`.
4. **Live Verification Gate**
   - Re-run `bun scripts/verify-live.ts` and confirm `0` errors before marking `repair_brochure` tasks `done`.
