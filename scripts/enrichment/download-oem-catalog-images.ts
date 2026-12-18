import fs from "fs";
import path from "path";
import {
  COMPRESSOR_MODELS,
  AGRI_MODELS,
  SOLAR_MODELS,
  FOOD_MODELS,
} from "../../src/lib/enrichment/category-registry";
import { EquipmentModelInput } from "../../src/lib/enrichment/types";

interface ImageSpec {
  cacheKey: string;
  url: string;
}

/**
 * Official OEM product image URLs sourced directly from manufacturer websites.
 * Third-party marketplaces/dealers are never used.
 */
function resolveOemImageSpec(model: EquipmentModelInput): ImageSpec | null {
  const { brandSlug, slug, primaryRatingValue: rating } = model;

  // =========================================================
  // 1. INDUSTRIAL AIR COMPRESSORS
  // =========================================================
  if (brandSlug === "elgi-equipments") {
    return {
      cacheKey: "elgi_eg_series",
      url: "https://www.elgi.com/in/wp-content/uploads/2019/08/EG-Series-75-Category-Images.png",
    };
  }
  if (brandSlug === "atlas-copco-india") {
    if (rating <= 95) {
      return {
        cacheKey: "atlascopco_ga11_15",
        url: "https://atlascopco.scene7.com/is/image/atlascopco/G7+VSD+FF_TM_ghost+R_out?$landscape800$",
      };
    }
    if (rating <= 180) {
      return {
        cacheKey: "atlascopco_ga18_26",
        url: "https://atlascopco.scene7.com/is/image/atlascopco/G26VSDFF_ghost_R_out_v01_in",
      };
    }
    if (rating <= 310) {
      return {
        cacheKey: "atlascopco_ga30_45",
        url: "https://atlascopco.scene7.com/is/image/atlascopco/GA37VSD_pack+R",
      };
    }
    if (rating <= 380) {
      return {
        cacheKey: "atlascopco_ga55",
        url: "https://www.atlascopco.com/content/dam/atlas-copco/local-countries/united-kingdom/images/GA%2055%20VSD+%20launch.jpg/jcr:content/renditions/cq5dam.web.1200.628.jpeg",
      };
    }
    return {
      cacheKey: "atlascopco_ga75",
      url: "https://atlascopco.scene7.com/is/image/atlascopco/2995-GA75%2B_Horiz_v01?$landscape800$",
    };
  }
  if (brandSlug === "ingersoll-rand-india") {
    if (rating <= 120) {
      return {
        cacheKey: "ir_r11_18",
        url: "https://azure-na-images.contentstack.com/v3/assets/blta3c1d56420975795/blt540e87852d4f00cd/688f5be34bfd684be66f7cea/IRP-Product-Photo-RSe-11i-3.png",
      };
    }
    if (rating <= 150) {
      return {
        cacheKey: "ir_r22",
        url: "https://azure-na-images.contentstack.com/v3/assets/blta3c1d56420975795/blt5c8e4f900b9baca8/688f59cdf3ad2705cc686a8f/IRP-Product-Photo-RSe-22i-1.png",
      };
    }
    if (rating <= 250) {
      return {
        cacheKey: "ir_r30_37",
        url: "https://azure-na-images.contentstack.com/v3/assets/blta3c1d56420975795/blte9b493399cd61302/69612b8bbf93f0811cb6a2e4/ML30-37_kW.jpg",
      };
    }
    return {
      cacheKey: "ir_r45_75",
      url: "https://azure-na-images.contentstack.com/v3/assets/blta3c1d56420975795/blt06f82e63db6f1d24/67b7160adec8ae69ca16c4e4/IRP-Product-Photo-Exterior-right-ng-r-series-45-75-kw.jpg",
    };
  }
  if (brandSlug === "kaeser-compressors") {
    if (slug.includes("sk22") || slug.includes("sk25")) {
      return {
        cacheKey: "kaeser_sk",
        url: "https://d15gaovuyz6h3b.cloudfront.net/image/204664918567/image_7cr40c61tt51n2n365ekd8ja19/-FJPEG-S520x293",
      };
    }
    return {
      cacheKey: "kaeser_ask",
      url: "https://d15gaovuyz6h3b.cloudfront.net/image/204664918567/image_i6tvjqk0nt68n87i627qc6a93g/-FJPEG-S520x293",
    };
  }
  if (brandSlug === "chicago-pneumatic") {
    if (slug.includes("cpb")) {
      return {
        cacheKey: "cp_cpb",
        url: "https://compressors.cp.com/content/dam/brands/Chicago%20Pneumatic/compressors/webpics-cp/products/CPA_20_500.jpg/jcr:content/renditions/cq5dam.web.1200.628.jpeg",
      };
    }
    return {
      cacheKey: "cp_cpc",
      url: "https://compressors.cp.com/content/dam/brands/Chicago%20Pneumatic/CP%20Stationary%20Compressors/1/cpc-g-40-60---cpd-g-75-100---cpe-100-150-(new-controller)/CP_CPC40_ghost_out_13.jpg/jcr:content/renditions/cq5dam.web.1200.628.jpeg",
    };
  }

  // =========================================================
  // 2. SOLAR INVERTERS
  // =========================================================
  if (brandSlug === "sungrow-power") {
    if (rating <= 20) {
      return {
        cacheKey: "sungrow_rt",
        url: "https://official-oversears-file.sungrowpower.com/page-assets/17551432-bf02-48a3-836c-1d562bb93336.png",
      };
    }
    if (rating <= 50) {
      return {
        cacheKey: "sungrow_cx_p2",
        url: "https://official-oversears-file.sungrowpower.com/page-assets/132c74fb-88bd-4568-aeb5-ff7ef0355944.png",
      };
    }
    if (rating <= 110) {
      return {
        cacheKey: "sungrow_110cx",
        url: "https://official-oversears-file.sungrowpower.com/page-assets/b813bb48-9277-4402-a889-cf3b96d32371.png",
      };
    }
    return {
      cacheKey: "sungrow_350hx",
      url: "https://official-oversears-file.sungrowpower.com/page-assets/011bc93f-5538-4aa2-90f1-59b50dde95f2.png",
    };
  }
  if (brandSlug === "growatt-solar") {
    if (rating <= 5) {
      return {
        cacheKey: "growatt_min",
        url: "https://en.growatt.com/upload/image/20220822/05fbc493bb1242174e9befe8fd34ac16.png",
      };
    }
    if (rating <= 10) {
      return {
        cacheKey: "growatt_mod",
        url: "https://en.growatt.com/upload/image/20220822/42ab9e2fc8cb9aab5f32c0aafd6f0644.png",
      };
    }
    if (rating <= 20) {
      return {
        cacheKey: "growatt_mid20",
        url: "https://en.growatt.com/upload/image/MID+17~22KTL3-X.png",
      };
    }
    if (rating <= 30) {
      return {
        cacheKey: "growatt_mid30",
        url: "https://en.growatt.com/upload/image/MID+30-50KTL3-X2.png",
      };
    }
    if (rating <= 80) {
      return {
        cacheKey: "growatt_max80",
        url: "https://en.growatt.com/upload/image/20220923/a407d12fb994e5f92ef7483af1300290.png",
      };
    }
    return {
      cacheKey: "growatt_max125",
      url: "https://en.growatt.com/upload/image/20230519/fb6764031407454bb663a9949fa623be.png",
    };
  }
  if (brandSlug === "huawei-fusionsolar") {
    if (rating <= 10) {
      return {
        cacheKey: "huawei_5_10ktl",
        url: "https://solar.huawei.com/dam/asset/view/34db7258380d4305a8c07a868865f565.png",
      };
    }
    if (rating <= 20) {
      return {
        cacheKey: "huawei_20ktl",
        url: "https://solar.huawei.com/dam/asset/view/94805793bff44d6dbde82cb33d0b00f0.png",
      };
    }
    if (rating <= 50) {
      return {
        cacheKey: "huawei_30_50ktl",
        url: "https://solar.huawei.com/dam/asset/view/2740eb9aabec4062827fc5a536656ca3.png",
      };
    }
    return {
      cacheKey: "huawei_100_330ktl",
      url: "https://solar.huawei.com/dam/asset/view/463f272bd4cb443d8b15b173059eeb75.png",
    };
  }
  if (brandSlug === "solis-inverters") {
    if (rating <= 5) {
      return {
        cacheKey: "solis_1p5k",
        url: "https://cmsdata.solisinverters.com/upload/2024-06-21/2024-06-21-190524_1718967924483.png",
      };
    }
    if (rating <= 20) {
      return {
        cacheKey: "solis_3p10_20k",
        url: "https://cmsdata.solisinverters.com/uploads/image/20221228/OjLHr0O1iaKgejzbfViRBi5CS0bhdEWM4InjjKmi.png",
      };
    }
    if (rating <= 30) {
      return {
        cacheKey: "solis_3p30k",
        url: "https://cmsdata.solisinverters.com/upload/2025-09-27/1758961630761_4c7bda9d-8e65-4582-859f-1d4f3dc0987f.png",
      };
    }
    if (rating <= 50) {
      return {
        cacheKey: "solis_50k",
        url: "https://cmsdata.solisinverters.com/uploads/image/20220610/NPh9bUZ6UL2wjmBwra13ynAeeHvIRLjRQ4G5njY8.png",
      };
    }
    if (rating <= 80) {
      return {
        cacheKey: "solis_80k",
        url: "https://cmsdata.solisinverters.com/uploads/image/20230304/tnioCogaquzFFLS6T7K2wCdAF34X1fzd80Sw5DBI.png",
      };
    }
    return {
      cacheKey: "solis_110k",
      url: "https://cmsdata.solisinverters.com/upload/2024-04-10/2024-04-10-160240_1712736160542.png",
    };
  }
  if (brandSlug === "goodwe-solar") {
    if (rating <= 5) {
      return {
        cacheKey: "goodwe_dns",
        url: "https://emea.goodwe.com/Public/Uploads/uploadfile5/images/20230209/12-2.png",
      };
    }
    if (rating <= 20) {
      return {
        cacheKey: "goodwe_sdt",
        url: "https://emea.goodwe.com/Public/Uploads/uploadfile5/images/20211227/13-2.png",
      };
    }
    if (rating <= 50) {
      return {
        cacheKey: "goodwe_mt",
        url: "https://emea.goodwe.com/Public/Uploads/uploadfile5/images/20230209/25-1.png",
      };
    }
    return {
      cacheKey: "goodwe_ht",
      url: "https://emea.goodwe.com/Public/Uploads/uploadfile5/images/20211229/chanpinbianhao-1-557.png",
    };
  }
  if (brandSlug === "havells-solar") {
    if (rating <= 5) {
      return {
        cacheKey: "havells_5k",
        url: "https://havells.com/media/catalog/product/s/s/sssslr0239_base_1.jpg?quality=100&bg-color=255,255,255&fit=bounds&height=600&width=600&canvas=600:600",
      };
    }
    if (rating <= 10) {
      return {
        cacheKey: "havells_10k",
        url: "https://havells.com/media/catalog/product/s/s/sssslr0196_main_1.jpg?quality=100&bg-color=255,255,255&fit=bounds&height=600&width=600&canvas=600:600",
      };
    }
    return {
      cacheKey: "havells_3p",
      url: "https://havells.com/media/catalog/product/s/s/sssslr0194_main.jpg?quality=100&bg-color=255,255,255&fit=bounds&height=600&width=600&canvas=600:600",
    };
  }

  // =========================================================
  // 3. AGRICULTURAL MACHINERY (TRACTORS)
  // =========================================================
  if (brandSlug === "mahindra-tractors") {
    if (slug.includes("275")) {
      return {
        cacheKey: "mahindra_275",
        url: "https://www.mahindratractor.com/sites/default/files/2023-08/275-DI-SP-PLUS.png",
      };
    }
    if (slug.includes("475")) {
      return {
        cacheKey: "mahindra_475",
        url: "https://www.mahindratractor.com/sites/default/files/2026-11/Yuvo%20Tech%20%2B%20475%20V1%20with%20mBULL%20logo_1.png",
      };
    }
    if (slug.includes("575")) {
      return {
        cacheKey: "mahindra_575",
        url: "https://www.mahindratractor.com/sites/default/files/2025-10/homepage-upper-table-575-di.png",
      };
    }
    if (slug.includes("585")) {
      return {
        cacheKey: "mahindra_585",
        url: "https://www.mahindratractor.com/sites/default/files/2025-10/homepage-upper-table-585-di.png",
      };
    }
    if (slug.includes("605")) {
      return {
        cacheKey: "mahindra_605",
        url: "https://www.mahindratractor.com/sites/default/files/2023-08/605-DI-i-Arjun-Novo_7.png",
      };
    }
    return {
      cacheKey: "mahindra_oja_3140",
      url: "https://www.mahindratractor.com/sites/default/files/2024-05/K2_SU_3140.webp",
    };
  }
  if (brandSlug === "swaraj-tractors") {
    if (slug.includes("735")) {
      return {
        cacheKey: "swaraj_735",
        url: "https://www.swarajtractors.com/sites/default/files/images/615x473px-735FE.png",
      };
    }
    if (slug.includes("744")) {
      return {
        cacheKey: "swaraj_744",
        url: "https://www.swarajtractors.com/sites/default/files/images/swaraj_744FE_615x473px_191023.png",
      };
    }
    if (slug.includes("855")) {
      return {
        cacheKey: "swaraj_855",
        url: "https://www.swarajtractors.com/sites/default/files/images/Swaraj_855%20FE_615x473px_010923.png",
      };
    }
    if (slug.includes("963")) {
      return {
        cacheKey: "swaraj_963",
        url: "https://www.swarajtractors.com/sites/default/files/images/963-FE-633x512px-290526.png",
      };
    }
    return {
      cacheKey: "swaraj_target_630",
      url: "https://www.swarajtractors.com/sites/default/files/images/Swaraj_Target_630_269x274.png",
    };
  }
  if (brandSlug === "john-deere-india") {
    if (slug.includes("3028")) {
      return {
        cacheKey: "jd_3028en",
        url: "https://johndeere.widen.net/content/dxdujnozb6/webp/3028en-front-left.webp?crop=true&w=800&h=600&keep=c",
      };
    }
    if (slug.includes("5105")) {
      return {
        cacheKey: "jd_5105",
        url: "https://johndeere.widen.net/content/7kuzxu3pjm/webp/5105d-4wd-gearpro-front-left.webp?crop=true&w=800&h=600&keep=c",
      };
    }
    if (slug.includes("5050")) {
      return {
        cacheKey: "jd_5050d",
        url: "https://johndeere.widen.net/content/peiho7pvcw/webp/5050d-gearpro-front-left.webp?crop=true&w=800&h=600&keep=c",
      };
    }
    if (slug.includes("5310")) {
      return {
        cacheKey: "jd_5310",
        url: "https://johndeere.widen.net/content/aqxezqm10n/webp/5310-powertech-front-left.webp?crop=true&w=800&h=600&keep=c",
      };
    }
    return {
      cacheKey: "jd_5405",
      url: "https://www.deere.co.in/resource/image/2035870/landscape_ratio2x1/1600/800/7c75863f0ced5d7d2feb0bb4b7a4ef22/EEF8CED23D07F4362FF634496C458B92/john-deere-5405-tractor-blog-png.webp",
    };
  }
  if (brandSlug === "sonalika-tractors") {
    if (slug.includes("di-35")) {
      return {
        cacheKey: "sonalika_di35",
        url: "https://www.sonalika.com/media/product-thumbnail/di-35-16744550-1682754259.webp",
      };
    }
    if (slug.includes("745")) {
      return {
        cacheKey: "sonalika_745",
        url: "https://www.sonalika.com/media/product-thumbnail/tg-di-745-iii-2wd_360x279-1750830694.webp",
      };
    }
    if (slug.includes("750")) {
      return {
        cacheKey: "sonalika_750",
        url: "https://www.sonalika.com/media/product-thumbnail/dlx-750-iii-tp-1691405749.webp",
      };
    }
    if (slug.includes("tiger-55")) {
      return {
        cacheKey: "sonalika_tiger55",
        url: "https://www.sonalika.com/media/product-thumbnail/tg-55-iii-2wd_360x279-1785563142.png",
      };
    }
    return {
      cacheKey: "sonalika_wt60",
      url: "https://www.sonalika.com/media/product-thumbnail/dlx-60-tp-4wd_360x279-1785562015.png",
    };
  }
  if (brandSlug === "massey-ferguson-india") {
    if (slug.includes("1035")) {
      return {
        cacheKey: "mf_1035",
        url: "https://masseyfergusonindia.com/massey-ferguson/banner1/MF-1035-DI-Mahashakti.jpg",
      };
    }
    if (slug.includes("241")) {
      return {
        cacheKey: "mf_241",
        url: "https://masseyfergusonindia.com/massey-ferguson/banner1/MF-241-DYNATRACK.jpg",
      };
    }
    if (slug.includes("245")) {
      return {
        cacheKey: "mf_245",
        url: "https://masseyfergusonindia.com/massey-ferguson/banner1/MF-245-DI-46-HP.jpg",
      };
    }
    if (slug.includes("246")) {
      return {
        cacheKey: "mf_246",
        url: "https://masseyfergusonindia.com/massey-ferguson/banner1/MF-246-DYNATRACK.jpg",
      };
    }
    return {
      cacheKey: "mf_9500",
      url: "https://masseyfergusonindia.com/massey-ferguson/banner1/MF-9500-E.jpg",
    };
  }
  if (brandSlug === "farmtrac-tractors") {
    if (slug.includes("atom-26")) {
      return {
        cacheKey: "farmtrac_atom26",
        url: "https://corpapi.escortskubota.com/images/farmtrac/atom/atom26.png",
      };
    }
    if (slug.includes("45-classic")) {
      return {
        cacheKey: "farmtrac_45",
        url: "https://corpapi.escortskubota.com/images/farmtrac/classic/classic45-single.png",
      };
    }
    if (slug.includes("6055")) {
      return {
        cacheKey: "farmtrac_6055",
        url: "https://corpapi.escortskubota.com/images/powerMax/powermaxx-6055-01.webp",
      };
    }
    return {
      cacheKey: "farmtrac_60",
      url: "https://corpapi.escortskubota.com/images/farmtrac/classic/classic60-single.png",
    };
  }
  if (brandSlug === "powertrac-tractors") {
    if (slug.includes("434")) {
      return {
        cacheKey: "powertrac_434",
        url: "https://corpapi.escortskubota.com/images/powertrac/sku/ds/434Plus/434plusright.webp",
      };
    }
    if (slug.includes("439")) {
      return {
        cacheKey: "powertrac_439",
        url: "https://corpapi.escortskubota.com/images/powertrac/sku/ds/439Plus/439plusright.webp",
      };
    }
    if (slug.includes("euro-50")) {
      return {
        cacheKey: "powertrac_euro50",
        url: "https://corpapi.escortskubota.com/images/powertrac/sku/euro-next/euro50next-4wd/1.webp",
      };
    }
    return {
      cacheKey: "powertrac_euro60",
      url: "https://corpapi.escortskubota.com/images/powertrac/sku/euro-next/euro60next-plus/1.webp",
    };
  }
  if (brandSlug === "new-holland-india") {
    if (slug.includes("3230")) {
      return {
        cacheKey: "nh_3230",
        url: "https://cnhi-p-001-delivery.sitecorecontenthub.cloud/api/public/content/9b3a67dd9da046cea52f23ddd4680caf?v=1f827183",
      };
    }
    if (slug.includes("3600")) {
      return {
        cacheKey: "nh_3600",
        url: "https://cnhi-p-001-delivery.sitecorecontenthub.cloud/api/public/content/5d610fe415454be5b3ba6c61123e5a83?v=d93593e2",
      };
    }
    if (slug.includes("3630")) {
      return {
        cacheKey: "nh_3630",
        url: "https://cnhi-p-001-delivery.sitecorecontenthub.cloud/api/public/content/ebe5f292908b4157bae127fd889df180?v=2ea61cbe",
      };
    }
    return {
      cacheKey: "nh_5620",
      url: "https://cnhi-p-001-delivery.sitecorecontenthub.cloud/api/public/content/2bb9b46ff8334ed3b7a69c2dcf1e4d33?v=67302f59",
    };
  }
  if (brandSlug === "eicher-tractors") {
    if (slug.includes("242")) {
      return {
        cacheKey: "eicher_242",
        url: "https://eichertractors.in/eichertractors/banner/eicher-tractor-242.webp",
      };
    }
    if (slug.includes("380")) {
      return {
        cacheKey: "eicher_380",
        url: "https://eichertractors.in/eichertractors/banner/eicher-tractor-380.webp",
      };
    }
    if (slug.includes("485")) {
      return {
        cacheKey: "eicher_485",
        url: "https://eichertractors.in/eichertractors/banner/eicher-tractor-485.webp",
      };
    }
    return {
      cacheKey: "eicher_551",
      url: "https://eichertractors.in/eichertractors/banner/eicher-tractor-551.webp",
    };
  }

  // =========================================================
  // 4. COMMERCIAL FOOD PROCESSING
  // =========================================================
  if (brandSlug === "jas-enterprise") {
    if (rating <= 7.5) {
      return {
        cacheKey: "jas_impact",
        url: "https://www.jasenterprise.com/images/impact-pulverizer.jpg",
      };
    }
    if (rating <= 15) {
      return {
        cacheKey: "jas_mill",
        url: "https://www.jasenterprise.com/images/pulverizing-mill.jpg",
      };
    }
    return {
      cacheKey: "jas_autofeed",
      url: "https://www.jasenterprise.com/images/auto-feed-pulverizer-machne.jpg",
    };
  }
  if (brandSlug === "butler-food-service") {
    if (slug.includes("pm-20")) {
      return {
        cacheKey: "butler_pm20",
        url: "https://trufrost.com/assets/2019/06/pm-20.jpg",
      };
    }
    if (slug.includes("pm-30")) {
      return {
        cacheKey: "butler_pm40",
        url: "https://trufrost.com/assets/2019/06/pm-40.jpg",
      };
    }
    if (rating <= 5) {
      return {
        cacheKey: "butler_sm20",
        url: "https://trufrost.com/assets/SM-20T_Web.png",
      };
    }
    return {
      cacheKey: "butler_sm45",
      url: "https://trufrost.com/assets/sm-45t-570x760.jpg",
    };
  }
  if (brandSlug === "hobart-india") {
    if (slug.includes("hl200")) {
      return {
        cacheKey: "hobart_hl200",
        url: "https://www.hobartcorp.com/sites/default/files/styles/max_height_550/public/webdam-assets/Mixer%20HL200%20Plus%20qr%20.png",
      };
    }
    if (slug.includes("hl400")) {
      return {
        cacheKey: "hobart_hl400",
        url: "https://www.hobartcorp.com/sites/default/files/styles/max_310_x_310/public/webdam-assets/Mixer%20HL400%20Plus%20qr%20.png",
      };
    }
    if (slug.includes("hl600")) {
      return {
        cacheKey: "hobart_hl600",
        url: "https://cdn2.webdamdb.com/1280_cbnmyVNkPjn01QKU.png",
      };
    }
    if (slug.includes("hl800")) {
      return {
        cacheKey: "hobart_hl800",
        url: "https://www.hobartcorp.com/sites/default/files/styles/max_310_x_310/public/webdam-assets/Mixer%20HL800%20Plus%20qr%20.png",
      };
    }
    if (slug.includes("hl1400")) {
      return {
        cacheKey: "hobart_hl1400",
        url: "https://www.hobartcorp.com/sites/default/files/styles/max_310_x_310/public/webdam-assets/Mixer%20HL1400%20Plus%20qr%20.png",
      };
    }
    return {
      cacheKey: "hobart_vcm40",
      url: "https://cdn2.webdamdb.com/1280_QPsLC82Lu9S91Qfa.png",
    };
  }
  if (brandSlug === "kalsi-machinery") {
    if (rating <= 5) {
      return {
        cacheKey: "kalsi_pulverizer",
        url: "https://kalsiproducts.com/static/assets/pulverizer-HUsYK7A2.webp",
      };
    }
    return {
      cacheKey: "kalsi_hammermill",
      url: "https://kalsiindustriesindia.com/sites/default/files/styles/home_slideshow/public/site_content_files/slideshow_slide/HammerMillBanner.jpeg",
    };
  }

  // continental-equipment & cookman-equipment official websites are unreachable/expired
  return null;
}

