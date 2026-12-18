import fs from "fs";
import path from "path";

export interface ImageGeneratorOptions {
  brandSlug: string;
  brandName: string;
  modelCode: string;
  primaryRatingValue: number;
  primaryRatingUnit: string;
  complianceStandard: string;
  seriesName: string;
  lengthMm: number;
  widthMm: number;
  heightMm: number;
}

interface BrandColorTheme {
  primary: string;
  secondary: string;
  accent: string;
  trim: string;
  panelBg: string;
  badgeBg: string;
  badgeText: string;
}

const BRAND_THEMES: Record<string, BrandColorTheme> = {
  "kirloskar-koel": {
    primary: "#15803d", // KOEL Green
    secondary: "#166534",
    accent: "#eab308", // Yellow trim
    trim: "#052e16",
    panelBg: "#0f172a",
    badgeBg: "#14532d",
    badgeText: "#fef08a",
  },
  "cummins-india": {
    primary: "#dc2626", // Cummins Red
    secondary: "#b91c1c",
    accent: "#ffffff",
    trim: "#1e293b",
    panelBg: "#0f172a",
    badgeBg: "#991b1b",
    badgeText: "#ffffff",
  },
  "mahindra-powerol": {
    primary: "#b91c1c", // Mahindra Crimson
    secondary: "#991b1b",
    accent: "#f59e0b",
    trim: "#334155",
    panelBg: "#0f172a",
    badgeBg: "#7f1d1d",
    badgeText: "#fef3c7",
  },
  "ashok-leyland": {
    primary: "#2563eb", // Leyland Blue
    secondary: "#1d4ed8",
    accent: "#38bdf8",
    trim: "#1e293b",
    panelBg: "#0f172a",
    badgeBg: "#1e3a8a",
    badgeText: "#e0f2fe",
  },
  "tmtl-eicher": {
    primary: "#ea580c", // TMTL Orange
    secondary: "#c2410c",
    accent: "#fed7aa",
    trim: "#292524",
    panelBg: "#0c0a09",
    badgeBg: "#7c2d12",
    badgeText: "#ffedd5",
  },
  "baudouin-india": {
    primary: "#1e3a8a", // Baudouin Midnight Blue
    secondary: "#172554",
    accent: "#fbbf24",
    trim: "#0f172a",
    panelBg: "#030712",
    badgeBg: "#1e1b4b",
    badgeText: "#fde68a",
  },
  "elgi-equipments": {
    primary: "#dc2626", // ELGi Red
    secondary: "#991b1b",
    accent: "#ffffff",
    trim: "#18181b",
    panelBg: "#0f172a",
    badgeBg: "#7f1d1d",
    badgeText: "#ffffff",
  },
  "atlas-copco-india": {
    primary: "#eab308", // Atlas Copco Industrial Yellow
    secondary: "#ca8a04",
    accent: "#0f172a",
    trim: "#1e293b",
    panelBg: "#0f172a",
    badgeBg: "#854d0e",
    badgeText: "#fef08a",
  },
  "ingersoll-rand-india": {
    primary: "#ea580c", // Ingersoll Rand Orange
    secondary: "#c2410c",
    accent: "#fed7aa",
    trim: "#1e293b",
    panelBg: "#0f172a",
    badgeBg: "#9a3412",
    badgeText: "#ffedd5",
  },
  "kaeser-compressors": {
    primary: "#facc15", // Kaeser Yellow
    secondary: "#eab308",
    accent: "#18181b",
    trim: "#09090b",
    panelBg: "#18181b",
    badgeBg: "#a16207",
    badgeText: "#fef08a",
  },
  "chicago-pneumatic": {
    primary: "#b91c1c", // CP Red
    secondary: "#991b1b",
    accent: "#ffffff",
    trim: "#18181b",
    panelBg: "#0f172a",
    badgeBg: "#7f1d1d",
    badgeText: "#ffffff",
  },
  "mahindra-tractors": {
    primary: "#dc2626", // Mahindra Tractor Red
    secondary: "#991b1b",
    accent: "#ffffff",
    trim: "#18181b",
    panelBg: "#0f172a",
    badgeBg: "#7f1d1d",
    badgeText: "#ffffff",
  },
  "swaraj-tractors": {
    primary: "#1d4ed8", // Swaraj Blue
    secondary: "#1e3a8a",
    accent: "#dc2626", // Swaraj Red/White accents
    trim: "#0f172a",
    panelBg: "#020617",
    badgeBg: "#172554",
    badgeText: "#bfdbfe",
  },
  "john-deere-india": {
    primary: "#15803d", // John Deere Agricultural Green
    secondary: "#166534",
    accent: "#facc15", // John Deere Yellow
    trim: "#052e16",
    panelBg: "#0f172a",
    badgeBg: "#14532d",
    badgeText: "#fef08a",
  },
  "sonalika-tractors": {
    primary: "#0284c7", // Sonalika Royal Blue
    secondary: "#0369a1",
    accent: "#f59e0b",
    trim: "#0f172a",
    panelBg: "#030712",
    badgeBg: "#075985",
    badgeText: "#e0f2fe",
  },
  "massey-ferguson-india": {
    primary: "#dc2626", // Massey Ferguson Red
    secondary: "#b91c1c",
    accent: "#cbd5e1", // Silver trim
    trim: "#1e293b",
    panelBg: "#0f172a",
    badgeBg: "#991b1b",
    badgeText: "#ffffff",
  },
  "farmtrac-tractors": {
    primary: "#0369a1", // Farmtrac Ocean Blue
    secondary: "#075985",
    accent: "#f8fafc",
    trim: "#18181b",
    panelBg: "#0f172a",
    badgeBg: "#0c4a6e",
    badgeText: "#bae6fd",
  },
  "powertrac-tractors": {
    primary: "#0284c7", // Powertrac Blue
    secondary: "#0369a1",
    accent: "#eab308",
    trim: "#1e293b",
    panelBg: "#0f172a",
    badgeBg: "#075985",
    badgeText: "#fef08a",
  },
  "new-holland-india": {
    primary: "#1e40af", // New Holland Blue
    secondary: "#1e3a8a",
    accent: "#facc15", // New Holland Yellow leaf
    trim: "#0f172a",
    panelBg: "#020617",
    badgeBg: "#1e3a8a",
    badgeText: "#fef08a",
  },
  "eicher-tractors": {
    primary: "#ea580c", // Eicher Terracotta Red
    secondary: "#c2410c",
    accent: "#f1f5f9",
    trim: "#292524",
    panelBg: "#0c0a09",
    badgeBg: "#7c2d12",
    badgeText: "#ffedd5",
  },
  "sungrow-power": {
    primary: "#d97706", // Sungrow Amber/Orange
    secondary: "#b45309",
    accent: "#ffffff",
    trim: "#1e293b",
    panelBg: "#0f172a",
    badgeBg: "#92400e",
    badgeText: "#fef3c7",
  },
  "growatt-solar": {
    primary: "#10b981", // Growatt Green
    secondary: "#059669",
    accent: "#ffffff",
    trim: "#1e293b",
    panelBg: "#0f172a",
    badgeBg: "#065f46",
    badgeText: "#d1fae5",
  },
  "huawei-fusionsolar": {
    primary: "#dc2626", // Huawei Red
    secondary: "#b91c1c",
    accent: "#ffffff",
    trim: "#1e293b",
    panelBg: "#0f172a",
    badgeBg: "#991b1b",
    badgeText: "#ffffff",
  },
  "solis-inverters": {
    primary: "#2563eb", // Solis Blue
    secondary: "#1d4ed8",
    accent: "#ffffff",
    trim: "#1e293b",
    panelBg: "#0f172a",
    badgeBg: "#1e40af",
    badgeText: "#dbeafe",
  },
  "goodwe-solar": {
    primary: "#0284c7", // GoodWe Cyan/Blue
    secondary: "#0369a1",
    accent: "#f59e0b",
    trim: "#1e293b",
    panelBg: "#0f172a",
    badgeBg: "#075985",
    badgeText: "#e0f2fe",
  },
  "havells-solar": {
    primary: "#e11d48", // Havells Crimson
    secondary: "#be123c",
    accent: "#ffffff",
    trim: "#1e293b",
    panelBg: "#0f172a",
    badgeBg: "#9f1239",
    badgeText: "#ffe4e6",
  },
  "jas-enterprise": {
    primary: "#b91c1c", // Jas Crimson
    secondary: "#991b1b",
    accent: "#f59e0b",
    trim: "#1e293b",
    panelBg: "#0f172a",
    badgeBg: "#7f1d1d",
    badgeText: "#fef08a",
  },
  "butler-food-service": {
    primary: "#1e3a8a", // Butler Navy Blue
    secondary: "#172554",
    accent: "#38bdf8",
    trim: "#334155",
    panelBg: "#0f172a",
    badgeBg: "#1e40af",
    badgeText: "#e0f2fe",
  },
  "continental-equipment": {
    primary: "#0f766e", // Continental Teal
    secondary: "#115e59",
    accent: "#f59e0b",
    trim: "#1e293b",
    panelBg: "#0f172a",
    badgeBg: "#134e4a",
    badgeText: "#ccfbf1",
  },
  "hobart-india": {
    primary: "#c2410c", // Hobart Industrial Terracotta/Red
    secondary: "#9a3412",
    accent: "#fbbf24",
    trim: "#1e293b",
    panelBg: "#0f172a",
    badgeBg: "#7c2d12",
    badgeText: "#ffedd5",
  },
  "kalsi-machinery": {
    primary: "#15803d", // Kalsi Forest Green
    secondary: "#166534",
    accent: "#ea580c",
    trim: "#1e293b",
    panelBg: "#0f172a",
    badgeBg: "#14532d",
    badgeText: "#dcfce7",
  },
  "cookman-equipment": {
    primary: "#2563eb", // Cookman Royal Blue
    secondary: "#1d4ed8",
    accent: "#f97316",
    trim: "#1e293b",
    panelBg: "#0f172a",
    badgeBg: "#1e40af",
    badgeText: "#dbeafe",
  },
};

