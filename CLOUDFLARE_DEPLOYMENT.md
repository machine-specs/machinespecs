# MachineSpecs.in — Cloudflare Deployment Guide (D1 + R2)

Production deployment instructions for **MachineSpecs.in** (`machinespecs.in`) on Cloudflare using **Cloudflare D1** (Serverless Edge SQLite) and **Cloudflare R2** (S3-compatible Object Storage for images, brochures, and CAD files).

---

## 1. Cloudflare Resources Setup

### A. Create Cloudflare D1 Database
Run the following via Wrangler CLI:
```bash
wrangler d1 create machinespecs-d1
```
Copy the generated `database_id` into `wrangler.json`:
```json
"d1_databases": [
  {
    "binding": "DB",
    "database_name": "machinespecs-d1",
    "database_id": "<YOUR_D1_DATABASE_UUID>",
    "migrations_table": "d1_migrations",
    "migrations_dir": "migrations"
  }
]
```

### B. Apply Migrations to Remote Cloudflare D1
Execute the SQL migrations to initialize tables and seed data:
```bash
# 1. Apply schema
wrangler d1 migrations apply machinespecs-d1 --remote

# 2. Apply initial Indian industrial benchmark seed dataset
wrangler d1 execute machinespecs-d1 --remote --file=migrations/0002_seed_data.sql
```

### C. Create Cloudflare R2 Storage Bucket
Create the object storage bucket for equipment photos, PDF brochures, and OEM catalogs:
```bash
wrangler r2 bucket create machinespecs-r2
```
In Cloudflare Dashboard > R2 > `machinespecs-r2` > Settings:
- Connect custom domain: `media.machinespecs.in` (or enable R2 Public Bucket URL).

---

## 2. Local Development & Testing

The application includes an embedded native D1 SQLite adapter for local development (`./data/machinespecs-d1.sqlite`) with local filesystem fallback for R2 (`./public/uploads`):

```bash
# Initialize local D1 database with schema & seed
bun run d1:init

# Start development server
bun run dev

# Production build
bun run build

# Start production server
bun run start
```

---

## 3. Cloudflare Deployment

Deploy the Next.js application to Cloudflare Workers:
```bash
wrangler deploy
```

### Domain Configuration:
1. **Primary Domain**: Add `machinespecs.in` under Workers & Pages > Custom Domains.
2. **Media CDN Domain**: Route `media.machinespecs.in` to R2 bucket `machinespecs-r2`.
3. **Future Domain**: When `machinespecs.com` is acquired, add it as a secondary custom domain in Cloudflare with a 301 redirect or duplicate edge mapping.
