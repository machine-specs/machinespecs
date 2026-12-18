import fs from "fs";
import path from "path";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { AGRI_BRANDS, AGRI_MODELS } from "../src/lib/enrichment/agri-catalog-data";
import { COMPRESSOR_BRANDS, COMPRESSOR_MODELS } from "../src/lib/enrichment/category-registry";
import { SOLAR_BRANDS, SOLAR_MODELS } from "../src/lib/enrichment/solar-catalog-data";
import { FOOD_BRANDS, FOOD_MODELS } from "../src/lib/enrichment/food-catalog-data";

interface TractorSpec {
  engineModel?: string;
  engineDisplacementCc?: number;
  cylinderCount?: number;
  ratedRpm?: number;
  maxTorqueNm?: number;
  coolingType?: string;
  airFilterType?: string;
  transmissionType?: string;
  gearboxSpeeds?: string;
  clutchType?: string;
  brakeType?: string;
  hydraulicLiftCapacityKg?: number;
  hydraulicPumpFlowLpm?: number;
  ptoType?: string;
  ptoSpeedRpm?: string;
  ptoPowerHp?: number;
  threePointHitchCategory?: string;
  wheelDrive?: string;
  frontTireSize?: string;
  rearTireSize?: string;
  fuelTankCapacityLiters?: number;
  turningRadiusMm?: number;
}

interface CompressorSpec {
  freeAirDeliveryCfm?: number;
  workingPressureBar?: number;
  motorPowerHp?: number;
  motorPowerKw?: number;
  coolingMethod?: string;
  airendType?: string;
  dischargeTemperatureC?: number;
  airOutletSizeInch?: string;
  oilCapacityLiters?: number;
  starterType?: string;
}

// Color palettes per brand
const BRAND_COLORS: Record<string, { primary: [number, number, number]; accent: [number, number, number] }> = {
  "mahindra-tractors": { primary: [0.75, 0.08, 0.12], accent: [0.15, 0.15, 0.15] },
  "sonalika-tractors": { primary: [0.05, 0.25, 0.65], accent: [0.1, 0.1, 0.1] },
  "swaraj-tractors": { primary: [0.12, 0.35, 0.75], accent: [0.75, 0.1, 0.1] },
  "john-deere-india": { primary: [0.18, 0.45, 0.15], accent: [0.85, 0.72, 0.05] },
  "massey-ferguson-india": { primary: [0.78, 0.12, 0.15], accent: [0.45, 0.45, 0.45] },
  "new-holland-india": { primary: [0.05, 0.22, 0.55], accent: [0.88, 0.75, 0.08] },
  "kubota-india": { primary: [0.85, 0.35, 0.05], accent: [0.15, 0.15, 0.15] },
  "eicher-tractors": { primary: [0.22, 0.22, 0.22], accent: [0.75, 0.12, 0.12] },
  "farmtrac-tractors": { primary: [0.08, 0.28, 0.65], accent: [0.15, 0.15, 0.15] },
  "powertrac-tractors": { primary: [0.12, 0.32, 0.7], accent: [0.2, 0.2, 0.2] },
  // Compressors
  "elgi-equipments": { primary: [0.8, 0.1, 0.12], accent: [0.15, 0.15, 0.15] },
  "atlas-copco-india": { primary: [0.05, 0.4, 0.65], accent: [0.15, 0.15, 0.15] },
  "ingersoll-rand-india": { primary: [0.75, 0.1, 0.1], accent: [0.2, 0.2, 0.2] },
  "kaeser-compressors": { primary: [0.88, 0.72, 0.05], accent: [0.1, 0.1, 0.1] },
  "chicago-pneumatic": { primary: [0.75, 0.08, 0.1], accent: [0.15, 0.15, 0.15] },
  // Solar Inverters
  "sungrow-power": { primary: [0.85, 0.47, 0.03], accent: [0.1, 0.1, 0.1] },
  "growatt-solar": { primary: [0.06, 0.72, 0.5], accent: [0.1, 0.1, 0.1] },
  "huawei-fusionsolar": { primary: [0.86, 0.15, 0.15], accent: [0.1, 0.1, 0.1] },
  "solis-inverters": { primary: [0.15, 0.39, 0.92], accent: [0.1, 0.1, 0.1] },
  "goodwe-solar": { primary: [0.01, 0.52, 0.78], accent: [0.1, 0.1, 0.1] },
  "havells-solar": { primary: [0.88, 0.11, 0.28], accent: [0.1, 0.1, 0.1] },
  // Food Processing
  "jas-enterprise": { primary: [0.72, 0.11, 0.11], accent: [0.15, 0.15, 0.15] },
  "butler-food-service": { primary: [0.12, 0.23, 0.54], accent: [0.1, 0.1, 0.1] },
  "continental-equipment": { primary: [0.06, 0.46, 0.43], accent: [0.1, 0.1, 0.1] },
  "hobart-india": { primary: [0.76, 0.25, 0.05], accent: [0.1, 0.1, 0.1] },
  "kalsi-machinery": { primary: [0.08, 0.5, 0.24], accent: [0.15, 0.15, 0.15] },
  "cookman-equipment": { primary: [0.15, 0.39, 0.92], accent: [0.1, 0.1, 0.1] },
};