const DEFAULT_THEME: BrandColorTheme = {
  primary: "#475569",
  secondary: "#334155",
  accent: "#f59e0b",
  trim: "#1e293b",
  panelBg: "#0f172a",
  badgeBg: "#0f172a",
  badgeText: "#f8fafc",
};

export function generateGeneratorCanopySvg(opts: ImageGeneratorOptions): string {
  if (opts.brandSlug.includes("jas") || opts.brandSlug.includes("butler") || opts.brandSlug.includes("continental") || opts.brandSlug.includes("hobart") || opts.brandSlug.includes("kalsi") || opts.brandSlug.includes("cookman")) {
    return generateFoodProcessingSvg(opts);
  }
  if (opts.primaryRatingUnit === "HP") {
    return generateTractorSvg(opts);
  }
  if (opts.brandSlug.includes("solar") || opts.brandSlug.includes("sungrow") || opts.brandSlug.includes("growatt") || opts.brandSlug.includes("huawei") || opts.brandSlug.includes("solis") || opts.brandSlug.includes("goodwe") || opts.brandSlug.includes("havells")) {
    return generateSolarInverterSvg(opts);
  }

  const theme = BRAND_THEMES[opts.brandSlug] || DEFAULT_THEME;
  const ratingText = `${opts.primaryRatingValue} ${opts.primaryRatingUnit}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>

    <linearGradient id="canopyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${theme.primary}"/>
      <stop offset="100%" stop-color="${theme.secondary}"/>
    </linearGradient>

    <linearGradient id="baseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#334155"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>

    <linearGradient id="metalTrim" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#94a3b8"/>
      <stop offset="50%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#64748b"/>
    </linearGradient>

    <linearGradient id="silencerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#475569"/>
      <stop offset="50%" stop-color="#cbd5e1"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>

    <filter id="dropShadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#000000" flood-opacity="0.6"/>
    </filter>

    <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <rect width="800" height="500" rx="16" fill="url(#bgGrad)"/>
  
  <g opacity="0.08" stroke="#ffffff" stroke-width="1">
    <line x1="50" y1="0" x2="50" y2="500"/>
    <line x1="150" y1="0" x2="150" y2="500"/>
    <line x1="250" y1="0" x2="250" y2="500"/>
    <line x1="350" y1="0" x2="350" y2="500"/>
    <line x1="450" y1="0" x2="450" y2="500"/>
    <line x1="550" y1="0" x2="550" y2="500"/>
    <line x1="650" y1="0" x2="650" y2="500"/>
    <line x1="750" y1="0" x2="750" y2="500"/>
    <line x1="0" y1="100" x2="800" y2="100"/>
    <line x1="0" y1="200" x2="800" y2="200"/>
    <line x1="0" y1="300" x2="800" y2="300"/>
    <line x1="0" y1="400" x2="800" y2="400"/>
  </g>

  <ellipse cx="400" cy="445" rx="340" ry="25" fill="#000000" opacity="0.75" />

  <g filter="url(#dropShadow)">
    <g>
      <rect x="530" y="65" width="34" height="60" rx="4" fill="url(#silencerGrad)"/>
      <rect x="524" y="115" width="46" height="8" rx="2" fill="#334155" stroke="#64748b" stroke-width="1"/>
      <rect x="526" y="75" width="42" height="6" rx="2" fill="#334155"/>
      <path d="M520,65 L574,65 L566,54 L528,54 Z" fill="#64748b" stroke="#94a3b8" stroke-width="1"/>
      <circle cx="547" cy="95" r="8" fill="#f59e0b"/>
      <path d="M547,90 L551,98 L543,98 Z" fill="#000000"/>
    </g>

    <path d="M120,125 L135,110 L150,125 Z" fill="#64748b" stroke="#334155" stroke-width="2"/>
    <circle cx="135" cy="118" r="4.5" fill="#0f172a"/>

    <path d="M650,125 L665,110 L680,125 Z" fill="#64748b" stroke="#334155" stroke-width="2"/>
    <circle cx="665" cy="118" r="4.5" fill="#0f172a"/>

    <path d="M110,140 L130,125 L670,125 L690,140 Z" fill="${theme.secondary}" stroke="${theme.trim}" stroke-width="2"/>
    <line x1="130" y1="125" x2="670" y2="125" stroke="${theme.accent}" stroke-width="3" opacity="0.8"/>

    <rect x="110" y="140" width="580" height="255" rx="10" fill="url(#canopyGrad)" stroke="${theme.trim}" stroke-width="3"/>

    <rect x="125" y="155" width="115" height="225" rx="6" fill="#0f172a" stroke="#334155" stroke-width="2"/>
    <g stroke="${theme.accent}" stroke-width="2.5" opacity="0.65">
      <line x1="135" y1="175" x2="230" y2="175"/>
      <line x1="135" y1="195" x2="230" y2="195"/>
      <line x1="135" y1="215" x2="230" y2="215"/>
      <line x1="135" y1="235" x2="230" y2="235"/>
      <line x1="135" y1="255" x2="230" y2="255"/>
      <line x1="135" y1="275" x2="230" y2="275"/>
      <line x1="135" y1="295" x2="230" y2="295"/>
      <line x1="135" y1="315" x2="230" y2="315"/>
      <line x1="135" y1="335" x2="230" y2="335"/>
      <line x1="135" y1="355" x2="230" y2="355"/>
    </g>

    <rect x="255" y="155" width="200" height="225" rx="6" fill="${theme.primary}" stroke="#0f172a" stroke-width="2"/>
    <rect x="265" y="165" width="180" height="205" rx="4" fill="none" stroke="${theme.secondary}" stroke-width="2"/>
    <rect x="425" y="260" width="12" height="30" rx="3" fill="url(#metalTrim)" stroke="#1e293b" stroke-width="1.5"/>
    <circle cx="431" cy="275" r="3" fill="#0f172a"/>

    <rect x="470" y="155" width="205" height="225" rx="6" fill="${theme.primary}" stroke="#0f172a" stroke-width="2"/>
    <rect x="480" y="165" width="185" height="205" rx="4" fill="none" stroke="${theme.secondary}" stroke-width="2"/>
    <rect x="485" y="260" width="12" height="30" rx="3" fill="url(#metalTrim)" stroke="#1e293b" stroke-width="1.5"/>
    <circle cx="491" cy="275" r="3" fill="#0f172a"/>

    <rect x="520" y="175" width="135" height="75" rx="6" fill="${theme.panelBg}" stroke="#475569" stroke-width="3"/>
    <rect x="532" y="185" width="85" height="35" rx="3" fill="#064e3b" stroke="#10b981" stroke-width="1"/>
    <text x="536" y="197" font-family="monospace" font-size="9" font-weight="bold" fill="#34d399">415V  50Hz</text>
    <text x="536" y="210" font-family="monospace" font-size="8" font-weight="bold" fill="#a7f3d0">AUTO: READY</text>
    <circle cx="630" cy="192" r="4" fill="#22c55e" filter="url(#softGlow)"/>
    <circle cx="630" cy="205" r="4" fill="#f59e0b"/>
    <circle cx="542" cy="235" r="5" fill="#334155"/>
    <circle cx="560" cy="235" r="5" fill="#334155"/>
    <circle cx="578" cy="235" r="5" fill="#22c55e"/>
    <circle cx="596" cy="235" r="5" fill="#ef4444"/>

    <circle cx="640" cy="275" r="14" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
    <circle cx="640" cy="275" r="10" fill="#dc2626" stroke="#991b1b" stroke-width="1.5"/>
    <text x="640" y="278" font-family="sans-serif" font-size="6" font-weight="bold" fill="#ffffff" text-anchor="middle">STOP</text>

    <g transform="translate(275, 185)">
      <rect x="0" y="0" width="160" height="28" rx="4" fill="${theme.badgeBg}" stroke="${theme.accent}" stroke-width="1.5"/>
      <text x="80" y="18" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="900" fill="${theme.badgeText}" text-anchor="middle" letter-spacing="0.5">
        ${opts.brandName.toUpperCase()}
      </text>

      <text x="80" y="42" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#f8fafc" text-anchor="middle" opacity="0.9">
        ${opts.seriesName}
      </text>

      <rect x="15" y="55" width="130" height="22" rx="11" fill="#0f172a" stroke="#475569" stroke-width="1"/>
      <text x="80" y="70" font-family="monospace" font-size="11" font-weight="bold" fill="#38bdf8" text-anchor="middle">
        ${opts.modelCode}
      </text>
    </g>

    <g transform="translate(275, 290)">
      <rect x="0" y="0" width="110" height="24" rx="4" fill="#052e16" stroke="#22c55e" stroke-width="1.5"/>
      <text x="55" y="16" font-family="system-ui, sans-serif" font-size="10" font-weight="bold" fill="#4ade80" text-anchor="middle">
        ✓ ${opts.complianceStandard}
      </text>
    </g>

    <g transform="translate(525, 290)">
      <rect x="0" y="0" width="130" height="30" rx="6" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
      <text x="65" y="20" font-family="monospace" font-size="15" font-weight="900" fill="#fbbf24" text-anchor="middle">
        ${ratingText}
      </text>
    </g>

    <rect x="90" y="390" width="620" height="42" rx="6" fill="url(#baseGrad)" stroke="#1e293b" stroke-width="3"/>
    <rect x="220" y="402" width="70" height="22" rx="4" fill="#020617" stroke="#475569" stroke-width="2"/>
    <rect x="510" y="402" width="70" height="22" rx="4" fill="#020617" stroke="#475569" stroke-width="2"/>

    <rect x="115" y="430" width="40" height="10" rx="2" fill="#0f172a"/>
    <rect x="300" y="430" width="40" height="10" rx="2" fill="#0f172a"/>
    <rect x="460" y="430" width="40" height="10" rx="2" fill="#0f172a"/>
    <rect x="645" y="430" width="40" height="10" rx="2" fill="#0f172a"/>
  </g>

  <g transform="translate(35, 35)">
    <text x="0" y="0" font-family="monospace" font-size="11" font-weight="bold" fill="#94a3b8" letter-spacing="1">
      GENSET CANOPY PACKAGE
    </text>
    <text x="0" y="16" font-family="monospace" font-size="10" fill="#64748b">
      ${opts.lengthMm} x ${opts.widthMm} x ${opts.heightMm} mm
    </text>
  </g>

  <g transform="translate(765, 35)" text-anchor="end">
    <text x="0" y="0" font-family="system-ui, sans-serif" font-size="10" font-weight="bold" fill="#38bdf8">
      MACHINESPECS.IN VERIFIED
    </text>
    <text x="0" y="14" font-family="system-ui, sans-serif" font-size="9" fill="#64748b">
      Official OEM Architecture
    </text>
  </g>
</svg>`;
}