function detectImageFormat(buf: Buffer): ".png" | ".jpg" | ".webp" | null {
  if (buf.length < 1024) return null;
  // PNG: 89 50 4E 47
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return ".png";
  }
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return ".jpg";
  }
  // WEBP: RIFF....WEBP
  if (
    buf.slice(0, 4).toString("ascii") === "RIFF" &&
    buf.slice(8, 12).toString("ascii") === "WEBP"
  ) {
    return ".webp";
  }
  return null;
}

async function fetchImageBuffer(url: string): Promise<{ buffer: Buffer; ext: ".png" | ".jpg" | ".webp" }> {
  let lastErr: Error | null = null;
  for (let i = 0; i < 3; i++) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);
      const res = await fetch(url, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
          Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
        },
        redirect: "follow",
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} for ${url}`);
      }
      const buffer = Buffer.from(await res.arrayBuffer());
      const ext = detectImageFormat(buffer);
      if (!ext) {
        throw new Error(`Invalid/non-raster image payload (${buffer.length} bytes) from ${url}`);
      }
      return { buffer, ext };
    } catch (err: any) {
      lastErr = err;
    }
  }
  throw lastErr || new Error(`Failed to fetch ${url}`);
}

export async function run() {
  const allModels: EquipmentModelInput[] = [
    ...COMPRESSOR_MODELS,
    ...AGRI_MODELS,
    ...SOLAR_MODELS,
    ...FOOD_MODELS,
  ];

  const cacheDir = path.join(process.cwd(), "data", "asset_cache");
  if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir, { recursive: true });

  // Deduplicate specs by cacheKey
  const uniqueSpecs = new Map<string, string>();
  const modelToSpec = new Map<string, ImageSpec>();
  const skippedBrands = new Map<string, number>();

  for (const m of allModels) {
    const spec = resolveOemImageSpec(m);
    if (!spec) {
      skippedBrands.set(m.brandSlug, (skippedBrands.get(m.brandSlug) || 0) + 1);
      continue;
    }
    uniqueSpecs.set(spec.cacheKey, spec.url);
    modelToSpec.set(m.id, spec);
  }

  console.log(`Downloading ${uniqueSpecs.size} unique official OEM product images...`);

  const cachedAssets = new Map<string, { buffer: Buffer; ext: ".png" | ".jpg" | ".webp" }>();
  const failures: Array<{ cacheKey: string; url: string; error: string }> = [];

  const entries = [...uniqueSpecs.entries()];
  // Download in batches of 8
  for (let i = 0; i < entries.length; i += 8) {
    const batch = entries.slice(i, i + 8);
    await Promise.all(
      batch.map(async ([cacheKey, url]) => {
        // Check cache first
        for (const ext of [".png", ".jpg", ".webp"] as const) {
          const p = path.join(cacheDir, `${cacheKey}${ext}`);
          if (fs.existsSync(p)) {
            const buf = fs.readFileSync(p);
            const detected = detectImageFormat(buf);
            if (detected) {
              cachedAssets.set(cacheKey, { buffer: buf, ext: detected });
              return;
            }
          }
        }
        try {
          const res = await fetchImageBuffer(url);
          const dest = path.join(cacheDir, `${cacheKey}${res.ext}`);
          fs.writeFileSync(dest, res.buffer);
          cachedAssets.set(cacheKey, res);
          console.log(`  ✓ ${cacheKey}${res.ext} (${(res.buffer.length / 1024).toFixed(1)} KB)`);
        } catch (err: any) {
          console.error(`  ✗ ${cacheKey}: ${err.message}`);
          failures.push({ cacheKey, url, error: err.message });
        }
      })
    );
  }

  // Write per-model files to public/uploads/generators/<brandSlug>/<slug>.<ext> & build SQL migration
  let sql = `-- MachineSpecs.in Migration 0008: Replace generated SVGs with official OEM product images\n\n`;
  let updatedCount = 0;

  for (const m of allModels) {
    const spec = modelToSpec.get(m.id);
    if (!spec) continue;
    const asset = cachedAssets.get(spec.cacheKey);
    if (!asset) continue;

    const brandDir = path.join(process.cwd(), "public", "uploads", "generators", m.brandSlug);
    if (!fs.existsSync(brandDir)) fs.mkdirSync(brandDir, { recursive: true });

    const filename = `${m.slug}${asset.ext}`;
    fs.writeFileSync(path.join(brandDir, filename), asset.buffer);

    // Delete legacy SVG if present
    const svgPath = path.join(brandDir, `${m.slug}.svg`);
    if (fs.existsSync(svgPath)) {
      fs.unlinkSync(svgPath);
    }

    const relativeUrl = `/uploads/generators/${m.brandSlug}/${filename}`;
    sql += `UPDATE equipment_models SET image_url = '${relativeUrl}', updated_at = datetime('now') WHERE id = '${m.id}';\n`;
    updatedCount++;
  }

  const migrationPath = path.join(process.cwd(), "migrations", "0008_update_oem_images.sql");
  fs.writeFileSync(migrationPath, sql, "utf8");

  console.log("\n==================================================");
  console.log(`Real OEM images written: ${updatedCount} / ${allModels.length}`);
  console.log(`Migration generated: ${migrationPath}`);
  if (skippedBrands.size > 0) {
    console.log("Skipped brands (unreachable OEM websites):", Object.fromEntries(skippedBrands));
  }
  if (failures.length > 0) {
    console.log("Failed downloads:", failures);
    process.exitCode = 1;
  }
  console.log("==================================================");
}

if (import.meta.main) {
  run().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
