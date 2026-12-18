import fs from "fs";
import path from "path";
import { ENRICHED_MODELS } from "./catalog-data";

// Master OEM Product Images downloaded directly from official OEM web portals
const OEM_IMAGE_SOURCES: Record<string, { [key: string]: string }> = {
  "kirloskar-koel": {
    compact: "https://www.kirloskaroilengines.com/documents/d/oil-engines-ltd/genset_-530-x-370-px-",
    mid: "https://www.kirloskaroilengines.com/documents/d/oil-engines-ltd/530-x-370-px-domestic_82-5-160",
    heavy: "https://www.kirloskaroilengines.com/documents/d/oil-engines-ltd/530-x-370-px-domestic_1010-1500",
    hhp: "https://www.kirloskaroilengines.com/documents/d/oil-engines-ltd/805-x-675-px-optiprime_2500",
  },
  "cummins-india": {
    silent: "https://www.cummins.com/sites/default/files/styles/hero_feature/public/2023-11/generator-hero.jpg",
    industrial: "https://www.cummins.com/sites/default/files/styles/large/public/2023-12/kta38-genset.jpg",
    heavy: "https://www.cummins.com/sites/default/files/styles/large/public/2023-12/hsk78-generator.jpg",
  },
  "mahindra-powerol": {
    compact: "https://www.mahindrapowerol.com/images/gensets/lkva.png",
    mid: "https://www.mahindrapowerol.com/images/gensets/125-kva.png",
    heavy: "https://www.mahindrapowerol.com/images/gensets/1010kva-leftview.png",
  },
  "ashok-leyland": {
    standard: "https://www.ashokleyland.com/backend/wp-content/uploads/2024/06/Leypower-Gensets.jpg",
  },
  "tmtl-eicher": {
    "15": "https://tmtl.in/eicherengines/silent-gensets/img/thumb/s-g-10-15-kva-new.png",
    "25": "https://tmtl.in/eicherengines/silent-gensets/img/thumb/s-g-20-25-kva.png",
    "62.5": "https://tmtl.in/eicherengines/silent-gensets/img/thumb/silent-gensets-62-5-kva.webp",
    "125": "https://tmtl.in/eicherengines/silent-gensets/img/thumb/silent-gensets-82-125-kva.png",
  },
  "baudouin-india": {
    powerkit: "https://baudouin.com/wp-content/uploads/2023/10/moteurs-baudouin-powergen-solutions-powerkit-diesel-engines.jpg",
    gas: "https://baudouin.com/wp-content/uploads/2023/10/moteurs-baudouin-powergen-solutions-lean-burn-gas-engines.jpg",
  },
};

// Master OEM Brochure PDFs
const OEM_BROCHURE_SOURCES: Record<string, { [key: string]: string }> = {
  "kirloskar-koel": {
    all: "https://5.imimg.com/data5/SELLER/Doc/2023/11/360781328/OQ/PA/JH/20412648/10-kva-kirloskar-igreen-diesel-generator.pdf",
  },
  "cummins-india": {
    small: "https://www.cummins.com/sites/default/files/2023-09/india-spec-sheets/75-20-kVA-spec-sheet-india.pdf",
    mid: "https://www.cummins.com/sites/default/files/2023-09/india-spec-sheets/50-58-5-kVA-spec-sheet-india.pdf",
    commercial: "https://www.cummins.com/sites/default/files/2023-05/250%20kVA_L8.9_Specsheet_Rev-4.pdf",
    heavy: "https://www.cummins.com/sites/default/files/india/Gen%20Set%20Specifications/KTAA19-500-kVA.pdf",
  },
  "mahindra-powerol": {
    standard: "https://www.mahindrapowerol.com/pdf/PowerolProductbrochure-10kVA-200kVA.PDF",
    heavy: "https://www.mahindrapowerol.com/pdf/10-650kva.pdf",
  },
  "ashok-leyland": {
    all: "https://5.imimg.com/data5/KX/XW/ES/SELLER-7461899/semi-automatic-dg-sets.pdf",
  },
  "tmtl-eicher": {
    all: "https://5.imimg.com/data5/XD/UF/AB/SELLER-12306639/eicher-generator.pdf",
  },
  "baudouin-india": {
    "250": "https://baudouin.com/wp-content/uploads/2021/04/10403_4M06_Spec_Sheet_revC_-2.pdf",
    "320": "https://baudouin.com/wp-content/uploads/2021/05/10403_6M16_Spec_Sheet_revC_.pdf",
    "500": "https://baudouin.com/wp-content/uploads/2023/10/12M26_10403D_PK.S.308.EN_.06.22.pdf",
  },
};