export function saveGeneratorSvg(
  opts: ImageGeneratorOptions,
  destFolder: string,
  filename: string
): string {
  if (!fs.existsSync(destFolder)) {
    fs.mkdirSync(destFolder, { recursive: true });
  }

  const svgContent = generateGeneratorCanopySvg(opts);
  const filePath = path.join(destFolder, filename);
  fs.writeFileSync(filePath, svgContent, "utf8");
  return filePath;
}

export function generateTractorSvg(opts: ImageGeneratorOptions): string {
  const theme = BRAND_THEMES[opts.brandSlug] || DEFAULT_THEME;
  const ratingText = `${opts.primaryRatingValue} ${opts.primaryRatingUnit}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>

    <linearGradient id="bonnetGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${theme.primary}"/>
      <stop offset="100%" stop-color="${theme.secondary}"/>
    </linearGradient>

    <linearGradient id="chassisGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#334155"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>

    <linearGradient id="tireGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#27272a"/>
      <stop offset="100%" stop-color="#09090b"/>
    </linearGradient>

    <linearGradient id="rimGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#cbd5e1"/>
      <stop offset="50%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#94a3b8"/>
    </linearGradient>

    <linearGradient id="headlightBeam" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="#fde047" stop-opacity="0"/>
    </linearGradient>

    <filter id="dropShadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#000000" flood-opacity="0.65"/>
    </filter>

    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="4" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Studio Blueprint Backdrop -->
  <rect width="800" height="500" rx="16" fill="url(#bgGrad)"/>
  
  <g opacity="0.08" stroke="#ffffff" stroke-width="1">
    <line x1="50" y1="0" x2="50" y2="500"/>
    <line x1="150" y1="0" x2="150" y2="500"/>
    <line x1="250" y1="0" x2="250" y2="500"/>
    <line x1="350" y1="0" x2="350" y2="500"/>
    <line x1="450" y1="0" x2="450" y2="500"/>
    <line x1="550" y1="0" x2="550" y2="500"/>
    <line x1="650" y1="0" x2="650" y2="500"/>
    <line x1="750" y1="0" x2="750" y2="500"/>
    <line x1="0" y1="100" x2="800" y2="100"/>
    <line x1="0" y1="200" x2="800" y2="200"/>
    <line x1="0" y1="300" x2="800" y2="300"/>
    <line x1="0" y1="400" x2="800" y2="400"/>
  </g>

  <!-- Ground Contact Shadow -->
  <ellipse cx="430" cy="445" rx="330" ry="22" fill="#000000" opacity="0.8" />

  <!-- MAIN TRACTOR ASSEMBLY -->
  <g filter="url(#dropShadow)">
    <!-- Headlight Beam -->
    <polygon points="685,295 790,260 790,360 685,325" fill="url(#headlightBeam)" />

    <!-- 3-Point Hitch & Rear Drawbar (Left) -->
    <rect x="140" y="360" width="45" height="12" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.5"/>
    <line x1="145" y1="340" x2="185" y2="370" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
    <line x1="150" y1="380" x2="195" y2="370" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
    <circle cx="145" cy="340" r="5" fill="#f59e0b"/>
    <circle cx="150" cy="380" r="5" fill="#f59e0b"/>

    <!-- ROPS (Roll Over Protective Structure) & Sun Canopy -->
    <!-- Rear Roll Bar Arch -->
    <path d="M225,340 L225,145 Q225,130 240,130 L360,130 Q375,130 375,145 L375,260" fill="none" stroke="${theme.trim}" stroke-width="12" stroke-linecap="round"/>
    <path d="M225,340 L225,145 Q225,130 240,130 L360,130 Q375,130 375,145 L375,260" fill="none" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
    <!-- Canopy Fiber Roof -->
    <path d="M205,128 L390,128 Q400,128 395,138 L215,138 Q200,138 205,128 Z" fill="${theme.primary}" stroke="${theme.secondary}" stroke-width="2"/>
    <line x1="210" y1="133" x2="390" y2="133" stroke="${theme.accent}" stroke-width="3" opacity="0.8"/>

    <!-- Operator Seat & Platform -->
    <rect x="250" y="300" width="75" height="25" rx="3" fill="#1e293b"/>
    <!-- Driver Seat -->
    <path d="M260,300 L260,265 Q260,250 275,250 L290,250 L290,285 L305,285 Q310,285 310,295 L310,300 Z" fill="#09090b" stroke="#27272a" stroke-width="2"/>
    <circle cx="280" cy="275" r="3" fill="#ef4444"/>

    <!-- Steering Column & Wheel -->
    <line x1="385" y1="290" x2="355" y2="235" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="350" cy="230" rx="18" ry="6" fill="#09090b" stroke="#cbd5e1" stroke-width="2.5" transform="rotate(-25 350 230)"/>

    <!-- Cast Iron Heavy Chassis & Transmission Case -->
    <rect x="250" y="325" width="370" height="65" rx="8" fill="url(#chassisGrad)" stroke="#1e293b" stroke-width="3"/>
    <circle cx="440" cy="355" r="16" fill="#0f172a" stroke="#475569" stroke-width="2"/>
    <circle cx="530" cy="360" r="12" fill="#0f172a" stroke="#475569" stroke-width="2"/>

    <!-- Engine Bonnet / Hood (Main Tractor Body) -->
    <path d="M365,245 L590,245 Q640,245 670,270 L685,295 L685,345 L365,345 Z" fill="url(#bonnetGrad)" stroke="${theme.trim}" stroke-width="3"/>
    
    <!-- Bonnet Side Styling Louvers / Decal Stripe -->
    <path d="M380,260 L620,260 L635,275 L380,275 Z" fill="${theme.secondary}" opacity="0.6"/>
    <line x1="385" y1="267" x2="615" y2="267" stroke="${theme.accent}" stroke-width="3.5"/>
    <g stroke="#ffffff" stroke-width="1.5" opacity="0.4">
      <line x1="430" y1="285" x2="480" y2="285"/>
      <line x1="430" y1="295" x2="480" y2="295"/>
      <line x1="430" y1="305" x2="480" y2="305"/>
      <line x1="500" y1="285" x2="550" y2="285"/>
      <line x1="500" y1="295" x2="550" y2="295"/>
      <line x1="500" y1="305" x2="550" y2="305"/>
    </g>

    <!-- Front Grille & Headlight Unit -->
    <path d="M670,270 L685,295 L685,340 L660,340 Z" fill="#09090b" stroke="#334155" stroke-width="2"/>
    <line x1="675" y1="295" x2="675" y2="335" stroke="#475569" stroke-width="2"/>
    <line x1="680" y1="298" x2="680" y2="335" stroke="#475569" stroke-width="2"/>
    
    <!-- Twin Front Headlights with Lens Glow -->
    <rect x="672" y="280" width="12" height="18" rx="3" fill="#fef08a" stroke="#eab308" stroke-width="1.5" filter="url(#glow)"/>
    <circle cx="678" cy="289" r="3.5" fill="#ffffff"/>

    <!-- Exhaust Muffler & Upright Stack (Vertical Silencer) -->
    <rect x="440" y="105" width="14" height="140" rx="3" fill="#18181b" stroke="#3f3f46" stroke-width="1.5"/>
    <!-- Exhaust Rain Flap -->
    <ellipse cx="447" cy="105" rx="9" ry="3" fill="#71717a"/>
    <line x1="447" y1="105" x2="455" y2="95" stroke="#71717a" stroke-width="2.5"/>
    <rect x="435" y="160" width="24" height="60" rx="6" fill="#27272a" stroke="#52525b" stroke-width="1.5"/>

    <!-- Air Intake Snorkel / Pre-cleaner Bowl -->
    <rect x="580" y="150" width="10" height="95" rx="2" fill="#18181b"/>
    <ellipse cx="585" cy="148" rx="14" ry="7" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5"/>
    <path d="M573,148 L576,136 L594,136 L597,148 Z" fill="#0369a1"/>

    <!-- Front Wheel Assembly (Steering Tire, 6.00-16 / 4WD) -->
    <g transform="translate(615, 370)">
      <!-- Outer Tire Rubber -->
      <circle cx="0" cy="0" r="54" fill="url(#tireGrad)" stroke="#18181b" stroke-width="3"/>
      <!-- Tire Tread Pattern Ribs -->
      <g stroke="#3f3f46" stroke-width="3" opacity="0.6">
        <line x1="0" y1="-54" x2="0" y2="-44"/>
        <line x1="38" y1="-38" x2="31" y2="-31"/>
        <line x1="54" y1="0" x2="44" y2="0"/>
        <line x1="38" y1="38" x2="31" y2="31"/>
        <line x1="0" y1="54" x2="0" y2="44"/>
        <line x1="-38" y1="38" x2="-31" y2="31"/>
        <line x1="-54" y1="0" x2="-44" y2="0"/>
        <line x1="-38" y1="-38" x2="-31" y2="-31"/>
      </g>
      <!-- Wheel Rim -->
      <circle cx="0" cy="0" r="32" fill="${theme.secondary}" stroke="#e2e8f0" stroke-width="3"/>
      <!-- Hub & Lug Nuts -->
      <circle cx="0" cy="0" r="14" fill="#09090b" stroke="#71717a" stroke-width="2"/>
      <circle cx="0" cy="-7" r="2.5" fill="#f8fafc"/>
      <circle cx="6" cy="-3" r="2.5" fill="#f8fafc"/>
      <circle cx="6" cy="4" r="2.5" fill="#f8fafc"/>
      <circle cx="0" cy="7" r="2.5" fill="#f8fafc"/>
      <circle cx="-6" cy="4" r="2.5" fill="#f8fafc"/>
      <circle cx="-6" cy="-3" r="2.5" fill="#f8fafc"/>
    </g>

    <!-- Rear Mudguard / Fender -->
    <path d="M165,335 A95,95 0 0,1 345,290 L345,340 A85,85 0 0,0 175,340 Z" fill="${theme.primary}" stroke="${theme.trim}" stroke-width="3"/>

    <!-- Rear Drive Wheel Assembly (High Lug Tractor Tire, 14.9-28 / 16.9-28) -->
    <g transform="translate(255, 335)">
      <!-- Outer Heavy Rubber Tire -->
      <circle cx="0" cy="0" r="92" fill="url(#tireGrad)" stroke="#09090b" stroke-width="4"/>
      
      <!-- Deep Agricultural Chevron Lug Treads (12 Lugs) -->
      <g fill="#3f3f46">
        <polygon points="-8,-92 8,-92 0,-76" />
        <polygon points="41,-82 53,-72 38,-65" />
        <polygon points="78,-48 85,-35 68,-38" />
        <polygon points="92,-8 92,8 76,0" />
        <polygon points="82,41 72,53 65,38" />
        <polygon points="48,78 35,85 38,68" />
        <polygon points="-8,92 8,92 0,76" />
        <polygon points="-53,72 -41,82 -38,65" />
        <polygon points="-85,35 -78,48 -68,38" />
        <polygon points="-92,-8 -92,8 -76,0" />
        <polygon points="-72,-53 -82,-41 -65,-38" />
        <polygon points="-35,-85 -48,-78 -38,-68" />
      </g>

      <!-- Steel Heavy Rim -->
      <circle cx="0" cy="0" r="56" fill="url(#rimGrad)" stroke="#334155" stroke-width="3"/>
      <circle cx="0" cy="0" r="48" fill="${theme.secondary}" stroke="#1e293b" stroke-width="2"/>
      
      <!-- Heavy Cast Iron Axle Hub -->
      <circle cx="0" cy="0" r="24" fill="#09090b" stroke="#94a3b8" stroke-width="3"/>
      <!-- Wheel Studs -->
      <circle cx="0" cy="-14" r="3.5" fill="#f8fafc"/>
      <circle cx="12" cy="-7" r="3.5" fill="#f8fafc"/>
      <circle cx="12" cy="7" r="3.5" fill="#f8fafc"/>
      <circle cx="0" cy="14" r="3.5" fill="#f8fafc"/>
      <circle cx="-12" cy="7" r="3.5" fill="#f8fafc"/>
      <circle cx="-12" cy="-7" r="3.5" fill="#f8fafc"/>
      <circle cx="0" cy="0" r="7" fill="#475569"/>
    </g>

    <!-- OEM BRANDING BADGE ON BONNET -->
    <g transform="translate(390, 305)">
      <rect x="0" y="0" width="150" height="26" rx="4" fill="${theme.badgeBg}" stroke="${theme.accent}" stroke-width="1.5"/>
      <text x="75" y="17" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="${theme.badgeText}" text-anchor="middle" letter-spacing="0.5">
        ${opts.brandName.toUpperCase()}
      </text>
    </g>

    <!-- Model Code Tag -->
    <g transform="translate(545, 305)">
      <rect x="0" y="0" width="110" height="26" rx="4" fill="#09090b" stroke="#475569" stroke-width="1.5"/>
      <text x="55" y="17" font-family="monospace" font-size="11" font-weight="700" fill="#f8fafc" text-anchor="middle">
        ${opts.modelCode}
      </text>
    </g>

    <!-- RATING TIER BADGE -->
    <g transform="translate(650, 160)">
      <rect x="0" y="0" width="115" height="48" rx="6" fill="#0f172a" stroke="${theme.accent}" stroke-width="2"/>
      <text x="57" y="24" font-family="monospace" font-size="16" font-weight="900" fill="#f8fafc" text-anchor="middle">
        ${ratingText}
      </text>
      <text x="57" y="40" font-family="monospace" font-size="10" font-weight="bold" fill="#38bdf8" text-anchor="middle">
        ${opts.complianceStandard}
      </text>
    </g>
  </g>

  <!-- TECHNICAL BLUEPRINT LABELS -->
  <g transform="translate(35, 35)">
    <text x="0" y="0" font-family="monospace" font-size="11" font-weight="bold" fill="#94a3b8" letter-spacing="1">
      AGRICULTURAL MACHINERY • TRACTOR BLUEPRINT
    </text>
    <text x="0" y="16" font-family="monospace" font-size="10" fill="#64748b">
      ${opts.lengthMm} x ${opts.widthMm} x ${opts.heightMm} mm • ${opts.seriesName}
    </text>
  </g>

  <g transform="translate(765, 35)" text-anchor="end">
    <text x="0" y="0" font-family="system-ui, sans-serif" font-size="10" font-weight="bold" fill="#22c55e">
      MACHINESPECS.IN VERIFIED
    </text>
    <text x="0" y="14" font-family="system-ui, sans-serif" font-size="9" fill="#64748b">
      OEM Type-Approved Spec
    </text>
  </g>
</svg>`;
}

