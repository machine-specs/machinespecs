import { PDFDocument, rgb, StandardFonts, PDFFont } from "pdf-lib";
import { CategorySpecSchema } from "../../src/lib/types";

export interface GenericPdfModelInput {
  categoryName: string;
  brandName: string;
  brandCountry?: string;
  modelCode: string;
  slug: string;
  seriesName: string;
  complianceStandard: string;
  primaryRatingValue: number;
  primaryRatingUnit: string;
  phaseOrPowerType: string;
  lengthMm: number;
  widthMm: number;
  heightMm: number;
  dryWeightKg: number;
  noiseLevelDba: number;
  specSchema: CategorySpecSchema;
  specs: Record<string, unknown>;
  consumables: Array<{
    partType: string;
    oemPartNumber: string;
    aftermarketEquivalents: string;
  }>;
}

function safeAscii(val: unknown): string {
  return String(val ?? "—")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function truncateToFit(text: string, font: PDFFont, size: number, maxWidth: number): string {
  let s = safeAscii(text);
  while (s.length > 3 && font.widthOfTextAtSize(s, size) > maxWidth) {
    s = s.slice(0, -4) + "...";
  }
  return s;
}

/**
 * Generates an A4 verified technical datasheet PDF for any machinery category
 * using the category's spec_schema_json, model specs_json, and consumables.
 */
export async function generateGenericModelPdf(input: GenericPdfModelInput): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  let page = pdfDoc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();

  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontMono = await pdfDoc.embedFont(StandardFonts.CourierBold);

  const primary = rgb(0.1, 0.14, 0.22);
  const accent = rgb(0.85, 0.47, 0.03);
  const darkGray = rgb(0.15, 0.15, 0.15);
  const medGray = rgb(0.4, 0.4, 0.4);
  const lightGray = rgb(0.95, 0.95, 0.95);
  const borderGray = rgb(0.82, 0.82, 0.82);

  // Header Banner
  page.drawRectangle({ x: 0, y: height - 60, width, height: 60, color: primary });
  page.drawText("MACHINESPECS.IN - VERIFIED OEM TECHNICAL DATASHEET", {
    x: 36,
    y: height - 24,
    size: 9,
    font: fontBold,
    color: rgb(1, 1, 1),
  });
  page.drawText(
    truncateToFit(
      `CATEGORY: ${input.categoryName.toUpperCase()} | STANDARD: ${input.complianceStandard}`,
      fontRegular,
      8,
      width - 200
    ),
    { x: 36, y: height - 42, size: 8, font: fontRegular, color: rgb(0.88, 0.9, 0.94) }
  );
  page.drawText("VERIFIED SPEC", {
    x: width - 120,
    y: height - 34,
    size: 9,
    font: fontMono,
    color: accent,
  });

  let y = height - 88;
  page.drawText(safeAscii(input.brandName.toUpperCase()), {
    x: 36,
    y,
    size: 10,
    font: fontBold,
    color: accent,
  });
  y -= 22;
  page.drawText(
    truncateToFit(
      `${input.modelCode} (${input.primaryRatingValue} ${input.primaryRatingUnit})`,
      fontBold,
      18,
      width - 72
    ),
    { x: 36, y, size: 18, font: fontBold, color: darkGray }
  );
  y -= 15;
  page.drawText(
    truncateToFit(
      `${input.seriesName} • ${input.phaseOrPowerType} • Origin: ${input.brandCountry || "India"}`,
      fontRegular,
      9,
      width - 72
    ),
    { x: 36, y, size: 9, font: fontRegular, color: medGray }
  );

  // KPI Box Strip
  y -= 16;
  const boxW = (width - 72 - 18) / 4;
  const kpis = [
    { label: "RATED CAPACITY", val: `${input.primaryRatingValue} ${input.primaryRatingUnit}` },
    { label: "COMPLIANCE", val: input.complianceStandard },
    { label: "DIMENSIONS (MM)", val: `${input.lengthMm}x${input.widthMm}x${input.heightMm}` },
    { label: "WEIGHT / NOISE", val: `${input.dryWeightKg} kg / ${input.noiseLevelDba} dB` },
  ];
  kpis.forEach((k, idx) => {
    const bx = 36 + idx * (boxW + 6);
    page.drawRectangle({
      x: bx,
      y: y - 34,
      width: boxW,
      height: 34,
      color: lightGray,
      borderColor: borderGray,
      borderWidth: 0.6,
    });
    page.drawText(k.label, { x: bx + 6, y: y - 11, size: 6.5, font: fontBold, color: medGray });
    page.drawText(truncateToFit(k.val, fontMono, 8.5, boxW - 12), {
      x: bx + 6,
      y: y - 25,
      size: 8.5,
      font: fontMono,
      color: darkGray,
    });
  });

  y -= 52;

  const ensureSpace = (needed: number) => {
    if (y - needed < 76) {
      page = pdfDoc.addPage([595.28, 841.89]);
      y = height - 48;
    }
  };

  // Spec Groups
  const groups = input.specSchema?.groups || [];
  for (const group of groups) {
    ensureSpace(44);
    page.drawRectangle({ x: 36, y: y - 16, width: width - 72, height: 16, color: primary });
    page.drawText(truncateToFit(group.name.toUpperCase(), fontBold, 8, width - 84), {
      x: 42,
      y: y - 11,
      size: 8,
      font: fontBold,
      color: rgb(1, 1, 1),
    });
    y -= 18;

    for (let i = 0; i < group.fields.length; i++) {
      const f = group.fields[i];
      ensureSpace(18);
      if (i % 2 === 0) {
        page.drawRectangle({ x: 36, y: y - 14, width: width - 72, height: 14, color: lightGray });
      }
      const raw = input.specs?.[f.key];
      const valStr =
        raw !== undefined && raw !== null && raw !== ""
          ? `${raw}${f.unit ? ` ${f.unit}` : ""}`
          : "OEM Standard";
      page.drawText(truncateToFit(f.label, fontRegular, 8, 260), {
        x: 42,
        y: y - 10,
        size: 8,
        font: fontRegular,
        color: darkGray,
      });
      page.drawText(truncateToFit(valStr, fontMono, 8, 240), {
        x: 315,
        y: y - 10,
        size: 8,
        font: fontMono,
        color: darkGray,
      });
      y -= 14;
    }
    y -= 10;
  }

  // Consumables Table
  if (input.consumables && input.consumables.length > 0) {
    ensureSpace(50);
    page.drawRectangle({ x: 36, y: y - 16, width: width - 72, height: 16, color: primary });
    page.drawText("CONSUMABLES & OEM SPARE PARTS CROSS-REFERENCE", {
      x: 42,
      y: y - 11,
      size: 8,
      font: fontBold,
      color: rgb(1, 1, 1),
    });
    y -= 18;

    for (let i = 0; i < input.consumables.length; i++) {
      const c = input.consumables[i];
      ensureSpace(18);
      if (i % 2 === 0) {
        page.drawRectangle({ x: 36, y: y - 14, width: width - 72, height: 14, color: lightGray });
      }
      page.drawText(truncateToFit(c.partType, fontRegular, 7.5, 160), {
        x: 42,
        y: y - 10,
        size: 7.5,
        font: fontRegular,
        color: darkGray,
      });
      page.drawText(truncateToFit(c.oemPartNumber, fontMono, 7.5, 140), {
        x: 210,
        y: y - 10,
        size: 7.5,
        font: fontMono,
        color: accent,
      });
      page.drawText(truncateToFit(c.aftermarketEquivalents, fontRegular, 7.5, 195), {
        x: 360,
        y: y - 10,
        size: 7.5,
        font: fontRegular,
        color: darkGray,
      });
      y -= 14;
    }
  }

  // Footer
  page.drawRectangle({
    x: 36,
    y: 28,
    width: width - 72,
    height: 36,
    color: lightGray,
    borderColor: borderGray,
    borderWidth: 0.5,
  });
  page.drawText(
    "MachineSpecs.in Verified Engineering Datasheet. All specifications sourced from OEM catalogs and brochures.",
    { x: 44, y: 47, size: 7, font: fontRegular, color: medGray }
  );
  page.drawText(`https://machinespecs.in | Datasheet ID: ${safeAscii(input.slug)}`, {
    x: 44,
    y: 35,
    size: 7,
    font: fontMono,
    color: darkGray,
  });

  return await pdfDoc.save();
}