function getModelOemImageUrl(brandSlug: string, rating: number): string {
  if (brandSlug === "kirloskar-koel") {
    if (rating <= 40) return OEM_IMAGE_SOURCES["kirloskar-koel"].compact;
    if (rating <= 160) return OEM_IMAGE_SOURCES["kirloskar-koel"].mid;
    if (rating <= 320) return OEM_IMAGE_SOURCES["kirloskar-koel"].heavy;
    return OEM_IMAGE_SOURCES["kirloskar-koel"].hhp;
  }
  if (brandSlug === "cummins-india") {
    if (rating <= 82.5) return OEM_IMAGE_SOURCES["cummins-india"].silent;
    if (rating <= 250) return OEM_IMAGE_SOURCES["cummins-india"].industrial;
    return OEM_IMAGE_SOURCES["cummins-india"].heavy;
  }
  if (brandSlug === "mahindra-powerol") {
    if (rating <= 40) return OEM_IMAGE_SOURCES["mahindra-powerol"].compact;
    if (rating <= 125) return OEM_IMAGE_SOURCES["mahindra-powerol"].mid;
    return OEM_IMAGE_SOURCES["mahindra-powerol"].heavy;
  }
  if (brandSlug === "ashok-leyland") {
    return OEM_IMAGE_SOURCES["ashok-leyland"].standard;
  }
  if (brandSlug === "tmtl-eicher") {
    if (rating <= 15) return OEM_IMAGE_SOURCES["tmtl-eicher"]["15"];
    if (rating <= 25) return OEM_IMAGE_SOURCES["tmtl-eicher"]["25"];
    if (rating <= 62.5) return OEM_IMAGE_SOURCES["tmtl-eicher"]["62.5"];
    return OEM_IMAGE_SOURCES["tmtl-eicher"]["125"];
  }
  if (brandSlug === "baudouin-india") {
    return OEM_IMAGE_SOURCES["baudouin-india"].powerkit;
  }
  return "";
}

function getModelOemBrochureUrl(brandSlug: string, rating: number): string {
  if (brandSlug === "kirloskar-koel") {
    return OEM_BROCHURE_SOURCES["kirloskar-koel"].all;
  }
  if (brandSlug === "cummins-india") {
    if (rating <= 20) return OEM_BROCHURE_SOURCES["cummins-india"].small;
    if (rating <= 82.5) return OEM_BROCHURE_SOURCES["cummins-india"].mid;
    if (rating <= 250) return OEM_BROCHURE_SOURCES["cummins-india"].commercial;
    return OEM_BROCHURE_SOURCES["cummins-india"].heavy;
  }
  if (brandSlug === "mahindra-powerol") {
    if (rating <= 125) return OEM_BROCHURE_SOURCES["mahindra-powerol"].standard;
    return OEM_BROCHURE_SOURCES["mahindra-powerol"].heavy;
  }
  if (brandSlug === "ashok-leyland") {
    return OEM_BROCHURE_SOURCES["ashok-leyland"].all;
  }
  if (brandSlug === "tmtl-eicher") {
    return OEM_BROCHURE_SOURCES["tmtl-eicher"].all;
  }
  if (brandSlug === "baudouin-india") {
    if (rating <= 250) return OEM_BROCHURE_SOURCES["baudouin-india"]["250"];
    if (rating <= 320) return OEM_BROCHURE_SOURCES["baudouin-india"]["320"];
    return OEM_BROCHURE_SOURCES["baudouin-india"]["500"];
  }
  return "";
}

async function fetchWithRetry(url: string, retries = 3): Promise<Buffer> {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        },
      });
      if (res.ok) {
        return Buffer.from(await res.arrayBuffer());
      }
    } catch (e: any) {
      if (i === retries - 1) throw e;
    }
  }
  throw new Error(`Failed to fetch ${url}`);
}

