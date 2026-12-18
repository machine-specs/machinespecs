import { Database } from "bun:sqlite";

async function verifyLiveAssets() {
  const checkImages = process.argv.includes("--with-images");
  const db = new Database("data/machinespecs-d1.sqlite", { readonly: true });
  const models = db
    .prepare(
      `SELECT m.slug, m.image_url, m.brochure_r2_url, c.name as categoryName
       FROM equipment_models m
       JOIN categories c ON c.id = m.category_id`
    )
    .all() as Array<{
    slug: string;
    image_url: string | null;
    brochure_r2_url: string | null;
    categoryName: string;
  }>;

  console.log(`Checking ${models.length} models across all categories on live production...`);
  let pdfOk = 0;
  let pdfFail = 0;
  let imgOk = 0;
  let imgFail = 0;
  let svgCount = 0;

  const CONCURRENCY = 10;
  let idx = 0;

  async function worker() {
    while (true) {
      const i = idx++;
      if (i >= models.length) return;
      const m = models[i];
      const url = m.brochure_r2_url || "";
      if (!url.startsWith("http")) {
        console.error(`FAILED [NO URL]: ${m.categoryName} -> ${m.slug}`);
        pdfFail++;
      } else {
        try {
          const res = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(10000) });
          const ct = res.headers.get("content-type") || "";
          if (res.ok && ct.includes("pdf")) {
            pdfOk++;
          } else {
            console.error(`FAILED [${res.status} ${ct}]: ${m.categoryName} -> ${url}`);
            pdfFail++;
          }
        } catch (e: any) {
          console.error(`ERROR PDF: ${url} -> ${e.message}`);
          pdfFail++;
        }
      }

      if (m.image_url && m.image_url.toLowerCase().endsWith(".svg")) {
        svgCount++;
      }

      if (checkImages) {
        const imgUrl = m.image_url || "";
        if (!imgUrl || imgUrl.toLowerCase().endsWith(".svg")) {
          console.error(`FAILED IMAGE [MISSING OR SVG]: ${m.slug} -> ${imgUrl}`);
          imgFail++;
        } else if (imgUrl.startsWith("http")) {
          try {
            const res = await fetch(imgUrl, { method: "HEAD", signal: AbortSignal.timeout(10000) });
            const ct = res.headers.get("content-type") || "";
            if (res.ok && ct.startsWith("image/") && !ct.includes("svg")) {
              imgOk++;
            } else {
              console.error(`FAILED IMAGE [${res.status} ${ct}]: ${imgUrl}`);
              imgFail++;
            }
          } catch (e: any) {
            console.error(`ERROR IMAGE: ${imgUrl} -> ${e.message}`);
            imgFail++;
          }
        }
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  db.close();

  console.log(`\n==============================================`);
  console.log(`Live Asset Verification (${models.length} models):`);
  console.log(`  Brochures 200 OK (application/pdf): ${pdfOk} / ${models.length} (errors: ${pdfFail})`);
  console.log(`  Legacy SVG image_url count: ${svgCount}`);
  if (checkImages) {
    console.log(`  OEM Raster Images 200 OK: ${imgOk} / ${models.length} (errors: ${imgFail})`);
  }
  console.log(`==============================================`);

  if (pdfFail > 0 || (checkImages && imgFail > 0)) {
    process.exit(1);
  }
}

verifyLiveAssets();