export function generateSolarInverterSvg(opts: ImageGeneratorOptions): string {
  const theme = BRAND_THEMES[opts.brandSlug] || DEFAULT_THEME;
  const ratingText = `${opts.primaryRatingValue} ${opts.primaryRatingUnit}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#090d16"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>

    <!-- Blueprint Grid -->
    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" stroke-width="0.7" opacity="0.6"/>
    </pattern>

    <linearGradient id="inverterBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="50%" stop-color="#e2e8f0"/>
      <stop offset="100%" stop-color="#cbd5e1"/>
    </linearGradient>

    <linearGradient id="heatSinkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#334155"/>
      <stop offset="50%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>

    <linearGradient id="screenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>

    <linearGradient id="brandAccentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${theme.primary}"/>
      <stop offset="100%" stop-color="${theme.secondary}"/>
    </linearGradient>

    <filter id="solarGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Background Canvas -->
  <rect width="800" height="500" fill="url(#bgGrad)" />
  <rect width="800" height="500" fill="url(#grid)" />

  <!-- Wall-Mount Shadow -->
  <rect x="220" y="85" width="360" height="360" rx="20" fill="#000000" opacity="0.45" filter="url(#solarGlow)"/>

  <!-- SOLAR INVERTER CHASSIS ASSEMBLY -->
  <g transform="translate(230, 75)">
    <!-- Rear Heavy-Duty Cast Aluminum Heat Sink Fins (Left & Right) -->
    <!-- Left Fins -->
    <g fill="url(#heatSinkGrad)">
      <rect x="-18" y="40" width="18" height="260" rx="3"/>
      <line x1="-12" y1="50" x2="-12" y2="290" stroke="#475569" stroke-width="2"/>
      <line x1="-6" y1="45" x2="-6" y2="295" stroke="#475569" stroke-width="2"/>
    </g>
    <!-- Right Fins -->
    <g fill="url(#heatSinkGrad)">
      <rect x="340" y="40" width="18" height="260" rx="3"/>
      <line x1="346" y1="50" x2="346" y2="290" stroke="#475569" stroke-width="2"/>
      <line x1="352" y1="45" x2="352" y2="295" stroke="#475569" stroke-width="2"/>
    </g>

    <!-- Main Inverter Body (Enclosure IP65/IP66) -->
    <rect x="0" y="20" width="340" height="310" rx="16" fill="url(#inverterBodyGrad)" stroke="#94a3b8" stroke-width="1.5"/>

    <!-- Top Ergonomic Handle / Heat Dissipation Hood -->
    <path d="M 40 20 L 70 5 L 270 5 L 300 20 Z" fill="#334155" stroke="#64748b" stroke-width="1"/>

    <!-- Brand Decorative Accent Stripe -->
    <rect x="0" y="35" width="340" height="8" fill="url(#brandAccentGrad)"/>

    <!-- Upper Brand Badge Header -->
    <g transform="translate(25, 55)">
      <rect x="0" y="0" width="130" height="26" rx="4" fill="${theme.badgeBg}" stroke="${theme.primary}" stroke-width="1"/>
      <text x="65" y="17" font-family="system-ui, sans-serif" font-size="10" font-weight="900" fill="${theme.badgeText}" text-anchor="middle" letter-spacing="0.5">
        ${opts.brandName.toUpperCase()}
      </text>
    </g>

    <!-- Series & Model Tag -->
    <g transform="translate(165, 55)">
      <rect x="0" y="0" width="150" height="26" rx="4" fill="#0f172a" stroke="#334155" stroke-width="1"/>
      <text x="75" y="17" font-family="monospace" font-size="10" font-weight="700" fill="#f8fafc" text-anchor="middle">
        ${opts.modelCode}
      </text>
    </g>

    <!-- Center High-Tech OLED / LCD Digital Display -->
    <g transform="translate(45, 100)">
      <!-- Outer Bezel -->
      <rect x="0" y="0" width="250" height="110" rx="10" fill="url(#screenGrad)" stroke="#475569" stroke-width="2"/>
      
      <!-- Display Header Status -->
      <circle cx="20" cy="20" r="5" fill="#22c55e" filter="url(#solarGlow)"/>
      <text x="32" y="23" font-family="monospace" font-size="9" font-weight="bold" fill="#22c55e">GRID CONNECTED</text>
      
      <circle cx="160" cy="20" r="4" fill="#38bdf8"/>
      <text x="170" y="23" font-family="monospace" font-size="9" fill="#38bdf8">MPPT ACTIVE</text>

      <!-- Center Power Generation Indicator -->
      <text x="125" y="65" font-family="monospace" font-size="28" font-weight="900" fill="#f8fafc" text-anchor="middle">
        ${opts.primaryRatingValue} <tspan font-size="16" fill="${theme.primary}">${opts.primaryRatingUnit}</tspan>
      </text>

      <!-- Waveform & Efficiency Metrics -->
      <path d="M 30 85 Q 50 75 70 85 T 110 85 T 150 85 T 190 85 T 220 85" fill="none" stroke="#eab308" stroke-width="2"/>
      <text x="125" y="100" font-family="monospace" font-size="9" fill="#94a3b8" text-anchor="middle">
        η MAX: 98.8% • PF: 1.00 • THDi &lt; 3%
      </text>
    </g>

    <!-- Lower Operational Controls & Status LED Array -->
    <g transform="translate(45, 230)">
      <!-- Status LEDs -->
      <g transform="translate(10, 10)">
        <circle cx="0" cy="0" r="4" fill="#22c55e"/>
        <text x="10" y="3" font-family="monospace" font-size="8" fill="#475569">RUN</text>

        <circle cx="50" cy="0" r="4" fill="#ef4444" opacity="0.3"/>
        <text x="60" y="3" font-family="monospace" font-size="8" fill="#475569">FAULT</text>

        <circle cx="110" cy="0" r="4" fill="#3b82f6"/>
        <text x="120" y="3" font-family="monospace" font-size="8" fill="#475569">COM</text>
      </g>

      <!-- Rotary DC Isolator Switch -->
      <g transform="translate(195, 10)">
        <circle cx="15" cy="0" r="16" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
        <circle cx="15" cy="0" r="12" fill="#0f172a"/>
        <rect x="13" y="-10" width="4" height="20" rx="2" fill="#ef4444"/>
        <text x="15" y="-18" font-family="monospace" font-size="7" font-weight="bold" fill="#64748b" text-anchor="middle">DC SWITCH</text>
        <text x="35" y="3" font-family="monospace" font-size="7" font-weight="bold" fill="#22c55e">ON</text>
      </g>
    </g>

    <!-- Inverter Bottom Connection Compartment (MC4 & AC Glands) -->
    <g transform="translate(0, 290)">
      <rect x="10" y="0" width="320" height="40" rx="6" fill="#1e293b" stroke="#475569" stroke-width="1"/>
      
      <!-- MC4 Input Connectors (Array of 8) -->
      <g transform="translate(30, 12)">
        <rect x="0" y="0" width="10" height="18" rx="2" fill="#09090b" stroke="#64748b" stroke-width="0.8"/>
        <rect x="16" y="0" width="10" height="18" rx="2" fill="#09090b" stroke="#64748b" stroke-width="0.8"/>
        <rect x="32" y="0" width="10" height="18" rx="2" fill="#09090b" stroke="#64748b" stroke-width="0.8"/>
        <rect x="48" y="0" width="10" height="18" rx="2" fill="#09090b" stroke="#64748b" stroke-width="0.8"/>
        <rect x="64" y="0" width="10" height="18" rx="2" fill="#09090b" stroke="#64748b" stroke-width="0.8"/>
        <rect x="80" y="0" width="10" height="18" rx="2" fill="#09090b" stroke="#64748b" stroke-width="0.8"/>
        <rect x="96" y="0" width="10" height="18" rx="2" fill="#09090b" stroke="#64748b" stroke-width="0.8"/>
        <rect x="112" y="0" width="10" height="18" rx="2" fill="#09090b" stroke="#64748b" stroke-width="0.8"/>
        <text x="56" y="28" font-family="monospace" font-size="7" fill="#94a3b8" text-anchor="middle">PV DC INPUT (MC4)</text>
      </g>

      <!-- Communication Port (WiFi/LAN/4G Dongle) -->
      <g transform="translate(180, 8)">
        <rect x="0" y="0" width="28" height="24" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1"/>
        <text x="14" y="15" font-family="monospace" font-size="7" font-weight="bold" fill="#38bdf8" text-anchor="middle">COM</text>
      </g>

      <!-- AC Output Cable Gland -->
      <g transform="translate(240, 6)">
        <rect x="0" y="0" width="45" height="28" rx="5" fill="#09090b" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="22" cy="14" r="8" fill="#334155"/>
        <text x="22" y="37" font-family="monospace" font-size="7" fill="#94a3b8" text-anchor="middle">AC GRID</text>
      </g>
    </g>
  </g>

  <!-- LEFT TECHNICAL SPECIFICATION BADGE -->
  <g transform="translate(35, 120)">
    <rect x="0" y="0" width="150" height="190" rx="8" fill="#0b1120" stroke="#1e293b" stroke-width="1.5"/>
    <rect x="0" y="0" width="150" height="28" rx="8" fill="#0f172a"/>
    <text x="15" y="18" font-family="monospace" font-size="10" font-weight="bold" fill="#94a3b8">ENGINEERING SPECS</text>

    <text x="15" y="50" font-family="system-ui, sans-serif" font-size="9" fill="#64748b">AC RATED POWER</text>
    <text x="15" y="65" font-family="monospace" font-size="14" font-weight="bold" fill="#f8fafc">${ratingText}</text>

    <text x="15" y="90" font-family="system-ui, sans-serif" font-size="9" fill="#64748b">VOLTAGE ARCHITECTURE</text>
    <text x="15" y="105" font-family="monospace" font-size="11" font-weight="bold" fill="#38bdf8">${opts.complianceStandard.includes("BIS") ? "415V 3-Phase (BIS)" : "1100V Max DC"}</text>

    <text x="15" y="130" font-family="system-ui, sans-serif" font-size="9" fill="#64748b">CHASSIS DIMENSIONS</text>
    <text x="15" y="145" font-family="monospace" font-size="10" font-weight="bold" fill="#f8fafc">${opts.lengthMm} x ${opts.widthMm} mm</text>

    <text x="15" y="165" font-family="system-ui, sans-serif" font-size="9" fill="#64748b">COMPLIANCE CODE</text>
    <text x="15" y="180" font-family="monospace" font-size="9" font-weight="bold" fill="#22c55e">IEC 62109 / BIS</text>
  </g>

  <!-- RIGHT ARCHITECTURE & COMPLIANCE BADGE -->
  <g transform="translate(615, 120)">
    <rect x="0" y="0" width="150" height="190" rx="8" fill="#0b1120" stroke="#1e293b" stroke-width="1.5"/>
    <rect x="0" y="0" width="150" height="28" rx="8" fill="#0f172a"/>
    <text x="15" y="18" font-family="monospace" font-size="10" font-weight="bold" fill="#94a3b8">PROTECTION CLASS</text>

    <g transform="translate(15, 45)">
      <circle cx="8" cy="8" r="6" fill="#22c55e"/>
      <text x="22" y="12" font-family="monospace" font-size="10" font-weight="bold" fill="#f8fafc">SMART AFCI 2.0</text>
    </g>

    <g transform="translate(15, 75)">
      <circle cx="8" cy="8" r="6" fill="#22c55e"/>
      <text x="22" y="12" font-family="monospace" font-size="10" font-weight="bold" fill="#f8fafc">TYPE II SPD AC/DC</text>
    </g>

    <g transform="translate(15, 105)">
      <circle cx="8" cy="8" r="6" fill="#22c55e"/>
      <text x="22" y="12" font-family="monospace" font-size="10" font-weight="bold" fill="#f8fafc">IP65 / IP66 SEAL</text>
    </g>

    <g transform="translate(15, 135)">
      <circle cx="8" cy="8" r="6" fill="#22c55e"/>
      <text x="22" y="12" font-family="monospace" font-size="10" font-weight="bold" fill="#f8fafc">ANTI-ISLANDING</text>
    </g>

    <g transform="translate(15, 165)">
      <circle cx="8" cy="8" r="6" fill="#38bdf8"/>
      <text x="22" y="12" font-family="monospace" font-size="10" font-weight="bold" fill="#38bdf8">I-V CURVE DIAG</text>
    </g>
  </g>

  <!-- TOP TECHNICAL BLUEPRINT LABELS -->
  <g transform="translate(35, 35)">
    <text x="0" y="0" font-family="monospace" font-size="11" font-weight="bold" fill="#94a3b8" letter-spacing="1">
      SOLAR PHOTOVOLTAIC INVERTER • TECHNICAL BLUEPRINT
    </text>
    <text x="0" y="16" font-family="monospace" font-size="10" fill="#64748b">
      ${opts.lengthMm} x ${opts.widthMm} x ${opts.heightMm} mm • ${opts.seriesName}
    </text>
  </g>

  <g transform="translate(765, 35)" text-anchor="end">
    <text x="0" y="0" font-family="system-ui, sans-serif" font-size="10" font-weight="bold" fill="#22c55e">
      MACHINESPECS.IN VERIFIED
    </text>
    <text x="0" y="14" font-family="system-ui, sans-serif" font-size="9" fill="#64748b">
      IEC / BIS IS 16221 Approved
    </text>
  </g>
</svg>`;
}