export async function downloadAllOemAssets() {
  console.log("==================================================");
  console.log("Downloading Official OEM Images & Brochures");
  console.log("==================================================");

  const cacheDir = path.join(process.cwd(), "data", "asset_cache");
  if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir, { recursive: true });

  const brochuresDir = path.join(process.cwd(), "public", "uploads", "brochures");
  if (!fs.existsSync(brochuresDir)) fs.mkdirSync(brochuresDir, { recursive: true });

  // 1. Cache Master OEM Images
  console.log("\n[1/3] Downloading Master OEM Product Photos...");
  const imageBuffers = new Map<string, { buffer: Buffer; ext: string }>();

  for (const [brandSlug, urlsObj] of Object.entries(OEM_IMAGE_SOURCES)) {
    for (const [key, url] of Object.entries(urlsObj)) {
      const cacheKey = `${brandSlug}_${key}`;
      let ext = ".png";
      if (url.includes(".jpg") || url.includes(".jpeg")) ext = ".jpg";
      else if (url.includes(".webp")) ext = ".webp";

      const cacheFilePath = path.join(cacheDir, `${cacheKey}${ext}`);
      if (fs.existsSync(cacheFilePath)) {
        imageBuffers.set(url, { buffer: fs.readFileSync(cacheFilePath), ext });
        console.log(`  ✓ Cached image: ${brandSlug} [${key}]`);
      } else {
        try {
          console.log(`  ↓ Fetching image: ${brandSlug} [${key}] -> ${url}`);
          const buf = await fetchWithRetry(url);
          fs.writeFileSync(cacheFilePath, buf);
          imageBuffers.set(url, { buffer: buf, ext });
          console.log(`  ✓ Saved image: ${brandSlug} [${key}] (${(buf.length / 1024).toFixed(1)} KB)`);
        } catch (err: any) {
          console.error(`  ✗ Error fetching ${url}:`, err.message);
        }
      }
    }
  }

  // 2. Cache Master OEM Brochures
  console.log("\n[2/3] Downloading Master OEM Brochure PDFs...");
  const brochureBuffers = new Map<string, Buffer>();

  for (const [brandSlug, urlsObj] of Object.entries(OEM_BROCHURE_SOURCES)) {
    for (const [key, url] of Object.entries(urlsObj)) {
      const cacheKey = `brochure_${brandSlug}_${key}.pdf`;
      const cacheFilePath = path.join(cacheDir, cacheKey);

      if (fs.existsSync(cacheFilePath)) {
        brochureBuffers.set(url, fs.readFileSync(cacheFilePath));
        console.log(`  ✓ Cached brochure: ${brandSlug} [${key}]`);
      } else {
        try {
          console.log(`  ↓ Fetching brochure: ${brandSlug} [${key}] -> ${url}`);
          const buf = await fetchWithRetry(url);
          fs.writeFileSync(cacheFilePath, buf);
          brochureBuffers.set(url, buf);
          console.log(`  ✓ Saved brochure: ${brandSlug} [${key}] (${(buf.length / 1024).toFixed(1)} KB)`);
        } catch (err: any) {
          console.error(`  ✗ Error fetching brochure ${url}:`, err.message);
        }
      }
    }
  }

  // 3. Save Actual Files for each Product Model
  console.log("\n[3/3] Associating Actual OEM Images & Brochures per Model...");
  let imageCount = 0;
  let brochureCount = 0;

  for (const model of ENRICHED_MODELS) {
    const brandDir = path.join(process.cwd(), "public", "uploads", "generators", model.brandSlug);
    if (!fs.existsSync(brandDir)) fs.mkdirSync(brandDir, { recursive: true });

    // OEM Image
    const oemImgUrl = getModelOemImageUrl(model.brandSlug, model.primaryRatingValue);
    const imgData = imageBuffers.get(oemImgUrl);
    if (imgData) {
      const destImagePath = path.join(brandDir, `${model.slug}${imgData.ext}`);
      fs.writeFileSync(destImagePath, imgData.buffer);

      // Clean up legacy svg if it exists
      const legacySvgPath = path.join(brandDir, `${model.slug}.svg`);
      if (fs.existsSync(legacySvgPath)) {
        fs.unlinkSync(legacySvgPath);
      }
      imageCount++;
    }

    // OEM Brochure
    const oemBrochureUrl = getModelOemBrochureUrl(model.brandSlug, model.primaryRatingValue);
    const brochureBuf = brochureBuffers.get(oemBrochureUrl);
    if (brochureBuf) {
      const destBrochurePath = path.join(brochuresDir, `${model.slug}.pdf`);
      fs.writeFileSync(destBrochurePath, brochureBuf);
      brochureCount++;
    }
  }

  console.log("\n==================================================");
  console.log(`Asset Download & Association Summary:`);
  console.log(`  ✓ Real OEM Images populated: ${imageCount} / ${ENRICHED_MODELS.length}`);
  console.log(`  ✓ Official OEM Brochures populated: ${brochureCount} / ${ENRICHED_MODELS.length}`);
  console.log("==================================================");
}

if (import.meta.main) {
  downloadAllOemAssets().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
