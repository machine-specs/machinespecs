import { Database } from "bun:sqlite";

async function verifyAll124LiveBrochures() {
  const db = new Database("data/machinespecs-d1.sqlite");
  const models = db.prepare(`
    SELECT m.slug, m.brochure_r2_url, c.name as categoryName
    FROM equipment_models m
    JOIN categories c ON c.id = m.category_id
  `).all() as any[];

  console.log(`Checking ${models.length} total models across all categories on live production...`);
  let success = 0;
  let failed = 0;

  for (const m of models) {
    const url = m.brochure_r2_url;
    try {
      const res = await fetch(url);
      if (res.ok && res.headers.get("content-type")?.includes("pdf")) {
        success++;
      } else {
        console.error(`FAILED [${res.status}]: ${m.categoryName} -> ${url}`);
        failed++;
      }
    } catch (e: any) {
      console.error(`ERROR: ${url} -> ${e.message}`);
      failed++;
    }
  }

  console.log(`\n==============================================`);
  console.log(`All 124 Production Brochure Test Results:`);
  console.log(`  ✓ 200 OK (application/pdf): ${success} / ${models.length}`);
  console.log(`  ✗ Errors: ${failed}`);
  console.log(`==============================================`);
}

verifyAll124LiveBrochures();