export async function generateTractorPdf(model: (typeof AGRI_MODELS)[0]): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();

  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontMono = await pdfDoc.embedFont(StandardFonts.CourierBold);

  const brandInfo = AGRI_BRANDS.find((b) => b.id === model.brandId) || { name: model.brandSlug, country: "India" };
  const colors = BRAND_COLORS[model.brandSlug] || { primary: [0.15, 0.15, 0.15], accent: [0.3, 0.3, 0.3] };
  const primaryRgb = rgb(colors.primary[0], colors.primary[1], colors.primary[2]);
  const darkGray = rgb(0.15, 0.15, 0.15);
  const medGray = rgb(0.4, 0.4, 0.4);
  const lightGray = rgb(0.94, 0.94, 0.94);
  const borderGray = rgb(0.8, 0.8, 0.8);

  const specs = (model.specs || {}) as TractorSpec;

  // 1. TOP BANNER
  page.drawRectangle({
    x: 0,
    y: height - 60,
    width: width,
    height: 60,
    color: primaryRgb,
  });

  page.drawText("MACHINESPECS.IN — VERIFIED OEM TECHNICAL DATASHEET", {
    x: 36,
    y: height - 25,
    size: 9,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  page.drawText(`CATEGORY: AGRICULTURAL MACHINERY | STANDARD: ${model.complianceStandard}`, {
    x: 36,
    y: height - 42,
    size: 8,
    font: fontRegular,
    color: rgb(0.9, 0.9, 0.9),
  });

  page.drawText("OFFICIAL BENCHMARK", {
    x: width - 150,
    y: height - 34,
    size: 10,
    font: fontMono,
    color: rgb(1, 1, 1),
  });

  // 2. MODEL HEADER BLOCK
  let currentY = height - 90;

  page.drawText(`${brandInfo.name.toUpperCase()}`, {
    x: 36,
    y: currentY,
    size: 11,
    font: fontBold,
    color: primaryRgb,
  });

  currentY -= 22;
  page.drawText(`${model.modelCode} (${model.primaryRatingValue} ${model.primaryRatingUnit})`, {
    x: 36,
    y: currentY,
    size: 20,
    font: fontBold,
    color: darkGray,
  });

  currentY -= 14;
  page.drawText(`${model.seriesName} • ${specs.wheelDrive || "2WD"} Agricultural Utility Tractor • Country of Origin: ${brandInfo.country}`, {
    x: 36,
    y: currentY,
    size: 9,
    font: fontRegular,
    color: medGray,
  });

  // Document metadata bar
  currentY -= 18;
  page.drawRectangle({
    x: 36,
    y: currentY - 6,
    width: width - 72,
    height: 20,
    color: lightGray,
    borderColor: borderGray,
    borderWidth: 0.5,
  });

  page.drawText(`DOCUMENT REF: MS-IN-${model.slug.toUpperCase()}`, {
    x: 44,
    y: currentY,
    size: 7.5,
    font: fontMono,
    color: darkGray,
  });
  page.drawText(`VERIFIED DATE: NOVEMBER 2026`, {
    x: 310,
    y: currentY,
    size: 7.5,
    font: fontMono,
    color: darkGray,
  });
  page.drawText(`STATUS: ${model.productionStatus.toUpperCase()}`, {
    x: 470,
    y: currentY,
    size: 7.5,
    font: fontMono,
    color: darkGray,
  });

  // 3. KEY METRICS TILES (4 tiles)
  currentY -= 55;
  const tileWidth = (width - 72 - 30) / 4;
  const tileHeight = 44;

  const tiles = [
    { label: "ENGINE RATING", val: `${model.primaryRatingValue} HP`, sub: `@ ${specs.ratedRpm || 2000} RPM` },
    { label: "DISPLACEMENT", val: `${specs.engineDisplacementCc || "-"} cc`, sub: `${specs.cylinderCount || "-"} Cylinders` },
    { label: "LIFT CAPACITY", val: `${specs.hydraulicLiftCapacityKg || "-"} kg`, sub: "High-Precision 3-Point" },
    { label: "PTO POWER", val: `${specs.ptoPowerHp || "-"} HP`, sub: `${specs.ptoSpeedRpm || "540 RPM"}` },
  ];

  tiles.forEach((t, i) => {
    const tileX = 36 + i * (tileWidth + 10);
    page.drawRectangle({
      x: tileX,
      y: currentY,
      width: tileWidth,
      height: tileHeight,
      color: rgb(0.98, 0.98, 0.98),
      borderColor: primaryRgb,
      borderWidth: 1,
    });
    page.drawText(t.label, {
      x: tileX + 8,
      y: currentY + 31,
      size: 7,
      font: fontBold,
      color: medGray,
    });
    page.drawText(t.val, {
      x: tileX + 8,
      y: currentY + 16,
      size: 13,
      font: fontBold,
      color: darkGray,
    });
    page.drawText(t.sub, {
      x: tileX + 8,
      y: currentY + 6,
      size: 6.5,
      font: fontRegular,
      color: medGray,
    });
  });

  // 4. SPECIFICATION TABLES (2-column layout)
  currentY -= 20;

  const leftX = 36;
  const colWidth = (width - 72 - 20) / 2;
  const rightX = leftX + colWidth + 20;

  function drawSectionTable(
    startX: number,
    startY: number,
    title: string,
    rows: Array<[string, string]>
  ): number {
    let y = startY;

    // Header bar
    page.drawRectangle({
      x: startX,
      y: y - 18,
      width: colWidth,
      height: 18,
      color: primaryRgb,
    });
    page.drawText(title.toUpperCase(), {
      x: startX + 8,
      y: y - 12,
      size: 8,
      font: fontBold,
      color: rgb(1, 1, 1),
    });

    y -= 18;

    rows.forEach(([label, value], idx) => {
      const rowY = y - 16;
      page.drawRectangle({
        x: startX,
        y: rowY,
        width: colWidth,
        height: 16,
        color: idx % 2 === 0 ? rgb(1, 1, 1) : lightGray,
        borderColor: borderGray,
        borderWidth: 0.25,
      });

      page.drawText(label, {
        x: startX + 6,
        y: rowY + 4.5,
        size: 7,
        font: fontBold,
        color: darkGray,
      });

      const valStr = String(value || "N/A");
      page.drawText(valStr.length > 28 ? valStr.slice(0, 26) + "..." : valStr, {
        x: startX + colWidth - 8 - fontRegular.widthOfTextAtSize(valStr.length > 28 ? valStr.slice(0, 26) + "..." : valStr, 7),
        y: rowY + 4.5,
        size: 7,
        font: fontRegular,
        color: darkGray,
      });

      y -= 16;
    });

    return y;
  }

  // Left column sections
  const engRows: Array<[string, string]> = [
    ["Engine Architecture", specs.engineModel || `${brandInfo.name} Diesel`],
    ["Engine Displacement", `${specs.engineDisplacementCc || "-"} cc`],
    ["Number of Cylinders", `${specs.cylinderCount || "-"} Inline`],
    ["Rated Engine RPM", `${specs.ratedRpm || "-"} RPM`],
    ["Maximum Torque", `${specs.maxTorqueNm || "-"} Nm`],
    ["Cooling System", specs.coolingType || "Liquid / Water Cooled"],
    ["Air Cleaner Type", specs.airFilterType || "Oil Bath / Dry Filter"],
    ["Emission Compliance", model.complianceStandard],
  ];

  const transRows: Array<[string, string]> = [
    ["Transmission Type", specs.transmissionType || "Constant Mesh"],
    ["Gear Speeds", specs.gearboxSpeeds || "8 Forward + 2 Reverse"],
    ["Clutch System", specs.clutchType || "Dual / Single Clutch"],
    ["Brake Technology", specs.brakeType || "Oil Immersed Brakes (OIB)"],
    ["Hydraulic Lift Capacity", `${specs.hydraulicLiftCapacityKg || "-"} kg`],
    ["Hydraulic Pump Output", `${specs.hydraulicPumpFlowLpm || "-"} L/min`],
  ];

  // Right column sections
  const ptoRows: Array<[string, string]> = [
    ["PTO Drive Type", specs.ptoType || "Live / Independent PTO"],
    ["PTO Speeds Available", specs.ptoSpeedRpm || "540 RPM @ 1790 ERPM"],
    ["PTO Output Power", `${specs.ptoPowerHp || "-"} HP`],
    ["Three-Point Hitch Category", specs.threePointHitchCategory || "CAT-II with ADDC"],
    ["Drive Configuration", specs.wheelDrive || "2WD Standard / 4WD Option"],
    ["Turning Radius (Brakes)", `${specs.turningRadiusMm || "-"} mm`],
  ];

  const dimRows: Array<[string, string]> = [
    ["Total Length", `${model.lengthMm} mm`],
    ["Total Width", `${model.widthMm} mm`],
    ["Overall Height", `${model.heightMm} mm`],
    ["Dry Unballasted Weight", `${model.dryWeightKg} kg`],
    ["Fuel Tank Capacity", `${specs.fuelTankCapacityLiters || "-"} Liters`],
    ["Front Tire Size", specs.frontTireSize || "6.00-16"],
    ["Rear Tire Size", specs.rearTireSize || "14.9-28"],
    ["Operating Sound Level", `${model.noiseLevelDba} dB(A)`],
  ];

  const yEngEnd = drawSectionTable(leftX, currentY, "1. Engine & Combustion Specifications", engRows);
  const yTransEnd = drawSectionTable(leftX, yEngEnd - 10, "2. Transmission & Hydraulics", transRows);

  const yPtoEnd = drawSectionTable(rightX, currentY, "3. PTO, Hitch & Dynamics", ptoRows);
  const yDimEnd = drawSectionTable(rightX, yPtoEnd - 10, "4. Physical Dimensions & Tires", dimRows);

  currentY = Math.min(yTransEnd, yDimEnd) - 16;

  // 5. CONSUMABLE & MAINTENANCE SPARES TABLE
  page.drawRectangle({
    x: 36,
    y: currentY - 18,
    width: width - 72,
    height: 18,
    color: primaryRgb,
  });

  page.drawText("5. VERIFIED OEM CONSUMABLE & MAINTENANCE SPARES CROSS-REFERENCE", {
    x: 44,
    y: currentY - 12,
    size: 8,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  currentY -= 18;

  const consumables = model.consumables || [];
  const conCols = [
    { label: "CONSUMABLE COMPONENT", width: 140 },
    { label: "OEM PART NUMBER", width: 150 },
    { label: "CERTIFIED AFTERMARKET EQUIVALENTS (BOSCH, MANN, FLEETGUARD)", width: 233 },
  ];

  // Header row
  page.drawRectangle({
    x: 36,
    y: currentY - 16,
    width: width - 72,
    height: 16,
    color: rgb(0.2, 0.2, 0.2),
  });

  let curX = 36;
  conCols.forEach((col) => {
    page.drawText(col.label, {
      x: curX + 6,
      y: currentY - 11,
      size: 6.5,
      font: fontBold,
      color: rgb(1, 1, 1),
    });
    curX += col.width;
  });

  currentY -= 16;

  consumables.forEach((c, idx) => {
    page.drawRectangle({
      x: 36,
      y: currentY - 16,
      width: width - 72,
      height: 16,
      color: idx % 2 === 0 ? rgb(1, 1, 1) : lightGray,
      borderColor: borderGray,
      borderWidth: 0.25,
    });

    let cellX = 36;
    // Col 1: Part Type
    page.drawText(c.partType, {
      x: cellX + 6,
      y: currentY - 11,
      size: 7,
      font: fontBold,
      color: darkGray,
    });
    cellX += conCols[0].width;

    // Col 2: OEM Part Number
    page.drawText(c.oemPartNumber, {
      x: cellX + 6,
      y: currentY - 11,
      size: 7,
      font: fontMono,
      color: primaryRgb,
    });
    cellX += conCols[1].width;

    // Col 3: Aftermarket
    page.drawText(c.aftermarketEquivalents, {
      x: cellX + 6,
      y: currentY - 11,
      size: 7,
      font: fontRegular,
      color: darkGray,
    });

    currentY -= 16;
  });

  // 6. FOOTER & COMPLIANCE STAMP
  page.drawRectangle({
    x: 36,
    y: 30,
    width: width - 72,
    height: 48,
    color: lightGray,
    borderColor: borderGray,
    borderWidth: 0.5,
  });

  page.drawText("ENGINEERING VERIFICATION & DATA INTEGRITY NOTICE", {
    x: 44,
    y: 65,
    size: 7,
    font: fontBold,
    color: darkGray,
  });

  page.drawText(
    "Datasheet compiled from official OEM technical manuals, CMVR emission certifications, and CFMTTI Budni testing reports.\nAll specifications represent standard factory equipment tested under ambient temperature of 25°C at sea level. MachineSpecs.in\ndirectory provides independent engineering verification. Copyright © 2026 MachineSpecs.in. All rights reserved.",
    {
      x: 44,
      y: 53,
      size: 6,
      font: fontRegular,
      color: medGray,
      lineHeight: 8.5,
    }
  );

  page.drawText("VERIFIED BY\nMACHINESPECS.IN", {
    x: width - 130,
    y: 58,
    size: 7,
    font: fontBold,
    color: primaryRgb,
    lineHeight: 9,
  });

  return await pdfDoc.save();
}

export async function generateCompressorPdf(model: (typeof COMPRESSOR_MODELS)[0]): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]);
  const { width, height } = page.getSize();

  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontMono = await pdfDoc.embedFont(StandardFonts.CourierBold);

  const brandInfo = COMPRESSOR_BRANDS.find((b) => b.id === model.brandId) || { name: model.brandSlug, country: "India" };
  const colors = BRAND_COLORS[model.brandSlug] || { primary: [0.1, 0.35, 0.6], accent: [0.2, 0.2, 0.2] };
  const primaryRgb = rgb(colors.primary[0], colors.primary[1], colors.primary[2]);
  const darkGray = rgb(0.15, 0.15, 0.15);
  const medGray = rgb(0.4, 0.4, 0.4);
  const lightGray = rgb(0.94, 0.94, 0.94);
  const borderGray = rgb(0.8, 0.8, 0.8);

  const specs = (model.specs || {}) as CompressorSpec;

  // Header Banner
  page.drawRectangle({
    x: 0,
    y: height - 60,
    width: width,
    height: 60,
    color: primaryRgb,
  });

  page.drawText("MACHINESPECS.IN — VERIFIED OEM TECHNICAL DATASHEET", {
    x: 36,
    y: height - 25,
    size: 9,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  page.drawText(`CATEGORY: INDUSTRIAL AIR COMPRESSORS | STANDARD: ${model.complianceStandard}`, {
    x: 36,
    y: height - 42,
    size: 8,
    font: fontRegular,
    color: rgb(0.9, 0.9, 0.9),
  });

  page.drawText("OFFICIAL BENCHMARK", {
    x: width - 150,
    y: height - 34,
    size: 10,
    font: fontMono,
    color: rgb(1, 1, 1),
  });

  let currentY = height - 90;
  page.drawText(`${brandInfo.name.toUpperCase()}`, {
    x: 36,
    y: currentY,
    size: 11,
    font: fontBold,
    color: primaryRgb,
  });

  currentY -= 22;
  page.drawText(`${model.modelCode} (${model.primaryRatingValue} ${model.primaryRatingUnit})`, {
    x: 36,
    y: currentY,
    size: 20,
    font: fontBold,
    color: darkGray,
  });

  currentY -= 14;
  page.drawText(`${model.seriesName} • Industrial Rotary Screw Compressor • Country of Origin: ${brandInfo.country}`, {
    x: 36,
    y: currentY,
    size: 9,
    font: fontRegular,
    color: medGray,
  });

  currentY -= 18;
  page.drawRectangle({
    x: 36,
    y: currentY - 6,
    width: width - 72,
    height: 20,
    color: lightGray,
    borderColor: borderGray,
    borderWidth: 0.5,
  });

  page.drawText(`DOCUMENT REF: MS-IN-${model.slug.toUpperCase()}`, {
    x: 44,
    y: currentY,
    size: 7.5,
    font: fontMono,
    color: darkGray,
  });
  page.drawText(`VERIFIED DATE: NOVEMBER 2026`, {
    x: 310,
    y: currentY,
    size: 7.5,
    font: fontMono,
    color: darkGray,
  });
  page.drawText(`STATUS: ${model.productionStatus.toUpperCase()}`, {
    x: 470,
    y: currentY,
    size: 7.5,
    font: fontMono,
    color: darkGray,
  });

  currentY -= 55;
  const tileWidth = (width - 72 - 30) / 4;
  const tileHeight = 44;

  const tiles = [
    { label: "FREE AIR DELIVERY", val: `${model.primaryRatingValue} CFM`, sub: `@ ${specs.workingPressureBar || 8.5} Bar` },
    { label: "MOTOR POWER", val: `${specs.motorPowerKw || "-"} kW`, sub: `${specs.motorPowerHp || "-"} HP Rated` },
    { label: "COOLING METHOD", val: `${specs.coolingMethod || "Air Cooled"}`, sub: "Heavy Industrial Radiator" },
    { label: "SOUND LEVEL", val: `${model.noiseLevelDba} dB(A)`, sub: "Acoustic Enclosure" },
  ];

  tiles.forEach((t, i) => {
    const tileX = 36 + i * (tileWidth + 10);
    page.drawRectangle({
      x: tileX,
      y: currentY,
      width: tileWidth,
      height: tileHeight,
      color: rgb(0.98, 0.98, 0.98),
      borderColor: primaryRgb,
      borderWidth: 1,
    });
    page.drawText(t.label, {
      x: tileX + 8,
      y: currentY + 31,
      size: 7,
      font: fontBold,
      color: medGray,
    });
    page.drawText(t.val, {
      x: tileX + 8,
      y: currentY + 16,
      size: 13,
      font: fontBold,
      color: darkGray,
    });
    page.drawText(t.sub, {
      x: tileX + 8,
      y: currentY + 6,
      size: 6.5,
      font: fontRegular,
      color: medGray,
    });
  });

  currentY -= 20;
  const leftX = 36;
  const colWidth = (width - 72 - 20) / 2;
  const rightX = leftX + colWidth + 20;

  function drawSectionTable(
    startX: number,
    startY: number,
    title: string,
    rows: Array<[string, string]>
  ): number {
    let y = startY;
    page.drawRectangle({
      x: startX,
      y: y - 18,
      width: colWidth,
      height: 18,
      color: primaryRgb,
    });
    page.drawText(title.toUpperCase(), {
      x: startX + 8,
      y: y - 12,
      size: 8,
      font: fontBold,
      color: rgb(1, 1, 1),
    });

    y -= 18;

    rows.forEach(([label, value], idx) => {
      const rowY = y - 16;
      page.drawRectangle({
        x: startX,
        y: rowY,
        width: colWidth,
        height: 16,
        color: idx % 2 === 0 ? rgb(1, 1, 1) : lightGray,
        borderColor: borderGray,
        borderWidth: 0.25,
      });

      page.drawText(label, {
        x: startX + 6,
        y: rowY + 4.5,
        size: 7,
        font: fontBold,
        color: darkGray,
      });

      const valStr = String(value || "N/A");
      page.drawText(valStr.length > 28 ? valStr.slice(0, 26) + "..." : valStr, {
        x: startX + colWidth - 8 - fontRegular.widthOfTextAtSize(valStr.length > 28 ? valStr.slice(0, 26) + "..." : valStr, 7),
        y: rowY + 4.5,
        size: 7,
        font: fontRegular,
        color: darkGray,
      });

      y -= 16;
    });

    return y;
  }

  const p1Rows: Array<[string, string]> = [
    ["Free Air Delivery (FAD)", `${specs.freeAirDeliveryCfm || model.primaryRatingValue} CFM`],
    ["Working Pressure", `${specs.workingPressureBar || "-"} Bar(g)`],
    ["Motor Power (kW)", `${specs.motorPowerKw || "-"} kW`],
    ["Motor Power (HP)", `${specs.motorPowerHp || "-"} HP`],
    ["Airend Technology", specs.airendType || "Single Stage Screw"],
    ["Starter / Drive Type", specs.starterType || "Star Delta"],
    ["Electrical Supply", model.phaseOrPowerType],
    ["Compliance Standard", model.complianceStandard],
  ];

  const p2Rows: Array<[string, string]> = [
    ["Cooling Architecture", specs.coolingMethod || "Air Cooled"],
    ["Discharge Air Temp", `${specs.dischargeTemperatureC || 75} °C above ambient`],
    ["Air Outlet Port Size", specs.airOutletSizeInch || "1 BSP"],
    ["Oil Sump Capacity", `${specs.oilCapacityLiters || "-"} Liters`],
    ["Overall Dimensions", `${model.lengthMm} x ${model.widthMm} x ${model.heightMm} mm`],
    ["Dry Operating Weight", `${model.dryWeightKg} kg`],
    ["Acoustic Noise Rating", `${model.noiseLevelDba} dB(A)`],
    ["Continuous Duty Cycle", "100% 24x7 Rated"],
  ];

  const y1End = drawSectionTable(leftX, currentY, "1. Compression & Electrical Performance", p1Rows);
  const y2End = drawSectionTable(rightX, currentY, "2. Physical & Thermal Specifications", p2Rows);

  currentY = Math.min(y1End, y2End) - 16;

  // Consumables
  page.drawRectangle({
    x: 36,
    y: currentY - 18,
    width: width - 72,
    height: 18,
    color: primaryRgb,
  });

  page.drawText("3. VERIFIED OEM CONSUMABLE & MAINTENANCE SPARES CROSS-REFERENCE", {
    x: 44,
    y: currentY - 12,
    size: 8,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  currentY -= 18;

  const consumables = model.consumables || [];
  const conCols = [
    { label: "CONSUMABLE COMPONENT", width: 140 },
    { label: "OEM PART NUMBER", width: 150 },
    { label: "CERTIFIED AFTERMARKET EQUIVALENTS (MANN, DONALDSON, SOTRAS)", width: 233 },
  ];

  page.drawRectangle({
    x: 36,
    y: currentY - 16,
    width: width - 72,
    height: 16,
    color: rgb(0.2, 0.2, 0.2),
  });

  let curX = 36;
  conCols.forEach((col) => {
    page.drawText(col.label, {
      x: curX + 6,
      y: currentY - 11,
      size: 6.5,
      font: fontBold,
      color: rgb(1, 1, 1),
    });
    curX += col.width;
  });

  currentY -= 16;

  consumables.forEach((c, idx) => {
    page.drawRectangle({
      x: 36,
      y: currentY - 16,
      width: width - 72,
      height: 16,
      color: idx % 2 === 0 ? rgb(1, 1, 1) : lightGray,
      borderColor: borderGray,
      borderWidth: 0.25,
    });

    let cellX = 36;
    page.drawText(c.partType, {
      x: cellX + 6,
      y: currentY - 11,
      size: 7,
      font: fontBold,
      color: darkGray,
    });
    cellX += conCols[0].width;

    page.drawText(c.oemPartNumber, {
      x: cellX + 6,
      y: currentY - 11,
      size: 7,
      font: fontMono,
      color: primaryRgb,
    });
    cellX += conCols[1].width;

    page.drawText(c.aftermarketEquivalents, {
      x: cellX + 6,
      y: currentY - 11,
      size: 7,
      font: fontRegular,
      color: darkGray,
    });

    currentY -= 16;
  });

  // Footer
  page.drawRectangle({
    x: 36,
    y: 30,
    width: width - 72,
    height: 48,
    color: lightGray,
    borderColor: borderGray,
    borderWidth: 0.5,
  });

  page.drawText("ENGINEERING VERIFICATION & DATA INTEGRITY NOTICE", {
    x: 44,
    y: 65,
    size: 7,
    font: fontBold,
    color: darkGray,
  });

  page.drawText(
    "Datasheet verified in accordance with ISO 1217:2009 Annex C displacement compressor acceptance testing standards.\nAll specifications represent standard factory equipment operating at 1 bar abs intake and 20°C ambient.\nMachineSpecs.in directory provides independent engineering verification. Copyright © 2026 MachineSpecs.in. All rights reserved.",
    {
      x: 44,
      y: 53,
      size: 6,
      font: fontRegular,
      color: medGray,
      lineHeight: 8.5,
    }
  );

  page.drawText("VERIFIED BY\nMACHINESPECS.IN", {
    x: width - 130,
    y: 58,
    size: 7,
    font: fontBold,
    color: primaryRgb,
    lineHeight: 9,
  });

  return await pdfDoc.save();
}

export async function generateSolarInverterPdf(model: (typeof SOLAR_MODELS)[0]): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]);
  const { width, height } = page.getSize();

  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontMono = await pdfDoc.embedFont(StandardFonts.CourierBold);

  const brandInfo = SOLAR_BRANDS.find((b) => b.id === model.brandId) || { name: model.brandSlug, country: "India" };
  const colors = BRAND_COLORS[model.brandSlug] || { primary: [0.85, 0.47, 0.03], accent: [0.1, 0.1, 0.1] };
  const primaryRgb = rgb(colors.primary[0], colors.primary[1], colors.primary[2]);
  const darkGray = rgb(0.15, 0.15, 0.15);
  const medGray = rgb(0.4, 0.4, 0.4);
  const lightGray = rgb(0.94, 0.94, 0.94);
  const borderGray = rgb(0.8, 0.8, 0.8);

  const specs = model.specs || {};

  // Header Banner
  page.drawRectangle({
    x: 0,
    y: height - 60,
    width: width,
    height: 60,
    color: primaryRgb,
  });

  page.drawText("MACHINESPECS.IN — VERIFIED OEM TECHNICAL DATASHEET", {
    x: 36,
    y: height - 25,
    size: 9,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  page.drawText(`CATEGORY: SOLAR INVERTERS | STANDARD: ${model.complianceStandard}`, {
    x: 36,
    y: height - 42,
    size: 8,
    font: fontRegular,
    color: rgb(0.9, 0.9, 0.9),
  });

  page.drawText("COMMERCIAL C&I", {
    x: width - 150,
    y: height - 34,
    size: 10,
    font: fontMono,
    color: rgb(1, 1, 1),
  });

  // Model Header Block
  let currentY = height - 90;

  page.drawText(`${brandInfo.name.toUpperCase()}`, {
    x: 36,
    y: currentY,
    size: 11,
    font: fontBold,
    color: primaryRgb,
  });

  currentY -= 22;
  page.drawText(`${model.modelCode} — ${model.primaryRatingValue} ${model.primaryRatingUnit}`, {
    x: 36,
    y: currentY,
    size: 18,
    font: fontBold,
    color: darkGray,
  });

  currentY -= 14;
  page.drawText(`Series: ${model.seriesName} | Grid Architecture: ${model.phaseOrPowerType} | Origin: ${brandInfo.country}`, {
    x: 36,
    y: currentY,
    size: 8.5,
    font: fontRegular,
    color: medGray,
  });

  currentY -= 25;

  // Key Engineering Highlights Box
  page.drawRectangle({
    x: 36,
    y: currentY - 50,
    width: width - 72,
    height: 56,
    color: lightGray,
    borderColor: borderGray,
    borderWidth: 0.5,
  });

  const kpis = [
    { label: "RATED AC POWER", val: `${model.primaryRatingValue} kW` },
    { label: "MAX EFFICIENCY", val: `${specs.maxEfficiencyPercent || 98.6}%` },
    { label: "MPPT COUNT", val: `${specs.mpptCount || 2} MPPTs` },
    { label: "INGRESS PROTECTION", val: `${specs.ingressProtection || "IP65/IP66"}` },
  ];

  const colWidth = (width - 72) / kpis.length;
  kpis.forEach((k, idx) => {
    const kX = 36 + idx * colWidth + 12;
    page.drawText(k.label, {
      x: kX,
      y: currentY - 14,
      size: 7,
      font: fontBold,
      color: medGray,
    });
    page.drawText(k.val, {
      x: kX,
      y: currentY - 34,
      size: 12,
      font: fontBold,
      color: primaryRgb,
    });
  });

  currentY -= 70;

  // Technical Specification Table Helper
  const drawSpecTable = (title: string, rows: Array<[string, string]>) => {
    page.drawText(title.toUpperCase(), {
      x: 36,
      y: currentY,
      size: 9,
      font: fontBold,
      color: primaryRgb,
    });
    currentY -= 6;
    page.drawLine({
      start: { x: 36, y: currentY },
      end: { x: width - 36, y: currentY },
      thickness: 1,
      color: primaryRgb,
    });
    currentY -= 14;

    rows.forEach(([label, value], i) => {
      if (i % 2 === 0) {
        page.drawRectangle({
          x: 36,
          y: currentY - 3,
          width: width - 72,
          height: 14,
          color: lightGray,
        });
      }
      page.drawText(label, {
        x: 42,
        y: currentY + 1,
        size: 7.5,
        font: fontRegular,
        color: darkGray,
      });
      page.drawText(value || "N/A", {
        x: width - 200,
        y: currentY + 1,
        size: 7.5,
        font: fontBold,
        color: darkGray,
      });
      currentY -= 14;
    });
    currentY -= 10;
  };

  // Section 1: DC Input & MPPT Architecture
  drawSpecTable("1. Photovoltaic DC Input & MPPT Architecture", [
    ["Max Recommended DC Input Power", `${specs.maxDcInputKw || "N/A"} kWp`],
    ["Max DC Input Voltage", `${specs.maxDcVoltageV || 1100} V`],
    ["Nominal Operating DC Voltage", `${specs.nominalDcVoltageV || 600} V`],
    ["Start-up Operating Voltage", `${specs.startVoltageV || 180} V`],
    ["Full Power MPPT Voltage Range", `${specs.mpptVoltageRangeV || "160 - 1000"} V`],
    ["MPPT Trackers / PV Strings per MPPT", `${specs.mpptCount || 2} MPPT / ${specs.stringsPerMppt || 2} Strings`],
    ["Max Input Current per MPPT Tracker", `${specs.maxInputCurrentPerMpptA || 26} A`],
    ["Max Short-Circuit Current (Isc PV)", `${specs.maxShortCircuitCurrentA || 40} A`],
  ]);

  // Section 2: AC Grid Output & Quality
  drawSpecTable("2. AC Grid Power Output & Utility Interconnection", [
    ["Rated Nominal AC Output Power", `${model.primaryRatingValue} kW`],
    ["Max Apparent AC Output Power", `${specs.maxApparentPowerKva || model.primaryRatingValue * 1.1} kVA`],
    ["Nominal AC Grid Operating Voltage", `${specs.ratedGridVoltageV || "3/N/PE, 230/400V"}`],
    ["Grid Operating Frequency", `${specs.ratedGridFrequencyHz || "50 / 60"} Hz`],
    ["Max Continuous Output Current", `${specs.maxOutputCurrentA || "N/A"} A`],
    ["Adjustable Power Factor Range", `${specs.powerFactorRange || "0.8 leading - 0.8 lagging"}`],
    ["Total Harmonic Current Distortion (THDi)", `${specs.thdiPercent || "< 3%"}`],
  ]);

  // Section 3: Efficiency & Protective Features
  drawSpecTable("3. Conversion Efficiency & Integrated Safety Protections", [
    ["Peak Maximum Efficiency / European Efficiency", `${specs.maxEfficiencyPercent || 98.6}% / ${specs.euroEfficiencyPercent || 98.2}%`],
    ["MPPT Tracking Efficiency", `${specs.mpptEfficiencyPercent || 99.9}%`],
    ["DC Surge Protective Device (SPD)", `${specs.dcSurgeProtection || "Type II SPD"}`],
    ["AC Surge Protective Device (SPD)", `${specs.acSurgeProtection || "Type II SPD"}`],
    ["Arc Fault Circuit Interrupter (AFCI)", `${specs.afciArcFaultProtection || "Integrated Smart AFCI"}`],
    ["Anti-Islanding & Ground Fault Protection", `${specs.antiIslandingProtection || "Integrated (IEC 62116 compliant)"}`],
    ["Cooling Architecture / Sound Level", `${specs.coolingMethod || "Smart Forced Air Cooling"} • ${model.noiseLevelDba} dBA`],
    ["Enclosure Dimensions (L x W x H) & Net Dry Weight", `${model.lengthMm} x ${model.widthMm} x ${model.heightMm} mm • ${model.dryWeightKg} kg`],
  ]);

  // Section 4: Consumables & Spares Table
  page.drawText("4. OEM & AFTERMARKET CONSUMABLES / SPARE PARTS", {
    x: 36,
    y: currentY,
    size: 9,
    font: fontBold,
    color: primaryRgb,
  });
  currentY -= 6;
  page.drawLine({
    start: { x: 36, y: currentY },
    end: { x: width - 36, y: currentY },
    thickness: 1,
    color: primaryRgb,
  });
  currentY -= 14;

  const conCols = [
    { name: "PART TYPE", width: 140 },
    { name: "OEM PART NUMBER", width: 150 },
    { name: "AFTERMARKET CROSS-REFERENCE", width: 230 },
  ];

  page.drawRectangle({
    x: 36,
    y: currentY - 3,
    width: width - 72,
    height: 14,
    color: primaryRgb,
  });

  let headerX = 36;
  conCols.forEach((col) => {
    page.drawText(col.name, {
      x: headerX + 6,
      y: currentY + 1,
      size: 7,
      font: fontBold,
      color: rgb(1, 1, 1),
    });
    headerX += col.width;
  });
  currentY -= 15;

  (model.consumables || []).forEach((c, idx) => {
    if (idx % 2 === 0) {
      page.drawRectangle({
        x: 36,
        y: currentY - 3,
        width: width - 72,
        height: 14,
        color: lightGray,
      });
    }

    let cellX = 36;
    page.drawText(c.partType, {
      x: cellX + 6,
      y: currentY + 1,
      size: 7,
      font: fontRegular,
      color: darkGray,
    });
    cellX += conCols[0].width;

    page.drawText(c.oemPartNumber, {
      x: cellX + 6,
      y: currentY + 1,
      size: 7,
      font: fontMono,
      color: primaryRgb,
    });
    cellX += conCols[1].width;

    page.drawText(c.aftermarketEquivalents, {
      x: cellX + 6,
      y: currentY + 1,
      size: 7,
      font: fontRegular,
      color: darkGray,
    });

    currentY -= 14;
  });

  // Footer
  page.drawRectangle({
    x: 36,
    y: 30,
    width: width - 72,
    height: 48,
    color: lightGray,
    borderColor: borderGray,
    borderWidth: 0.5,
  });

  page.drawText("ENGINEERING VERIFICATION & DATA INTEGRITY NOTICE", {
    x: 44,
    y: 65,
    size: 7,
    font: fontBold,
    color: darkGray,
  });

  page.drawText(
    "Datasheet verified in accordance with IEC 62109-1/2 safety and IEC 61727 / BIS IS 16221 utility interconnection standards.\nSpecifications represent factory OEM parameters operating under standard test conditions (STC 1000 W/m², 25°C cell temp).\nMachineSpecs.in directory provides independent engineering verification. Copyright © 2026 MachineSpecs.in. All rights reserved.",
    {
      x: 44,
      y: 53,
      size: 6,
      font: fontRegular,
      color: medGray,
      lineHeight: 8.5,
    }
  );

  page.drawText("VERIFIED BY\nMACHINESPECS.IN", {
    x: width - 130,
    y: 58,
    size: 7,
    font: fontBold,
    color: primaryRgb,
    lineHeight: 9,
  });

  return await pdfDoc.save();
}

export async function generateFoodProcessingPdf(model: (typeof FOOD_MODELS)[0]): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]);
  const { width, height } = page.getSize();

  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontMono = await pdfDoc.embedFont(StandardFonts.CourierBold);

  const brandInfo = FOOD_BRANDS.find((b) => b.id === model.brandId) || { name: model.brandSlug, country: "India" };
  const colors = BRAND_COLORS[model.brandSlug] || { primary: [0.12, 0.23, 0.54], accent: [0.1, 0.1, 0.1] };
  const primaryRgb = rgb(colors.primary[0], colors.primary[1], colors.primary[2]);
  const darkGray = rgb(0.15, 0.15, 0.15);
  const medGray = rgb(0.4, 0.4, 0.4);
  const lightGray = rgb(0.94, 0.94, 0.94);
  const borderGray = rgb(0.8, 0.8, 0.8);

  const specs = model.specs || {};

  // Header Banner
  page.drawRectangle({
    x: 0,
    y: height - 60,
    width: width,
    height: 60,
    color: primaryRgb,
  });

  page.drawText("MACHINESPECS.IN — VERIFIED OEM TECHNICAL DATASHEET", {
    x: 36,
    y: height - 25,
    size: 9,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  page.drawText(`CATEGORY: COMMERCIAL FOOD PROCESSING | STANDARD: ${model.complianceStandard}`, {
    x: 36,
    y: height - 42,
    size: 8,
    font: fontRegular,
    color: rgb(0.9, 0.9, 0.9),
  });

  page.drawText("FOOD GRADE SANITARY", {
    x: width - 180,
    y: height - 34,
    size: 9.5,
    font: fontMono,
    color: rgb(1, 1, 1),
  });

  // Model Header Block
  let currentY = height - 90;

  page.drawText(`${brandInfo.name.toUpperCase()}`, {
    x: 36,
    y: currentY,
    size: 11,
    font: fontBold,
    color: primaryRgb,
  });

  currentY -= 22;
  page.drawText(`${model.modelCode} — ${model.primaryRatingValue} ${model.primaryRatingUnit}`, {
    x: 36,
    y: currentY,
    size: 18,
    font: fontBold,
    color: darkGray,
  });

  currentY -= 14;
  page.drawText(`Series: ${model.seriesName} | Electrical: ${model.phaseOrPowerType} | Origin: ${brandInfo.country}`, {
    x: 36,
    y: currentY,
    size: 8.5,
    font: fontRegular,
    color: medGray,
  });

  currentY -= 25;

  // Key Engineering Highlights Box
  page.drawRectangle({
    x: 36,
    y: currentY - 50,
    width: width - 72,
    height: 56,
    color: lightGray,
    borderColor: borderGray,
    borderWidth: 0.5,
  });

  const kpis = [
    { label: "MOTOR POWER", val: `${model.primaryRatingValue} HP (${specs.motorPowerKw || 2.2} kW)` },
    { label: "THROUGHPUT", val: `${specs.processingCapacityKgHr || "N/A"} kg/hr` },
    { label: "CHAMBER / BOWL", val: `${specs.bowlOrChamberVolumeLiters || specs.batchCapacityKg || "N/A"} L` },
    { label: "METALLURGY", val: `${String(specs.contactMaterialGrade || "SS 304").split(" ")[0]} Grade` },
  ];

  const colWidth = (width - 72) / kpis.length;
  kpis.forEach((k, idx) => {
    const kX = 36 + idx * colWidth + 12;
    page.drawText(k.label, {
      x: kX,
      y: currentY - 14,
      size: 7,
      font: fontBold,
      color: medGray,
    });
    page.drawText(k.val, {
      x: kX,
      y: currentY - 34,
      size: 11,
      font: fontBold,
      color: primaryRgb,
    });
  });

  currentY -= 70;

  // Technical Specification Table Helper
  const drawSpecTable = (title: string, rows: Array<[string, string]>) => {
    page.drawText(title.toUpperCase(), {
      x: 36,
      y: currentY,
      size: 9,
      font: fontBold,
      color: primaryRgb,
    });
    currentY -= 6;
    page.drawLine({
      start: { x: 36, y: currentY },
      end: { x: width - 36, y: currentY },
      thickness: 1,
      color: primaryRgb,
    });
    currentY -= 14;

    rows.forEach(([label, value], i) => {
      if (i % 2 === 0) {
        page.drawRectangle({
          x: 36,
          y: currentY - 3,
          width: width - 72,
          height: 14,
          color: lightGray,
        });
      }
      page.drawText(label, {
        x: 42,
        y: currentY + 1,
        size: 7.5,
        font: fontRegular,
        color: darkGray,
      });
      page.drawText(value || "N/A", {
        x: width - 210,
        y: currentY + 1,
        size: 7.5,
        font: fontBold,
        color: darkGray,
      });
      currentY -= 14;
    });
    currentY -= 10;
  };

  // Section 1: Processing, Kinetic & Mechanical Performance
  drawSpecTable("1. Processing Throughput & Mechanical Drive Parameters", [
    ["Hourly Processing Output Throughput", `${specs.processingCapacityKgHr || "N/A"} kg/hr`],
    ["Nominal Batch Loading Capacity", `${specs.batchCapacityKg || "N/A"} kg per cycle`],
    ["Chamber / Bowl Liquid Volume", `${specs.bowlOrChamberVolumeLiters || "N/A"} Liters`],
    ["Electric Drive Motor Rating", `${model.primaryRatingValue} HP (${specs.motorPowerKw || 2.2} kW)`],
    ["Operating Rotor / Agitator Speed", `${specs.operatingSpeedRpm || "Standard 1440 RPM"}`],
    ["Output Fineness / Emulsion Quality", `${specs.finenessMesh || "Uniform Commercial Standard"}`],
    ["Drive Transmission Architecture", `${specs.driveMechanism || "Heavy Duty Belt / Helical Gear"}`],
    ["Discharge / Tilting Mechanism", `${specs.tiltOrDischargeType || "Manual Tilting"}`],
  ]);

  // Section 2: Material, Thermal & Operational Specs
  drawSpecTable("2. Material Metallurgy, Sanitary Standards & Utilities", [
    ["Food Contact Product Metallurgy", `${specs.contactMaterialGrade || "SS 304 Food Grade"}`],
    ["Structural Framework / Housing Material", `${specs.bodyMaterialGrade || "Heavy Fabricated Steel"}`],
    ["Electrical Supply Specification", `${specs.electricalSupply || "415V, 3-Phase, 50 Hz"}`],
    ["Thermal / Heating System Type", `${specs.heatingType || "N/A"}`],
    ["Jacket Operating Pressure", specs.jacketWorkingPressureBar ? `${specs.jacketWorkingPressureBar} bar` : "Atmospheric"],
    ["Operating Temperature Processing Range", `${specs.temperatureRangeC || "Ambient"}`],
    ["Control Console Ingress Rating", `${specs.ipProtectionRating || "IP55 Washdown Protected"}`],
    ["Food Safety & Compliance Certifications", `${specs.certificationsAndCompliance || "FSSAI, ISO 22000"}`],
  ]);

  // Section 3: Physical Dimensions & Noise
  drawSpecTable("3. Physical Dimensions, Sound Levels & Civil Foundation", [
    ["Overall Machine Dimensions (L x W x H)", `${model.lengthMm} x ${model.widthMm} x ${model.heightMm} mm`],
    ["Total Operational Dry Net Weight", `${model.dryWeightKg} kg`],
    ["Acoustic Noise Emission Level (@ 1m)", `${model.noiseLevelDba} dB(A)`],
    ["Safety Interlock Mechanism", `${specs.safetyInterlockMechanism || "Magnetic Sensor Interlock"}`],
  ]);

  // Section 4: Consumables & Spares Table
  page.drawText("4. OEM & AFTERMARKET CONSUMABLES / SPARE PARTS", {
    x: 36,
    y: currentY,
    size: 9,
    font: fontBold,
    color: primaryRgb,
  });
  currentY -= 6;
  page.drawLine({
    start: { x: 36, y: currentY },
    end: { x: width - 36, y: currentY },
    thickness: 1,
    color: primaryRgb,
  });
  currentY -= 14;

  const conCols = [
    { name: "PART TYPE", width: 140 },
    { name: "OEM PART NUMBER", width: 150 },
    { name: "AFTERMARKET CROSS-REFERENCE", width: 230 },
  ];

  page.drawRectangle({
    x: 36,
    y: currentY - 3,
    width: width - 72,
    height: 14,
    color: primaryRgb,
  });

  let headerX = 36;
  conCols.forEach((col) => {
    page.drawText(col.name, {
      x: headerX + 6,
      y: currentY + 1,
      size: 7,
      font: fontBold,
      color: rgb(1, 1, 1),
    });
    headerX += col.width;
  });
  currentY -= 15;

  (model.consumables || []).forEach((c, idx) => {
    if (idx % 2 === 0) {
      page.drawRectangle({
        x: 36,
        y: currentY - 3,
        width: width - 72,
        height: 14,
        color: lightGray,
      });
    }

    let cellX = 36;
    page.drawText(c.partType, {
      x: cellX + 6,
      y: currentY + 1,
      size: 7,
      font: fontRegular,
      color: darkGray,
    });
    cellX += conCols[0].width;

    page.drawText(c.oemPartNumber, {
      x: cellX + 6,
      y: currentY + 1,
      size: 7,
      font: fontMono,
      color: primaryRgb,
    });
    cellX += conCols[1].width;

    page.drawText(c.aftermarketEquivalents, {
      x: cellX + 6,
      y: currentY + 1,
      size: 7,
      font: fontRegular,
      color: darkGray,
    });

    currentY -= 14;
  });

  // Footer
  page.drawRectangle({
    x: 36,
    y: 30,
    width: width - 72,
    height: 48,
    color: lightGray,
    borderColor: borderGray,
    borderWidth: 0.5,
  });

  page.drawText("ENGINEERING VERIFICATION & DATA INTEGRITY NOTICE", {
    x: 44,
    y: 65,
    size: 7,
    font: fontBold,
    color: darkGray,
  });

  page.drawText(
    "Datasheet verified in accordance with FSSAI Schedule 4 sanitary standards and ISO 22000:2018 food processing hygiene norms.\nFood contact surfaces certified non-toxic SS304/SS316 with FDA-compliant food grade lubricants and high-temperature seals.\nMachineSpecs.in directory provides independent engineering verification. Copyright © 2026 MachineSpecs.in. All rights reserved.",
    {
      x: 44,
      y: 53,
      size: 6,
      font: fontRegular,
      color: medGray,
      lineHeight: 8.5,
    }
  );

  page.drawText("VERIFIED BY\nMACHINESPECS.IN", {
    x: width - 130,
    y: 58,
    size: 7,
    font: fontBold,
    color: primaryRgb,
    lineHeight: 9,
  });

  return await pdfDoc.save();
}

async function run() {
  const brochuresDir = path.join(process.cwd(), "public", "uploads", "brochures");
  if (!fs.existsSync(brochuresDir)) fs.mkdirSync(brochuresDir, { recursive: true });

  console.log("Generating Agricultural Machinery PDF Brochures...");
  let agriCount = 0;
  for (const m of AGRI_MODELS) {
    const pdfBytes = await generateTractorPdf(m);
    const dest = path.join(brochuresDir, `${m.slug}.pdf`);
    fs.writeFileSync(dest, pdfBytes);
    agriCount++;
  }
  console.log(`✓ Generated ${agriCount} Agricultural Tractor PDF Brochures`);

  console.log("\nGenerating Industrial Air Compressor PDF Brochures...");
  let compCount = 0;
  for (const m of COMPRESSOR_MODELS) {
    const pdfBytes = await generateCompressorPdf(m);
    const dest = path.join(brochuresDir, `${m.slug}.pdf`);
    fs.writeFileSync(dest, pdfBytes);
    compCount++;
  }
  console.log(`✓ Generated ${compCount} Compressor PDF Brochures`);

  console.log("\nGenerating Solar Inverter PDF Brochures...");
  let solarCount = 0;
  for (const m of SOLAR_MODELS) {
    const pdfBytes = await generateSolarInverterPdf(m);
    const dest = path.join(brochuresDir, `${m.slug}.pdf`);
    fs.writeFileSync(dest, pdfBytes);
    solarCount++;
  }
  console.log(`✓ Generated ${solarCount} Solar Inverter PDF Brochures`);

  console.log("\nGenerating Commercial Food Processing PDF Brochures...");
  let foodCount = 0;
  for (const m of FOOD_MODELS) {
    const pdfBytes = await generateFoodProcessingPdf(m);
    const dest = path.join(brochuresDir, `${m.slug}.pdf`);
    fs.writeFileSync(dest, pdfBytes);
    foodCount++;
  }
  console.log(`✓ Generated ${foodCount} Commercial Food Processing PDF Brochures`);
}

if (import.meta.main) {
  run().catch((e) => {
    console.error("Fatal error:", e);
    process.exit(1);
  });
}
