export interface GeneratorSpecData {
  primeRatingKw: number;
  standbyRatingKva: number;
  voltage: string;
  powerFactor: string;
  ratedCurrentAmps: string;
  engineMake: string;
  engineModel: string;
  cylinders: string;
  aspiration: string;
  displacementCc: number;
  boreStrokeMm: string;
  ratedRpm: number;
  coolingSystem: string;
  governorType: string;
  fuelTankCapacityLiters: number;
  fuelConsumption100Lph: number;
  fuelConsumption75Lph: number;
  fuelConsumption50Lph: number;
  lubeOilCapacityLiters: number;
  lubeOilGrade: string;
  oilChangeIntervalHours: number;
  alternatorMake: string;
  insulationClass: string;
  ipProtection: string;
  controlPanelModel: string;
  enclosureType: string;
  [key: string]: string | number | undefined;
}

export interface ConsumableItemData {
  partType: string;
  oemPartNumber: string;
  aftermarketEquivalents: string;
}

export interface EquipmentModelInput {
  id: string;
  brandId: string;
  brandSlug: string;
  categorySlug: string;
  modelCode: string;
  slug: string;
  seriesName: string;
  productionStatus: "Active" | "Discontinued";
  complianceStandard: string;
  primaryRatingValue: number;
  primaryRatingUnit: string;
  phaseOrPowerType: string;
  lengthMm: number;
  widthMm: number;
  heightMm: number;
  dryWeightKg: number;
  noiseLevelDba: number;
  specs: Record<string, any>;
  consumables: ConsumableItemData[];
  imageUrl?: string;
  brochureR2Url?: string;
  externalImageUrl?: string;
}

export interface BrandInput {
  id: string;
  name: string;
  slug: string;
  country: string;
  description: string;
  serviceNotes: string;
}