export function generateFoodProcessingSvg(opts: ImageGeneratorOptions): string {
  const theme = BRAND_THEMES[opts.brandSlug] || DEFAULT_THEME;
  const ratingText = `${opts.primaryRatingValue} ${opts.primaryRatingUnit}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%">
  <defs>
    <linearGradient id="foodBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#080e1a"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>

    <!-- Blueprint Grid -->
    <pattern id="foodGrid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#172554" stroke-width="0.7" opacity="0.5"/>
    </pattern>

    <!-- Stainless Steel 304/316 Mirror Polish Gradient -->
    <linearGradient id="ssGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#94a3b8"/>
      <stop offset="25%" stop-color="#f1f5f9"/>
      <stop offset="50%" stop-color="#e2e8f0"/>
      <stop offset="75%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#64748b"/>
    </linearGradient>

    <!-- Stainless Steel Dark Shading -->
    <linearGradient id="ssDarkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#e2e8f0"/>
      <stop offset="70%" stop-color="#94a3b8"/>
      <stop offset="100%" stop-color="#475569"/>
    </linearGradient>

    <!-- Brand Primary Chassis -->
    <linearGradient id="foodChassisGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${theme.primary}"/>
      <stop offset="100%" stop-color="${theme.secondary}"/>
    </linearGradient>

    <!-- Motor & Drive Housing -->
    <linearGradient id="motorGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#1e293b"/>
      <stop offset="50%" stop-color="#334155"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>

    <!-- Cast Iron Base -->
    <linearGradient id="foodBaseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#334155"/>
      <stop offset="100%" stop-color="#090d16"/>
    </linearGradient>

    <!-- Sanitary Gold Trim -->
    <linearGradient id="goldTrim" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ca8a04"/>
      <stop offset="50%" stop-color="#fef08a"/>
      <stop offset="100%" stop-color="#a16207"/>
    </linearGradient>
  </defs>

  <!-- Background Canvas -->
  <rect width="800" height="500" fill="url(#foodBgGrad)"/>
  <rect width="800" height="500" fill="url(#foodGrid)"/>

  <!-- Technical Crosshair Targets -->
  <g stroke="#1e3a8a" stroke-width="0.8" opacity="0.6">
    <line x1="40" y1="250" x2="760" y2="250" stroke-dasharray="6,4"/>
    <line x1="400" y1="40" x2="400" y2="460" stroke-dasharray="6,4"/>
    <circle cx="400" cy="250" r="180" fill="none" stroke-dasharray="3,6"/>
  </g>

  <!-- ================= MAIN EQUIPMENT BLUEPRINT ASSEMBLY ================= -->
  <!-- 1. Heavy Anti-Vibration Base Feet -->
  <g transform="translate(180, 420)">
    <rect x="0" y="0" width="80" height="22" rx="4" fill="url(#foodBaseGrad)" stroke="#475569" stroke-width="1.5"/>
    <rect x="15" y="22" width="50" height="10" rx="3" fill="#090d16" stroke="#334155"/>
    
    <rect x="360" y="0" width="80" height="22" rx="4" fill="url(#foodBaseGrad)" stroke="#475569" stroke-width="1.5"/>
    <rect x="375" y="22" width="50" height="10" rx="3" fill="#090d16" stroke="#334155"/>
    
    <!-- Heavy Tie-beam -->
    <rect x="60" y="6" width="320" height="12" fill="#1e293b" stroke="#334155"/>
  </g>

  <!-- 2. Main Structural Support Pillars / Frame -->
  <g transform="translate(200, 200)">
    <!-- Left Stanchion Column -->
    <path d="M 0 220 L 40 40 L 90 40 L 70 220 Z" fill="url(#foodChassisGrad)" stroke="#334155" stroke-width="2"/>
    <!-- Right Stanchion Column -->
    <path d="M 330 220 L 350 40 L 400 40 L 400 220 Z" fill="url(#foodChassisGrad)" stroke="#334155" stroke-width="2"/>
    <!-- Stanchion Center Cross Bracing -->
    <rect x="40" y="160" width="310" height="16" fill="#1e293b" stroke="#334155"/>
  </g>

  <!-- 3. Primary Food Processing Vessel / Bowl / Chamber -->
  <g transform="translate(260, 160)">
    <!-- Hemispherical / Cylindrical Stainless Steel Vessel -->
    <path d="M 10 30 Q 10 200 140 215 Q 270 200 270 30 Z" fill="url(#ssGrad)" stroke="#64748b" stroke-width="2.5"/>
    
    <!-- Outer Thermal Steam / Air Jacket Rim -->
    <path d="M 0 30 L 280 30 L 280 50 L 0 50 Z" fill="url(#goldTrim)" stroke="#78350f" stroke-width="1"/>
    
    <!-- Interior Depth Shadow -->
    <ellipse cx="140" cy="30" rx="130" ry="24" fill="url(#ssDarkGrad)" stroke="#94a3b8" stroke-width="1.5"/>
    <ellipse cx="140" cy="30" rx="110" ry="18" fill="#1e293b" stroke="#334155"/>

    <!-- Agitator / Rotor Planetary Shaft & Mixing Tool -->
    <g transform="translate(140, 10)">
      <rect x="-8" y="0" width="16" height="130" fill="url(#ssGrad)" stroke="#475569"/>
      
      <!-- Agitator Blades / Spiral Mixing Tool -->
      <path d="M -8 110 Q -60 130 -40 160 Q 0 175 40 160 Q 60 130 8 110 Z" fill="none" stroke="url(#ssGrad)" stroke-width="12" stroke-linecap="round"/>
      <circle cx="0" cy="165" r="9" fill="url(#ssGrad)" stroke="#334155"/>
    </g>

    <!-- Sanitary Pouring Spout / Product Discharge Chute -->
    <path d="M 115 205 L 165 205 L 155 240 L 125 240 Z" fill="url(#ssGrad)" stroke="#475569" stroke-width="1.5"/>
    <!-- Triclover Sanitary Butterfly Valve Clamping Ring -->
    <rect x="110" y="222" width="60" height="6" rx="2" fill="url(#goldTrim)"/>
    
    <!-- Front Polished Branding Plate -->
    <rect x="75" y="85" width="130" height="34" rx="4" fill="#0f172a" stroke="${theme.primary}" stroke-width="1.5"/>
    <text x="140" y="102" font-family="system-ui, sans-serif" font-size="11" font-weight="900" fill="#f8fafc" text-anchor="middle" letter-spacing="1">
      ${opts.brandName.toUpperCase()}
    </text>
    <text x="140" y="114" font-family="monospace" font-size="8" font-weight="bold" fill="${theme.accent}" text-anchor="middle">
      SS 304/316 SANITARY FOOD GRADE
    </text>
  </g>

  <!-- 4. Top Heavy Duty Motor & Planetary Reduction Gearbox -->
  <g transform="translate(340, 75)">
    <!-- Heavy Gearbox Cast Housing -->
    <rect x="0" y="20" width="120" height="70" rx="6" fill="url(#foodChassisGrad)" stroke="#334155" stroke-width="2"/>
    
    <!-- High Efficiency Electric Motor with Cooling Fins -->
    <g transform="translate(15, -45)">
      <rect x="0" y="0" width="90" height="65" rx="5" fill="url(#motorGrad)" stroke="#475569" stroke-width="1.5"/>
      <!-- Motor Fin Lines -->
      <line x1="15" y1="5" x2="15" y2="60" stroke="#64748b" stroke-width="1.5"/>
      <line x1="30" y1="5" x2="30" y2="60" stroke="#64748b" stroke-width="1.5"/>
      <line x1="45" y1="5" x2="45" y2="60" stroke="#64748b" stroke-width="1.5"/>
      <line x1="60" y1="5" x2="60" y2="60" stroke="#64748b" stroke-width="1.5"/>
      <line x1="75" y1="5" x2="75" y2="60" stroke="#64748b" stroke-width="1.5"/>
      <!-- Motor Terminal Box -->
      <rect x="65" y="15" width="30" height="25" rx="2" fill="#0f172a" stroke="#334155"/>
      <!-- Motor Rating Pill -->
      <rect x="18" y="22" width="55" height="18" rx="3" fill="#0f172a" stroke="${theme.accent}"/>
      <text x="45" y="34" font-family="monospace" font-size="9" font-weight="black" fill="#f8fafc" text-anchor="middle">
        ${ratingText}
      </text>
    </g>

    <!-- Stainless Lifting Eye Bolts -->
    <circle cx="15" cy="12" r="7" fill="none" stroke="url(#ssGrad)" stroke-width="2.5"/>
    <circle cx="105" cy="12" r="7" fill="none" stroke="url(#ssGrad)" stroke-width="2.5"/>
  </g>

  <!-- 5. Top Infeed Safety Hopper / Splash Guard -->
  <g transform="translate(245, 125)">
    <!-- Hopper Funnel -->
    <polygon points="15,0 70,0 55,45 30,45" fill="url(#ssGrad)" stroke="#475569" stroke-width="1.5"/>
    <!-- Protective Safety Wire Grate -->
    <line x1="25" y1="5" x2="60" y2="5" stroke="#334155" stroke-width="1.5"/>
    <line x1="28" y1="15" x2="57" y2="15" stroke="#334155" stroke-width="1.5"/>
    <line x1="32" y1="25" x2="53" y2="25" stroke="#334155" stroke-width="1.5"/>
  </g>

  <!-- 6. Side Sanitary Operator Control Console (IP65 Washdown) -->
  <g transform="translate(565, 210)">
    <!-- Console Housing -->
    <rect x="0" y="0" width="130" height="175" rx="6" fill="#0f172a" stroke="#334155" stroke-width="2"/>
    <rect x="6" y="6" width="118" height="30" rx="3" fill="#1e293b"/>
    <text x="65" y="24" font-family="monospace" font-size="10" font-weight="black" fill="#38bdf8" text-anchor="middle">
      CONTROL STATION
    </text>

    <!-- Digital Speed & Process Display -->
    <rect x="12" y="44" width="106" height="32" rx="3" fill="#020617" stroke="#1e3a8a"/>
    <text x="20" y="62" font-family="monospace" font-size="13" font-weight="bold" fill="#22c55e">
      RUN: 1440
    </text>
    <text x="95" y="64" font-family="monospace" font-size="9" fill="#94a3b8">
      RPM
    </text>

    <!-- Pilot Indicators & Toggle Switches -->
    <circle cx="28" cy="95" r="7" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
    <text x="42" y="99" font-family="monospace" font-size="9" fill="#cbd5e1">MAINS</text>
    
    <circle cx="28" cy="115" r="7" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"/>
    <text x="42" y="119" font-family="monospace" font-size="9" fill="#cbd5e1">INTERLOCK</text>

    <!-- Big Red Mushroom Emergency Stop -->
    <g transform="translate(65, 145)">
      <circle cx="0" cy="0" r="14" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
      <circle cx="0" cy="0" r="18" fill="none" stroke="#fef08a" stroke-width="2" stroke-dasharray="3,3"/>
      <text x="0" y="4" font-family="system-ui, sans-serif" font-size="7" font-weight="black" fill="#ffffff" text-anchor="middle">
        STOP
      </text>
    </g>
  </g>

  <!-- 7. Technical Dimension Measurement Lines -->
  <!-- Length mm -->
  <g stroke="#64748b" stroke-width="1" opacity="0.75">
    <line x1="180" y1="465" x2="620" y2="465"/>
    <line x1="180" y1="455" x2="180" y2="475"/>
    <line x1="620" y1="455" x2="620" y2="475"/>
    <text x="400" y="480" font-family="monospace" font-size="10" font-weight="bold" fill="#94a3b8" text-anchor="middle">
      LENGTH: ${opts.lengthMm} mm
    </text>
  </g>

  <!-- Height mm -->
  <g stroke="#64748b" stroke-width="1" opacity="0.75">
    <line x1="140" y1="30" x2="140" y2="445"/>
    <line x1="130" y1="30" x2="150" y2="30"/>
    <line x1="130" y1="445" x2="150" y2="445"/>
    <text x="120" y="240" font-family="monospace" font-size="10" font-weight="bold" fill="#94a3b8" text-anchor="middle" transform="rotate(-90 120 240)">
      HEIGHT: ${opts.heightMm} mm
    </text>
  </g>

  <!-- ================= TOP HEADER INFORMATION ================= -->
  <g transform="translate(35, 35)">
    <text x="0" y="0" font-family="monospace" font-size="11" font-weight="bold" fill="#94a3b8" letter-spacing="1">
      COMMERCIAL FOOD PROCESSING • ENGINEERING SCHEMATIC
    </text>
    <text x="0" y="16" font-family="monospace" font-size="10" fill="#64748b">
      ${opts.modelCode} • ${opts.seriesName} • FOOTPRINT: ${opts.lengthMm} x ${opts.widthMm} mm
    </text>
  </g>

  <g transform="translate(765, 35)" text-anchor="end">
    <text x="0" y="0" font-family="system-ui, sans-serif" font-size="10" font-weight="bold" fill="#22c55e">
      MACHINESPECS.IN VERIFIED
    </text>
    <text x="0" y="14" font-family="system-ui, sans-serif" font-size="9" fill="#64748b">
      FSSAI / ISO 22000 Food Grade
    </text>
  </g>
</svg>`;
}
