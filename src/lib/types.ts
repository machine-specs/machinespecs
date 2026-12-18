export interface SpecFieldSchema {
  key: string;
  label: string;
  unit?: string;
}

export interface SpecGroupSchema {
  name: string;
  fields: SpecFieldSchema[];
}

export interface CategorySpecSchema {
  groups: SpecGroupSchema[];
}

export interface DieselGeneratorSpecs {
  primeRatingKw?: number;
  standbyRatingKva?: number;
  voltage?: string;
  powerFactor?: string;
  ratedCurrentAmps?: string;
  engineMake?: string;
  engineModel?: string;
  cylinders?: string;
  aspiration?: string;
  displacementCc?: number;
  boreStrokeMm?: string;
  ratedRpm?: number;
  coolingSystem?: string;
  governorType?: string;
  fuelTankCapacityLiters?: number;
  fuelConsumption100Lph?: number;
  fuelConsumption75Lph?: number;
  fuelConsumption50Lph?: number;
  lubeOilCapacityLiters?: number;
  lubeOilGrade?: string;
  oilChangeIntervalHours?: number;
  alternatorMake?: string;
  insulationClass?: string;
  ipProtection?: string;
  controlPanelModel?: string;
  enclosureType?: string;
  [key: string]: string | number | undefined;
}

export interface CompareItem {
  id: string;
  modelCode: string;
  slug: string;
  brandName: string;
  brandSlug: string;
  categorySlug: string;
  primaryRating: string;
  complianceStandard: string;
}
