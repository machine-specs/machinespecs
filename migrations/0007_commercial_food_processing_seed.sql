-- MachineSpecs.in Cloudflare D1 Commercial Food Processing Seed

-- 1. Category
INSERT INTO categories (id, name, slug, icon_name, description, spec_schema_json, is_active)
VALUES ('cat_food', 'Commercial Food Processing', 'commercial-food-processing', 'Utensils', 'Heavy-duty pulverizers, commercial dough kneaders, planetary mixers, stainless steel tilting steam jacketed kettles, and institutional food processors for Indian commercial kitchens, bakeries, and FMCG processing plants.', '{"groups":[{"name":"Processing & Mechanical Performance","fields":[{"key":"processingCapacityKgHr","label":"Processing Throughput","unit":"kg/hr"},{"key":"batchCapacityKg","label":"Batch Capacity","unit":"kg"},{"key":"bowlOrChamberVolumeLiters","label":"Chamber / Bowl Volume","unit":"Liters"},{"key":"motorPowerHp","label":"Motor Power","unit":"HP"},{"key":"motorPowerKw","label":"Motor Rating","unit":"kW"},{"key":"operatingSpeedRpm","label":"Operating Rotor Speed","unit":"RPM"},{"key":"finenessMesh","label":"Output Fineness Mesh","unit":"Mesh"}]},{"name":"Material, Thermal & Electrical Specs","fields":[{"key":"contactMaterialGrade","label":"Food Contact Metallurgy","unit":""},{"key":"bodyMaterialGrade","label":"Structure / Housing Grade","unit":""},{"key":"electricalSupply","label":"Electrical Input Supply","unit":""},{"key":"heatingType","label":"Heating / Thermal Method","unit":""},{"key":"jacketWorkingPressureBar","label":"Jacket Steam Pressure","unit":"bar"},{"key":"coolingRefrigerant","label":"Refrigerant Gas","unit":""},{"key":"temperatureRangeC","label":"Operating Temp Range","unit":"°C"}]},{"name":"Safety, Sanitation & Control Architecture","fields":[{"key":"safetyInterlockMechanism","label":"Safety Interlock System","unit":""},{"key":"driveMechanism","label":"Transmission Drive Type","unit":""},{"key":"tiltOrDischargeType","label":"Discharge / Tilting Class","unit":""},{"key":"ipProtectionRating","label":"Control Panel Ingress Rating","unit":""},{"key":"certificationsAndCompliance","label":"Food Safety Standards","unit":""}]}]}', 1)
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  icon_name = excluded.icon_name,
  description = excluded.description,
  spec_schema_json = excluded.spec_schema_json,
  is_active = 1;

-- 2. Brands
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_jas', 'Jas Enterprise', 'jas-enterprise', 'India', 'Pioneering Indian manufacturer of heavy-duty industrial pulverizers, spice grinding plants, hammer mills, and commercial food processing machinery based in Ahmedabad, Gujarat since 1990. Recognized for rugged micro-pulverizing technology and high-throughput grain handling.', 'PAN-India technical support network with regional spare depots in Ahmedabad, Delhi, Mumbai, Hyderabad, and Chennai. Express 24-hour dispatch of hardened beaters, perforated screens, and dynamic rotor assemblies.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_butler', 'Butler (Trufrost & Butler)', 'butler-food-service', 'India', 'Leading commercial food service equipment brand from Trufrost & Butler, headquartered in Gurugram, Haryana. Renowned across hotel chains, commercial bakeries, and cloud kitchens for heavy-duty planetary mixers, spiral dough kneaders, and blast chillers.', 'Trufrost & Butler national warranty network with 65+ direct service hubs across tier-1 and tier-2 Indian cities. 24x7 customer helpline with OEM spare parts warranty.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_continental', 'Continental Equipment', 'continental-equipment', 'India', 'Premier Indian commercial kitchen and food service engineering manufacturer based in Faridabad, Haryana. Engineered commercial tilting steam jacketed kettles, braising pans, and high-capacity food prep units for hospitality chains, flight caterers, and industrial canteens.', 'Dedicated industrial field engineering division offering turnkey installation, preventative maintenance contracts (AMC), and genuine spare safety relief valves and Teflon scraper blades.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_hobart', 'Hobart India', 'hobart-india', 'India / USA', 'Part of the Illinois Tool Works (ITW) Food Equipment Group, Hobart is the global gold standard in industrial planetary mixers, bowl cutters, and institutional commercial kitchen systems, with specialized sales, assembly, and service operations across India.', 'ITW India Authorized Service Network covering all metropolitan industrial corridors with factory-certified technicians and genuine Quick-Clean OEM agitators and planetary gear components.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_kalsi', 'Kalsi Kitchen Machinery', 'kalsi-machinery', 'India', 'Iconic Punjab-based food machinery pioneer established in Ludhiana. Widely trusted across Indian commercial kitchens, dhabas, sweet shops, and spice traders for durable domestic and commercial pulverizers, atta chakkis, and wet grinders.', 'Massive distribution network of over 350 authorized machinery dealers and service technicians across North and Central India with readily available mechanical spares.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_cookman', 'Cookman Cooking Equipment', 'cookman-equipment', 'India', 'Prominent New Delhi manufacturer of industrial food processing machinery, stainless steel tilting steam jacketed boiling pans, high-capacity commercial dough kneaders, and industrial vegetable cutting lines.', 'Delhi-NCR manufacturing and logistics hub providing nationwide dispatch, on-site commissioning, and comprehensive replacement warranty on motors, gearboxes, and steam jackets.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;

-- 3. Equipment Models
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_jas_imp_3hp', 'cat_food', 'brand_jas', 'JAS-IP-3', 'jas-enterprise-jas-ip-3-3hp-commercial-pulverizer', 'Jas Industrial Impact Pulverizer Series', 'Active', 'FSSAI / ISO 22000 / CE',
  3, 'HP', '3-Phase 415V', 850, 620, 1100,
  145, 78, '{"processingCapacityKgHr":45,"batchCapacityKg":20,"bowlOrChamberVolumeLiters":18,"motorPowerHp":3,"motorPowerKw":2.2,"operatingSpeedRpm":2880,"finenessMesh":"60 - 100 Mesh","contactMaterialGrade":"SS 304 Food Grade","bodyMaterialGrade":"Heavy Duty Cast Iron & MS Powder Coated","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"Air Cooled Mechanical","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient to 45°C","safetyInterlockMechanism":"Magnetic Safety Sensor on Chamber Door","driveMechanism":"V-Belt Transmission with Tensioner","tiltOrDischargeType":"Bottom Cyclone Hopper Discharge","ipProtectionRating":"IP55 Washdown","certificationsAndCompliance":"ISO 9001:2015, FSSAI Food Contact Compliant"}', '/uploads/generators/jas-enterprise/jas-enterprise-jas-ip-3-3hp-commercial-pulverizer.svg', 'https://machinespecs.in/brochures/jas-enterprise-jas-ip-3-3hp-commercial-pulverizer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_3hp_pulverizer_beater_blades', 'mod_jas_imp_3hp', 'Pulverizer Beater Blades', 'JAS-BB-3HP-SS', 'Hardened Alloy SS304 Beater Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_3hp_perforated_mesh_screen', 'mod_jas_imp_3hp', 'Perforated Mesh Screen', 'JAS-SCR-08MM', 'Standard 0.8mm SS Screen')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_3hp_drive_v_belt', 'mod_jas_imp_3hp', 'Drive V-Belt', 'FEN-B48', 'Fenner PowerPlus B-48 / Pix B-48')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_3hp_rotor_bearing', 'mod_jas_imp_3hp', 'Rotor Bearing', 'SKF-6306-2RS', 'SKF / NBC 6306 Deep Groove Ball Bearing')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_jas_imp_5hp', 'cat_food', 'brand_jas', 'JAS-IP-5', 'jas-enterprise-jas-ip-5-5hp-commercial-pulverizer', 'Jas Industrial Impact Pulverizer Series', 'Active', 'FSSAI / ISO 22000 / CE',
  5, 'HP', '3-Phase 415V', 950, 700, 1250,
  195, 80, '{"processingCapacityKgHr":80,"batchCapacityKg":35,"bowlOrChamberVolumeLiters":28,"motorPowerHp":5,"motorPowerKw":3.7,"operatingSpeedRpm":2880,"finenessMesh":"60 - 120 Mesh","contactMaterialGrade":"SS 304 Food Grade","bodyMaterialGrade":"Rigid Fabricated MS Frame","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"Air Cooled Mechanical","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient to 48°C","safetyInterlockMechanism":"Dual Limit Switch on Hopper & Grinding Chamber","driveMechanism":"Twin V-Belt Drive","tiltOrDischargeType":"Cyclone Dust Collector Discharge","ipProtectionRating":"IP55 Washdown","certificationsAndCompliance":"ISO 9001:2015, FSSAI Good Hygiene Practices"}', '/uploads/generators/jas-enterprise/jas-enterprise-jas-ip-5-5hp-commercial-pulverizer.svg', 'https://machinespecs.in/brochures/jas-enterprise-jas-ip-5-5hp-commercial-pulverizer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_5hp_beater_blades_set', 'mod_jas_imp_5hp', 'Beater Blades Set', 'JAS-BB-5HP-SS', 'Chrome-Nickel Hardened SS304 Beaters')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_5hp_perforated_mesh_screen', 'mod_jas_imp_5hp', 'Perforated Mesh Screen', 'JAS-SCR-06MM', '0.6mm Fine Grinding Screen')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_5hp_drive_v_belt', 'mod_jas_imp_5hp', 'Drive V-Belt', 'FEN-B52', 'Fenner B-52 Industrial Heavy Duty')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_5hp_dust_collection_filter_bag', 'mod_jas_imp_5hp', 'Dust Collection Filter Bag', 'JAS-FB-5HP', 'Non-woven Cotton Felt Filter Bag 5 Micron')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_jas_imp_75hp', 'cat_food', 'brand_jas', 'JAS-IP-7.5', 'jas-enterprise-jas-ip-7-5-7-5hp-commercial-pulverizer', 'Jas Industrial Impact Pulverizer Series', 'Active', 'FSSAI / ISO 22000 / CE',
  7.5, 'HP', '3-Phase 415V', 1100, 780, 1380,
  260, 82, '{"processingCapacityKgHr":130,"batchCapacityKg":60,"bowlOrChamberVolumeLiters":42,"motorPowerHp":7.5,"motorPowerKw":5.5,"operatingSpeedRpm":2880,"finenessMesh":"80 - 150 Mesh","contactMaterialGrade":"SS 304 Food Grade","bodyMaterialGrade":"Heavy Structural Steel Base","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"Air Cooled with External Air Sieve","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient to 50°C","safetyInterlockMechanism":"Key-Interlocked Chamber Latch with Emergency Stop","driveMechanism":"Triple V-Belt Transmission","tiltOrDischargeType":"Cyclone Separator with Air Lock Valve","ipProtectionRating":"IP55","certificationsAndCompliance":"ISO 22000 Food Safety, CE Machinery Directive"}', '/uploads/generators/jas-enterprise/jas-enterprise-jas-ip-7-5-7-5hp-commercial-pulverizer.svg', 'https://machinespecs.in/brochures/jas-enterprise-jas-ip-7-5-7-5hp-commercial-pulverizer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_75hp_hammer_beaters_set', 'mod_jas_imp_75hp', 'Hammer Beaters Set', 'JAS-HB-75-SS', 'Tungsten Carbide Tipped Beater Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_75hp_screen_liner', 'mod_jas_imp_75hp', 'Screen Liner', 'JAS-LNR-75', 'SS304 Serrated Chamber Liner')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_75hp_drive_v_belts__set_of_3_', 'mod_jas_imp_75hp', 'Drive V-Belts (Set of 3)', 'FEN-B56-3X', 'Fenner PowerPlus B-56 Matched Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_75hp_shaft_bearings', 'mod_jas_imp_75hp', 'Shaft Bearings', 'SKF-6308-2RS', 'SKF 6308 Heavy Duty Sealed Bearings')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_jas_imp_10hp', 'cat_food', 'brand_jas', 'JAS-IP-10', 'jas-enterprise-jas-ip-10-10hp-commercial-pulverizer', 'Jas Industrial Impact Pulverizer Series', 'Active', 'FSSAI / ISO 22000 / CE',
  10, 'HP', '3-Phase 415V', 1250, 850, 1480,
  340, 83.5, '{"processingCapacityKgHr":200,"batchCapacityKg":90,"bowlOrChamberVolumeLiters":65,"motorPowerHp":10,"motorPowerKw":7.5,"operatingSpeedRpm":2880,"finenessMesh":"80 - 180 Mesh","contactMaterialGrade":"SS 304 Food Grade","bodyMaterialGrade":"Heavy IS 2062 Structural Steel","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"High-Volume Air Swept Cooling","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient to 52°C","safetyInterlockMechanism":"Electronic Rotor Rotation Sensor & Interlock","driveMechanism":"4x V-Belt Transmission","tiltOrDischargeType":"Pneumatic Cyclone Blower Discharge","ipProtectionRating":"IP55","certificationsAndCompliance":"ISO 22000:2018, CE, FSSAI Schedule 4"}', '/uploads/generators/jas-enterprise/jas-enterprise-jas-ip-10-10hp-commercial-pulverizer.svg', 'https://machinespecs.in/brochures/jas-enterprise-jas-ip-10-10hp-commercial-pulverizer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_10hp_heavy_beater_hammers', 'mod_jas_imp_10hp', 'Heavy Beater Hammers', 'JAS-HB-10-SS', 'Hardfaced Manganese Steel / SS304 Hammers')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_10hp_perforated_mesh_0_5mm', 'mod_jas_imp_10hp', 'Perforated Mesh 0.5mm', 'JAS-SCR-05MM', 'Laser-cut 0.5mm SS Screen')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_10hp_drive_belts__set_of_4_', 'mod_jas_imp_10hp', 'Drive Belts (Set of 4)', 'FEN-B60-4X', 'Fenner PowerPlus B-60 Quad Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_10hp_cyclone_filter_sleeve', 'mod_jas_imp_10hp', 'Cyclone Filter Sleeve', 'JAS-CYC-10', 'High Flow Needle Felt Dust Collector Bag')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_jas_imp_15hp', 'cat_food', 'brand_jas', 'JAS-IP-15', 'jas-enterprise-jas-ip-15-15hp-commercial-pulverizer', 'Jas Heavy Duty Commercial Mill Series', 'Active', 'FSSAI / ISO 22000 / CE',
  15, 'HP', '3-Phase 415V', 1450, 950, 1620,
  480, 85, '{"processingCapacityKgHr":320,"batchCapacityKg":150,"bowlOrChamberVolumeLiters":95,"motorPowerHp":15,"motorPowerKw":11,"operatingSpeedRpm":2880,"finenessMesh":"100 - 200 Mesh","contactMaterialGrade":"SS 304 Food Grade","bodyMaterialGrade":"Reinforced Vibration-Dampened Skid","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"External Blower Forced Air Sieve","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient to 55°C","safetyInterlockMechanism":"Zero-Speed Magnetic Safety Switch","driveMechanism":"4x SPC High-Torque Wedge Belt","tiltOrDischargeType":"Rotary Airlock Valve Cyclone Discharge","ipProtectionRating":"IP65 Control Console","certificationsAndCompliance":"ISO 22000 Food Safety, CE Mark, BIS"}', '/uploads/generators/jas-enterprise/jas-enterprise-jas-ip-15-15hp-commercial-pulverizer.svg', 'https://machinespecs.in/brochures/jas-enterprise-jas-ip-15-15hp-commercial-pulverizer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_15hp_dynamic_rotor_hammers', 'mod_jas_imp_15hp', 'Dynamic Rotor Hammers', 'JAS-RH-15HP', 'Precision Balanced Hardened Rotor Kit')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_15hp_ultra_fine_conical_screen', 'mod_jas_imp_15hp', 'Ultra-Fine Conical Screen', 'JAS-SCR-03MM', '0.3mm High-Fineness SS304 Sieve')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_15hp_wedge_drive_belts', 'mod_jas_imp_15hp', 'Wedge Drive Belts', 'FEN-SPC-2000', 'Fenner SPC Wedge Belt Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_15hp_heavy_pillow_block_bearings', 'mod_jas_imp_15hp', 'Heavy Pillow Block Bearings', 'SKF-SN-511', 'SKF Plummer Block Housing SN 511 + 22211')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_jas_imp_20hp', 'cat_food', 'brand_jas', 'JAS-IP-20', 'jas-enterprise-jas-ip-20-20hp-commercial-pulverizer', 'Jas Heavy Duty Commercial Mill Series', 'Active', 'FSSAI / ISO 22000 / CE',
  20, 'HP', '3-Phase 415V', 1650, 1050, 1780,
  620, 86.5, '{"processingCapacityKgHr":450,"batchCapacityKg":220,"bowlOrChamberVolumeLiters":130,"motorPowerHp":20,"motorPowerKw":15,"operatingSpeedRpm":2880,"finenessMesh":"100 - 250 Mesh","contactMaterialGrade":"SS 304 Food Grade","bodyMaterialGrade":"Heavy Structural Cast Base with Anti-Vibration Pads","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"High-Volume Centrifugal Sieve Airflow","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient to 55°C","safetyInterlockMechanism":"Dual Castell Key Mechanical Interlock","driveMechanism":"5x SPC Power Transmission Belt","tiltOrDischargeType":"Twin Cyclone Dust Collector","ipProtectionRating":"IP65 Control Cabinet","certificationsAndCompliance":"ISO 22000:2018, CE Industrial Directive"}', '/uploads/generators/jas-enterprise/jas-enterprise-jas-ip-20-20hp-commercial-pulverizer.svg', 'https://machinespecs.in/brochures/jas-enterprise-jas-ip-20-20hp-commercial-pulverizer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_20hp_carbide_grinding_beaters', 'mod_jas_imp_20hp', 'Carbide Grinding Beaters', 'JAS-CB-20HP', 'Hardened Stellite / Carbide Beater Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_20hp_high_tensile_sieve_mesh', 'mod_jas_imp_20hp', 'High-Tensile Sieve Mesh', 'JAS-HTS-04', '0.4mm High-Tensile SS Mesh Screen')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_20hp_wedge_belts__set_of_5_', 'mod_jas_imp_20hp', 'Wedge Belts (Set of 5)', 'FEN-SPC-2240-5X', 'Fenner SPC-2240 Industrial Heavy Duty')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_20hp_air_seal_packing', 'mod_jas_imp_20hp', 'Air Seal Packing', 'JAS-ASP-20', 'PTFE Braided Food Grade Shaft Packing')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_jas_imp_25hp', 'cat_food', 'brand_jas', 'JAS-IP-25', 'jas-enterprise-jas-ip-25-25hp-commercial-pulverizer', 'Jas Heavy Duty Commercial Mill Series', 'Active', 'FSSAI / ISO 22000 / CE',
  25, 'HP', '3-Phase 415V', 1850, 1150, 1950,
  780, 88, '{"processingCapacityKgHr":600,"batchCapacityKg":300,"bowlOrChamberVolumeLiters":180,"motorPowerHp":25,"motorPowerKw":18.5,"operatingSpeedRpm":2880,"finenessMesh":"100 - 300 Mesh","contactMaterialGrade":"SS 304 / SS 316 Food Grade","bodyMaterialGrade":"Cast Iron Bed with Heavy Structural Girders","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"Continuous Pneumatic Forced Draft Cooling","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient to 58°C","safetyInterlockMechanism":"Emergency Stop Circuit with Fail-Safe Solenoid","driveMechanism":"Direct Coupled or 6x SPC Belts","tiltOrDischargeType":"Rotary Airlock Pulse-Jet Bag Filter Unit","ipProtectionRating":"IP65 Enclosure","certificationsAndCompliance":"ISO 22000, CE, BIS IS 11461 Food Machinery"}', '/uploads/generators/jas-enterprise/jas-enterprise-jas-ip-25-25hp-commercial-pulverizer.svg', 'https://machinespecs.in/brochures/jas-enterprise-jas-ip-25-25hp-commercial-pulverizer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_25hp_pulverizing_beaters_array', 'mod_jas_imp_25hp', 'Pulverizing Beaters Array', 'JAS-PBA-25', 'Dynamic Balanced Heavy Beater Array')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_25hp_perforated_screen_0_25mm', 'mod_jas_imp_25hp', 'Perforated Screen 0.25mm', 'JAS-SCR-025', 'Ultra-Micro Perforated Screen 0.25mm')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_25hp_pulse_jet_filter_bags__set_', 'mod_jas_imp_25hp', 'Pulse-Jet Filter Bags (Set)', 'JAS-PJF-25', 'Polyester Antistatic Filter Bags Set of 8')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jas_imp_25hp_heavy_spherical_roller_bearings', 'mod_jas_imp_25hp', 'Heavy Spherical Roller Bearings', 'SKF-22213-E', 'SKF Explorer 22213 Spherical Roller')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_butler_pm20', 'cat_food', 'brand_butler', 'B-PM-20', 'butler-b-pm-20-2hp-commercial-planetary-mixer', 'Butler Commercial Planetary Series', 'Active', 'FSSAI / CE / RoHS',
  2, 'HP', '1-Phase 230V', 520, 480, 860,
  85, 68, '{"processingCapacityKgHr":25,"batchCapacityKg":6,"bowlOrChamberVolumeLiters":20,"motorPowerHp":2,"motorPowerKw":1.5,"operatingSpeedRpm":"105 / 180 / 408","finenessMesh":"Uniform Creaming & Emulsification","contactMaterialGrade":"SS 304 Food Grade","bodyMaterialGrade":"Cast Aluminum Enamelled Body","electricalSupply":"230V, 1-Phase, 50 Hz","heatingType":"N/A (Friction Minimized)","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient Food Prep","safetyInterlockMechanism":"Wire Guard Microswitch & Bowl Lift Interlock","driveMechanism":"Precision 3-Speed Gearbox Drive","tiltOrDischargeType":"Manual Lever Bowl Lift with SS Lock","ipProtectionRating":"IP54 Splashproof","certificationsAndCompliance":"CE Approved, NSF/ANSI Sanitation Standards, FSSAI"}', '/uploads/generators/butler-food-service/butler-b-pm-20-2hp-commercial-planetary-mixer.svg', 'https://machinespecs.in/brochures/butler-b-pm-20-2hp-commercial-planetary-mixer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_pm20_ss_spiral_dough_hook', 'mod_butler_pm20', 'SS Spiral Dough Hook', 'BUT-DH-20', 'Heavy Cast SS304 Dough Arm 20L')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_pm20_ss_flat_beater', 'mod_butler_pm20', 'SS Flat Beater', 'BUT-FB-20', 'SS304 Cake Batter Paddle')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_pm20_wire_whip_agitator', 'mod_butler_pm20', 'Wire Whip Agitator', 'BUT-WW-20', 'SS Wire Egg/Cream Whisk')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_pm20_gearbox_food_grade_grease', 'mod_butler_pm20', 'Gearbox Food Grade Grease', 'MOB-SHC-00', 'Mobil SHC Cibus 00 / Kluberfood NH1')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_butler_pm30', 'cat_food', 'brand_butler', 'B-PM-30', 'butler-b-pm-30-3hp-commercial-planetary-mixer', 'Butler Commercial Planetary Series', 'Active', 'FSSAI / CE / RoHS',
  3, 'HP', '1-Phase 230V', 580, 520, 980,
  120, 69.5, '{"processingCapacityKgHr":40,"batchCapacityKg":10,"bowlOrChamberVolumeLiters":30,"motorPowerHp":3,"motorPowerKw":2.2,"operatingSpeedRpm":"110 / 200 / 420","finenessMesh":"High-Aeration Whip & Batter Blend","contactMaterialGrade":"SS 304 Food Grade","bodyMaterialGrade":"Heavy Epoxy-Coated Steel Frame","electricalSupply":"230V, 1-Phase, 50 Hz","heatingType":"N/A","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient Food Prep","safetyInterlockMechanism":"Stainless Safety Cage Interlock Switch","driveMechanism":"Direct Gear Transmission with Belt Dampener","tiltOrDischargeType":"Screw-Type Mechanical Bowl Cradle Lift","ipProtectionRating":"IP54 Splashproof","certificationsAndCompliance":"CE, ISO 9001:2015, FSSAI Food Equipment Standards"}', '/uploads/generators/butler-food-service/butler-b-pm-30-3hp-commercial-planetary-mixer.svg', 'https://machinespecs.in/brochures/butler-b-pm-30-3hp-commercial-planetary-mixer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_pm30_dough_hook', 'mod_butler_pm30', 'Dough Hook', 'BUT-DH-30', 'SS304 Heavy Spiral Hook 30L')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_pm30_flat_batter_beater', 'mod_butler_pm30', 'Flat Batter Beater', 'BUT-FB-30', 'Standard 30L SS Beater Paddle')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_pm30_fine_wire_whisk', 'mod_butler_pm30', 'Fine Wire Whisk', 'BUT-WW-30', 'Stainless Steel Whip Agitator 30L')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_pm30_drive_timing_belt', 'mod_butler_pm30', 'Drive Timing Belt', 'GAT-HTD-8M', 'Gates PowerGrip HTD 8M Synchronous Belt')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_butler_sk40', 'cat_food', 'brand_butler', 'B-SK-40', 'butler-b-sk-40-3hp-spiral-dough-kneader', 'Butler Heavy Commercial Spiral Kneader Series', 'Active', 'FSSAI / CE / ISO 22000',
  3, 'HP', '3-Phase 415V', 850, 530, 950,
  135, 68, '{"processingCapacityKgHr":60,"batchCapacityKg":16,"bowlOrChamberVolumeLiters":40,"motorPowerHp":3,"motorPowerKw":2.2,"operatingSpeedRpm":"Dual Speed: 135 / 270 (Hook), 14 / 28 (Bowl)","finenessMesh":"Gluten Structure Development Knead","contactMaterialGrade":"SS 304 Food Grade","bodyMaterialGrade":"Heavy Gauge Fabricated Steel Enamel Coated","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"Low Friction Temperature Rise (< 2°C)","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Dough Prep (18°C to 26°C)","safetyInterlockMechanism":"Rotary Transparent Safety Guard with Micro-Cutout","driveMechanism":"Dual Motor / Dual Belt Precision Drive","tiltOrDischargeType":"Fixed Bowl Manual Scoop Out","ipProtectionRating":"IP55 Washdown","certificationsAndCompliance":"CE Machinery Directive, FSSAI Compliant"}', '/uploads/generators/butler-food-service/butler-b-sk-40-3hp-spiral-dough-kneader.svg', 'https://machinespecs.in/brochures/butler-b-sk-40-3hp-spiral-dough-kneader.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk40_dual_drive_belts_set', 'mod_butler_sk40', 'Dual Drive Belts Set', 'BUT-SKB-40', 'Fenner SPZ High Efficiency Belts (Pair)')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk40_spiral_hook_bearing', 'mod_butler_sk40', 'Spiral Hook Bearing', 'SKF-6207-2RS', 'SKF Deep Groove Ball Bearing 6207')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk40_bowl_drive_o_ring_belt', 'mod_butler_sk40', 'Bowl Drive O-Ring Belt', 'BUT-BDR-40', 'Reinforced Polyurethane Friction Belt')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk40_digital_timer_module', 'mod_butler_sk40', 'Digital Timer Module', 'SE-TIM-01', 'Schneider / Omron 0-30 min Process Timer')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_butler_sk60', 'cat_food', 'brand_butler', 'B-SK-60', 'butler-b-sk-60-5hp-spiral-dough-kneader', 'Butler Heavy Commercial Spiral Kneader Series', 'Active', 'FSSAI / CE / ISO 22000',
  5, 'HP', '3-Phase 415V', 980, 620, 1120,
  180, 70, '{"processingCapacityKgHr":100,"batchCapacityKg":25,"bowlOrChamberVolumeLiters":60,"motorPowerHp":5,"motorPowerKw":3.7,"operatingSpeedRpm":"Dual Speed: 140 / 280 (Hook), 15 / 30 (Bowl)","finenessMesh":"Optimal Dough Elasticity Development","contactMaterialGrade":"SS 304 Food Grade","bodyMaterialGrade":"Heavy Monobloc Cast Body","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"Low Heat Transfer Friction Design","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Dough Prep (18°C to 28°C)","safetyInterlockMechanism":"Grid Guard Auto-Stop with Emergency Brake Button","driveMechanism":"Heavy Duty Dual V-Belt & Chain Drive","tiltOrDischargeType":"Fixed Bowl with Reverse Jog Rotation","ipProtectionRating":"IP55 Washdown","certificationsAndCompliance":"ISO 22000, CE, FSSAI Certified Construction"}', '/uploads/generators/butler-food-service/butler-b-sk-60-5hp-spiral-dough-kneader.svg', 'https://machinespecs.in/brochures/butler-b-sk-60-5hp-spiral-dough-kneader.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk60_spiral_transmission_belt_set', 'mod_butler_sk60', 'Spiral Transmission Belt Set', 'BUT-SKB-60', 'Fenner SPA 1120 Matched Pair')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk60_bowl_transmission_chain', 'mod_butler_sk60', 'Bowl Transmission Chain', 'BUT-CHN-08B', 'Diamond / Rolon 08B Roller Chain')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk60_main_shaft_thrust_bearing', 'mod_butler_sk60', 'Main Shaft Thrust Bearing', 'SKF-51208', 'SKF 51208 Heavy Single Direction Thrust Ball')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk60_emergency_stop_switch', 'mod_butler_sk60', 'Emergency Stop Switch', 'SCH-XB4-ES', 'Schneider Electric XB4 Mushroom Stop')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_butler_sk100', 'cat_food', 'brand_butler', 'B-SK-100', 'butler-b-sk-100-7-5hp-spiral-dough-kneader', 'Butler Industrial Bakery Kneader Series', 'Active', 'FSSAI / CE / ISO 22000',
  7.5, 'HP', '3-Phase 415V', 1180, 720, 1260,
  285, 71.5, '{"processingCapacityKgHr":160,"batchCapacityKg":50,"bowlOrChamberVolumeLiters":100,"motorPowerHp":7.5,"motorPowerKw":5.5,"operatingSpeedRpm":"Dual Independent Speeds (125/250 RPM)","finenessMesh":"Industrial Bakery High-Gluten Consistency","contactMaterialGrade":"SS 304 Seamless Spun Bowl","bodyMaterialGrade":"Vibration-Resistant Reinforced Cast Steel","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"Cool Knead Geometry (< 2.5°C Heat Transfer)","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Dough Prep (16°C to 28°C)","safetyInterlockMechanism":"Pneumatically Assisted Guard with Dual Safety Limiters","driveMechanism":"Twin Independent Heavy Duty Gearmotor Drive","tiltOrDischargeType":"Fixed High-Side Ergonomic Discharge","ipProtectionRating":"IP56 High Washdown Protection","certificationsAndCompliance":"CE Machinery Directive, ISO 22000, FSSAI"}', '/uploads/generators/butler-food-service/butler-b-sk-100-7-5hp-spiral-dough-kneader.svg', 'https://machinespecs.in/brochures/butler-b-sk-100-7-5hp-spiral-dough-kneader.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk100_primary_heavy_v_belt', 'mod_butler_sk100', 'Primary Heavy V-Belt', 'FEN-SPA-1400', 'Fenner PowerPlus SPA-1400 Heavy Duty')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk100_spiral_tool_guide_bushing', 'mod_butler_sk100', 'Spiral Tool Guide Bushing', 'BUT-GB-100', 'Phosphor Bronze Self-Lubricating Bushing')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk100_bowl_base_drive_ring', 'mod_butler_sk100', 'Bowl Base Drive Ring', 'BUT-BDR-100', 'Nitrile Friction Drive Ring 100L')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk100_dual_stage_timer_relay', 'mod_butler_sk100', 'Dual Stage Timer Relay', 'OMR-H3CR', 'Omron H3CR Dual Time Control Relay')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_butler_sk160', 'cat_food', 'brand_butler', 'B-SK-160', 'butler-b-sk-160-10hp-spiral-dough-kneader', 'Butler Industrial Bakery Kneader Series', 'Active', 'FSSAI / CE / ISO 22000',
  10, 'HP', '3-Phase 415V', 1320, 850, 1420,
  420, 73, '{"processingCapacityKgHr":260,"batchCapacityKg":80,"bowlOrChamberVolumeLiters":160,"motorPowerHp":10,"motorPowerKw":7.5,"operatingSpeedRpm":"Dual Speed Variable Inverter Control (100 - 280 RPM)","finenessMesh":"Commercial Bread & Bun Dough Development","contactMaterialGrade":"SS 304 Mirror Polished","bodyMaterialGrade":"Heavy Fabricated Box Steel Frame with Anti-Vibration Footing","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"High-Volume Low-Friction Kinetic Tool","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Dough Prep (15°C to 28°C)","safetyInterlockMechanism":"Magnetic Interlock with Electronic Rapid Braking","driveMechanism":"Multi-Groove Poly-V Belt and Helical Gearbox","tiltOrDischargeType":"Bowl Reverse Jog Button for Easy Unloading","ipProtectionRating":"IP65 Sealed Operator Console","certificationsAndCompliance":"ISO 22000 Food Safety, CE Mark, FSSAI"}', '/uploads/generators/butler-food-service/butler-b-sk-160-10hp-spiral-dough-kneader.svg', 'https://machinespecs.in/brochures/butler-b-sk-160-10hp-spiral-dough-kneader.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk160_poly_v_serpentine_belt', 'mod_butler_sk160', 'Poly-V Serpentine Belt', 'GAT-PV-12PK', 'Gates Micro-V 12PK Heavy Duty Serpentine')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk160_helical_gear_lubricant', 'mod_butler_sk160', 'Helical Gear Lubricant', 'MOB-GEAR-630', 'Mobilgear 600 XP 220 / Mobil SHC Cibus 220')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk160_bowl_locking_clamps', 'mod_butler_sk160', 'Bowl Locking Clamps', 'BUT-BLC-160', 'SS304 Quick Action Overcenter Clamp Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk160_digital_vfd_inverter', 'mod_butler_sk160', 'Digital VFD Inverter', 'ABB-ACS-380', 'ABB ACS380 / Danfoss FC51 7.5kW Drive')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_butler_sk250', 'cat_food', 'brand_butler', 'B-SK-250', 'butler-b-sk-250-15hp-spiral-dough-kneader', 'Butler Industrial Bakery Kneader Series', 'Active', 'FSSAI / CE / ISO 22000',
  15, 'HP', '3-Phase 415V', 1550, 980, 1580,
  580, 74.5, '{"processingCapacityKgHr":420,"batchCapacityKg":125,"bowlOrChamberVolumeLiters":250,"motorPowerHp":15,"motorPowerKw":11,"operatingSpeedRpm":"Continuous Dual Inverter Speeds (100 - 300 RPM)","finenessMesh":"Continuous Automated FMCG Bakery Line Knead","contactMaterialGrade":"SS 304 Heavy Gauge","bodyMaterialGrade":"Heavy Duty Cast Pedestal with Welded Base","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"High Thermal Dissipation Tool Bar","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Dough Prep (14°C to 28°C)","safetyInterlockMechanism":"Category 4 Safety Interlock with Guard Lock Switch","driveMechanism":"Dual Motor Direct Poly-V & Helical Reduction","tiltOrDischargeType":"Hydraulic Bowl Lift Compatible Interface","ipProtectionRating":"IP65 Complete Washdown Stainless Panel","certificationsAndCompliance":"ISO 22000, CE, BIS Food Processing Safety"}', '/uploads/generators/butler-food-service/butler-b-sk-250-15hp-spiral-dough-kneader.svg', 'https://machinespecs.in/brochures/butler-b-sk-250-15hp-spiral-dough-kneader.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk250_spiral_tool_heavy_poly_v_belt', 'mod_butler_sk250', 'Spiral Tool Heavy Poly-V Belt', 'FEN-PV-16PK', 'Fenner Poly-V 16PK Heavy Industrial Drive')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk250_bowl_drive_flange_gasket', 'mod_butler_sk250', 'Bowl Drive Flange Gasket', 'BUT-BGK-250', 'Food-Grade Silicon O-Ring Seal 250L')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk250_dual_speed_motor_contactor', 'mod_butler_sk250', 'Dual Speed Motor Contactor', 'SCH-LC1D25', 'Schneider TeSys D Contactor 25A')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_butler_sk250_main_rotor_bearing_set', 'mod_butler_sk250', 'Main Rotor Bearing Set', 'SKF-22215-E', 'SKF Explorer Spherical Roller 22215')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_cont_tk100', 'cat_food', 'brand_continental', 'CE-TK-100', 'continental-equipment-ce-tk-100-3hp-steam-jacketed-kettle', 'Continental Heavy Tilting Steam Kettle Series', 'Active', 'ASME Sec VIII / IBR / FSSAI / CE',
  3, 'HP', '3-Phase 415V', 1100, 950, 1150,
  210, 62, '{"processingCapacityKgHr":100,"batchCapacityKg":85,"bowlOrChamberVolumeLiters":100,"motorPowerHp":3,"motorPowerKw":2.2,"operatingSpeedRpm":"Variable Agitator: 15 - 45 RPM","finenessMesh":"Uniform Viscous Cooking & Emulsion","contactMaterialGrade":"SS 316L Pharmaceutical / Acidic Food Grade","bodyMaterialGrade":"SS 304 Outer Jacket & Heavy Tubular Frame","electricalSupply":"415V, 3-Phase, 50 Hz (Agitator & Controls)","heatingType":"Direct Steam Injection Jacket","jacketWorkingPressureBar":3,"coolingRefrigerant":"N/A","temperatureRangeC":"60°C to 135°C","safetyInterlockMechanism":"Steam Overpressure Safety Valve & Tilting Interlock","driveMechanism":"Top-Mounted Planetary Geared Motor with Scraper Blades","tiltOrDischargeType":"Manual Worm Wheel 90° Ergonomic Tilt","ipProtectionRating":"IP65 Washdown Protected","certificationsAndCompliance":"IBR (Indian Boiler Regulations), ASME Sec VIII Div 1, FSSAI"}', '/uploads/generators/continental-equipment/continental-equipment-ce-tk-100-3hp-steam-jacketed-kettle.svg', 'https://machinespecs.in/brochures/continental-equipment-ce-tk-100-3hp-steam-jacketed-kettle.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk100_food_grade_teflon_scraper_blades', 'mod_cont_tk100', 'Food Grade Teflon Scraper Blades', 'CE-TSB-100', 'FDA Virgin PTFE Scraper Set of 4')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk100_steam_pressure_relief_valve', 'mod_cont_tk100', 'Steam Pressure Relief Valve', 'SPI-SV-30', 'Spirax Sarco 3.0 bar Bronze Safety Valve')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk100_rotary_steam_joint_seal', 'mod_cont_tk100', 'Rotary Steam Joint Seal', 'ROTO-SY-075', 'Rotoflux / Deublin 3/4" Carbon Graphite Steam Joint')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk100_steam_condensate_trap', 'mod_cont_tk100', 'Steam Condensate Trap', 'SPI-TD-16', 'Spirax Sarco Thermodynamic Steam Trap TD16')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_cont_tk200', 'cat_food', 'brand_continental', 'CE-TK-200', 'continental-equipment-ce-tk-200-5hp-steam-jacketed-kettle', 'Continental Heavy Tilting Steam Kettle Series', 'Active', 'ASME Sec VIII / IBR / FSSAI / CE',
  5, 'HP', '3-Phase 415V', 1350, 1100, 1300,
  310, 63.5, '{"processingCapacityKgHr":200,"batchCapacityKg":175,"bowlOrChamberVolumeLiters":200,"motorPowerHp":5,"motorPowerKw":3.7,"operatingSpeedRpm":"Dual Counter-Rotating: 20 - 60 RPM","finenessMesh":"Heavy Viscous Gravy, Sambhar & Halwa Cooking","contactMaterialGrade":"SS 316L Heavy Gauge","bodyMaterialGrade":"Full Stainless Steel 304 Shell & Support Legs","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"High-Efficiency Dimple Steam Jacket","jacketWorkingPressureBar":3.5,"coolingRefrigerant":"N/A","temperatureRangeC":"60°C to 140°C","safetyInterlockMechanism":"Automatic Agitator Cutoff on Tilt + Vacuum Relief","driveMechanism":"High-Torque Helical Gearmotor with Top Bridge","tiltOrDischargeType":"Motorized Hydraulic Tilting with Pouring Spout","ipProtectionRating":"IP66 High Pressure Washdown","certificationsAndCompliance":"IBR Approved, ASME Code, FSSAI Food Contact Sanitary"}', '/uploads/generators/continental-equipment/continental-equipment-ce-tk-200-5hp-steam-jacketed-kettle.svg', 'https://machinespecs.in/brochures/continental-equipment-ce-tk-200-5hp-steam-jacketed-kettle.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk200_ptfe_heavy_spring_scrapers', 'mod_cont_tk200', 'PTFE Heavy Spring Scrapers', 'CE-TSB-200', 'PTFE Food Contact Spring-Loaded Scrapers')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk200_steam_safety_relief_valve_3_5_bar', 'mod_cont_tk200', 'Steam Safety Relief Valve 3.5 Bar', 'SPI-SV-35', 'Spirax Sarco SV35 Cast Iron / Bronze')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk200_steam_rotary_union_1_inch', 'mod_cont_tk200', 'Steam Rotary Union 1 Inch', 'ROTO-SY-100', 'Deublin 1" High-Temp Carbon Rotary Union')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk200_hydraulic_tilt_oil', 'mod_cont_tk200', 'Hydraulic Tilt Oil', 'IOC-HYD-68', 'Indian Oil Servomesh / Castrol Hyspin VG 68')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_cont_tk300', 'cat_food', 'brand_continental', 'CE-TK-300', 'continental-equipment-ce-tk-300-7-5hp-steam-jacketed-kettle', 'Continental Heavy Tilting Steam Kettle Series', 'Active', 'ASME Sec VIII / IBR / FSSAI / CE',
  7.5, 'HP', '3-Phase 415V', 1550, 1250, 1450,
  420, 65, '{"processingCapacityKgHr":300,"batchCapacityKg":260,"bowlOrChamberVolumeLiters":300,"motorPowerHp":7.5,"motorPowerKw":5.5,"operatingSpeedRpm":"Variable Frequency Agitator: 15 - 55 RPM","finenessMesh":"Bulk Institutional Food & Ready-to-Eat (RTE) Processing","contactMaterialGrade":"SS 316L Heavy Dished End","bodyMaterialGrade":"Polished SS 304 Outer Cladding with Mineral Wool Insulation","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"Double Jacketed Pressurized Steam Chamber","jacketWorkingPressureBar":4,"coolingRefrigerant":"N/A","temperatureRangeC":"60°C to 145°C","safetyInterlockMechanism":"Dual Pop-Action Safety Valves + Temperature Sensor Limit","driveMechanism":"Direct Heavy Duty Hollow Shaft Gearmotor","tiltOrDischargeType":"Motorized Gearbox Tilting with Inch Jog Switch","ipProtectionRating":"IP66 Water Jet Proof","certificationsAndCompliance":"IBR Certificate Form III-C, CE, ISO 22000, FSSAI"}', '/uploads/generators/continental-equipment/continental-equipment-ce-tk-300-7-5hp-steam-jacketed-kettle.svg', 'https://machinespecs.in/brochures/continental-equipment-ce-tk-300-7-5hp-steam-jacketed-kettle.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk300_spring_loaded_scraper_blades__set_of_6_', 'mod_cont_tk300', 'Spring-Loaded Scraper Blades (Set of 6)', 'CE-TSB-300', 'Virgin White Teflon Scrapers Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk300_asme_certified_safety_valve', 'mod_cont_tk300', 'ASME Certified Safety Valve', 'SPI-SV-40', 'Spirax Sarco SV40 4.0 Bar Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk300_thermal_probe_pt100', 'mod_cont_tk300', 'Thermal Probe PT100', 'RAD-PT100-SS', 'Radix / Tempsens Sanitary Triclover PT100 RTD')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk300_stainless_steam_rotary_union', 'mod_cont_tk300', 'Stainless Steam Rotary Union', 'DEU-SS-125', 'Deublin 1-1/4" Stainless Steel Rotary Joint')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_cont_tk500', 'cat_food', 'brand_continental', 'CE-TK-500', 'continental-equipment-ce-tk-500-10hp-steam-jacketed-kettle', 'Continental Industrial Food Processing Vessel Series', 'Active', 'ASME Sec VIII / IBR / FSSAI / CE',
  10, 'HP', '3-Phase 415V', 1800, 1450, 1680,
  620, 66.5, '{"processingCapacityKgHr":500,"batchCapacityKg":440,"bowlOrChamberVolumeLiters":500,"motorPowerHp":10,"motorPowerKw":7.5,"operatingSpeedRpm":"Anchor Agitator with VFD: 10 - 50 RPM","finenessMesh":"Mass Industrial Culinary Production & Retort Feed","contactMaterialGrade":"SS 316L 6mm Thick Sanitary Finish","bodyMaterialGrade":"SS 304 Outer Cladding with High-Density Ceramic Insulation","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"Full Jacket Steam Hemispherical Vessel","jacketWorkingPressureBar":4,"coolingRefrigerant":"N/A","temperatureRangeC":"60°C to 150°C","safetyInterlockMechanism":"Dual Pressure Relief, Agitator Interlock & Emergency Pull Cord","driveMechanism":"High-Torque Planetary Drive with Inverter VFD","tiltOrDischargeType":"Heavy Hydraulic Cylinder 90° Tilting System","ipProtectionRating":"IP66 All-Stainless Enclosure","certificationsAndCompliance":"IBR Certified, ASME Boiler & Pressure Vessel Code, FSSAI"}', '/uploads/generators/continental-equipment/continental-equipment-ce-tk-500-10hp-steam-jacketed-kettle.svg', 'https://machinespecs.in/brochures/continental-equipment-ce-tk-500-10hp-steam-jacketed-kettle.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk500_heavy_scraper_blade_array__set_of_8_', 'mod_cont_tk500', 'Heavy Scraper Blade Array (Set of 8)', 'CE-TSB-500', 'FDA Approved Food Grade Heavy PTFE Scrapers')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk500_hydraulic_cylinder_seal_kit', 'mod_cont_tk500', 'Hydraulic Cylinder Seal Kit', 'PAR-CYL-SK', 'Parker Hydraulic Seal Kit for 80mm Bore Cylinder')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk500_high_pressure_steam_trap', 'mod_cont_tk500', 'High Pressure Steam Trap', 'SPI-IB-16', 'Spirax Sarco Inverted Bucket Steam Trap')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk500_triclover_sanitary_gaskets', 'mod_cont_tk500', 'Triclover Sanitary Gaskets', 'TCG-EPDM-20', '2-Inch EPDM / Silicone Sanitary Triclamp Gaskets')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_cont_tk800', 'cat_food', 'brand_continental', 'CE-TK-800', 'continental-equipment-ce-tk-800-15hp-steam-jacketed-kettle', 'Continental Industrial Food Processing Vessel Series', 'Active', 'ASME Sec VIII / IBR / FSSAI / CE',
  15, 'HP', '3-Phase 415V', 2150, 1680, 1950,
  890, 68, '{"processingCapacityKgHr":800,"batchCapacityKg":720,"bowlOrChamberVolumeLiters":800,"motorPowerHp":15,"motorPowerKw":11,"operatingSpeedRpm":"Anchor and Contra-Rotating Scrapers: 10 - 45 RPM","finenessMesh":"Large-Scale Central Kitchen & FMCG Sauce/Paste Production","contactMaterialGrade":"SS 316L Mirror Electro-Polished","bodyMaterialGrade":"Structural SS 304 Frame with Thermal Barrier Insulation","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"High-Rate Thermal Dimple Steam Jacket","jacketWorkingPressureBar":4.5,"coolingRefrigerant":"N/A","temperatureRangeC":"60°C to 155°C","safetyInterlockMechanism":"Dual Pop Valves, Vacuum Breaker & PLC Temperature Alarm","driveMechanism":"Heavy Duty Flange-Mounted Helical Planetary Gearbox","tiltOrDischargeType":"Dual Hydraulic Ram Tilting Unit","ipProtectionRating":"IP66 High-Pressure Sanitary Enclosure","certificationsAndCompliance":"IBR Class I, ASME U-Stamp Equivalent, ISO 22000, FSSAI"}', '/uploads/generators/continental-equipment/continental-equipment-ce-tk-800-15hp-steam-jacketed-kettle.svg', 'https://machinespecs.in/brochures/continental-equipment-ce-tk-800-15hp-steam-jacketed-kettle.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk800_ultra_durable_virgin_ptfe_scraper_paddles', 'mod_cont_tk800', 'Ultra-Durable Virgin PTFE Scraper Paddles', 'CE-TSB-800', 'Heavy Scraper Paddle Set for 800L Vessel')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk800_dual_relief_valve_assembly', 'mod_cont_tk800', 'Dual Relief Valve Assembly', 'SPI-SV-45-PAIR', 'Spirax Sarco SV45 Matched Pair Valves')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk800_hydraulic_power_pack_filter', 'mod_cont_tk800', 'Hydraulic Power Pack Filter', 'HYD-FLT-10M', 'Hydac / Rexroth 10 Micron Return Line Filter')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk800_mechanical_face_seal', 'mod_cont_tk800', 'Mechanical Face Seal', 'ROT-MFS-50', 'EagleBurgmann Food Grade Sanitary Mechanical Seal')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_cont_tk1000', 'cat_food', 'brand_continental', 'CE-TK-1000', 'continental-equipment-ce-tk-1000-20hp-steam-jacketed-kettle', 'Continental Industrial Food Processing Vessel Series', 'Active', 'ASME Sec VIII / IBR / FSSAI / CE',
  20, 'HP', '3-Phase 415V', 2450, 1850, 2150,
  1180, 69.5, '{"processingCapacityKgHr":1000,"batchCapacityKg":900,"bowlOrChamberVolumeLiters":1000,"motorPowerHp":20,"motorPowerKw":15,"operatingSpeedRpm":"Heavy Torque Inverter Controlled: 8 - 40 RPM","finenessMesh":"Mass Mega-Kitchen & Defense Food Rations Processing","contactMaterialGrade":"SS 316L 8mm Shell","bodyMaterialGrade":"Full SS 304 Heavy Hollow Structural Sections","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"High Pressure Multi-Zone Dimple Steam Jacket","jacketWorkingPressureBar":5,"coolingRefrigerant":"N/A","temperatureRangeC":"60°C to 160°C","safetyInterlockMechanism":"PLC Managed Multi-Level Pressure and Thermal Safety","driveMechanism":"High-Efficiency Bevel Helical Industrial Gearmotor","tiltOrDischargeType":"Twin Hydraulic Telescopic Lift Cylinders","ipProtectionRating":"IP67 Operator Touchscreen Interface","certificationsAndCompliance":"IBR High-Pressure Registration, ASME Sec VIII, FSSAI, CE"}', '/uploads/generators/continental-equipment/continental-equipment-ce-tk-1000-20hp-steam-jacketed-kettle.svg', 'https://machinespecs.in/brochures/continental-equipment-ce-tk-1000-20hp-steam-jacketed-kettle.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk1000_scraper_blade_pack__set_of_12_', 'mod_cont_tk1000', 'Scraper Blade Pack (Set of 12)', 'CE-TSB-1000', 'FDA High Heat Virgin Teflon Scrapers Pack')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk1000_twin_asme_5_bar_safety_relief_valves', 'mod_cont_tk1000', 'Twin ASME 5 Bar Safety Relief Valves', 'SPI-SV-50-PAIR', 'Spirax Sarco SV50 Matched Industrial Valves')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk1000_sanitary_diaphragm_pressure_sensor', 'mod_cont_tk1000', 'Sanitary Diaphragm Pressure Sensor', 'WIK-S10-SAN', 'WIKA Sanitary Diaphragm Flush Pressure Transmitter')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cont_tk1000_hydraulic_telescopic_seal_set', 'mod_cont_tk1000', 'Hydraulic Telescopic Seal Set', 'PAR-TEL-1000', 'Parker Heavy Duty Polyurethane Telescopic Seals')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_hobart_hl200', 'cat_food', 'brand_hobart', 'HL200', 'hobart-india-hl200-2hp-legacy-planetary-mixer', 'Hobart Legacy Commercial Planetary Series', 'Active', 'NSF / UL / CE / FSSAI',
  2, 'HP', '1-Phase 230V', 580, 490, 790,
  92, 64, '{"processingCapacityKgHr":28,"batchCapacityKg":8,"bowlOrChamberVolumeLiters":20,"motorPowerHp":2,"motorPowerKw":1.5,"operatingSpeedRpm":"3 Fixed Speeds + Stir Speed (107 / 198 / 361 RPM)","finenessMesh":"Precision Baker Emulsion & Dough Development","contactMaterialGrade":"SS 304 Sanitary Spun Bowl","bodyMaterialGrade":"Heavy Hybrid Cast Metallic Frame with Polyurethane Enamel","electricalSupply":"230V, 1-Phase, 50 Hz","heatingType":"N/A","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient Bakery Prep","safetyInterlockMechanism":"Bowl-Guard Interlock with Auto-Lock Bowl Clamps","driveMechanism":"Direct Gear-Driven Heavy Transmission with Shift-on-the-Fly","tiltOrDischargeType":"Ergonomic Single-Point Bowl-Lift Mechanism","ipProtectionRating":"IP54 Splashproof Sealed Controls","certificationsAndCompliance":"NSF Standard 8, UL Listed, CE, FSSAI Certified"}', '/uploads/generators/hobart-india/hobart-india-hl200-2hp-legacy-planetary-mixer.svg', 'https://machinespecs.in/brochures/hobart-india-hl200-2hp-legacy-planetary-mixer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl200_hobart__b__flat_beater_20_qt', 'mod_hobart_hl200', 'Hobart ''B'' Flat Beater 20 Qt', 'HOB-B-BEAT-20', 'Genuine Hobart B-BEATER-HL200 Aluminum/SS')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl200__ed__dough_hook_20_qt', 'mod_hobart_hl200', '''ED'' Dough Hook 20 Qt', 'HOB-ED-HOOK-20', 'Genuine Hobart Spiral ED-DOUGH-HL200')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl200__d__wire_whip_20_qt', 'mod_hobart_hl200', '''D'' Wire Whip 20 Qt', 'HOB-D-WHIP-20', 'Hobart D-WHIP-HL200 Stainless Wires')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl200_planetary_drive_grease', 'mod_hobart_hl200', 'Planetary Drive Grease', 'HOB-GREASE-LUB', 'Hobart Food Grade Mineral Oil Grease #326')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_hobart_hl400', 'cat_food', 'brand_hobart', 'HL400', 'hobart-india-hl400-3hp-legacy-planetary-mixer', 'Hobart Legacy Commercial Planetary Series', 'Active', 'NSF / UL / CE / FSSAI',
  3, 'HP', '3-Phase 415V', 760, 670, 1270,
  180, 66, '{"processingCapacityKgHr":55,"batchCapacityKg":18,"bowlOrChamberVolumeLiters":40,"motorPowerHp":3,"motorPowerKw":2.2,"operatingSpeedRpm":"4 Speeds: Stir (36), 1st (95), 2nd (175), 3rd (318 RPM)","finenessMesh":"Fine Institutional Confectionery & Yeast Dough","contactMaterialGrade":"SS 304 Seamless Heavy Drawn Bowl","bodyMaterialGrade":"Cast Iron Base & Rigid Upright Column","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"N/A","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient Bakery Prep","safetyInterlockMechanism":"Magnetic Interlock Safety Bowl Guard with SmartTimer","driveMechanism":"All-Gear Direct Drive Transmission with Self-Locking Worm","tiltOrDischargeType":"Power Bowl Lift with Manual Override","ipProtectionRating":"IP55 Washdown Console","certificationsAndCompliance":"NSF Sanitary, UL, CE Machinery, FSSAI"}', '/uploads/generators/hobart-india/hobart-india-hl400-3hp-legacy-planetary-mixer.svg', 'https://machinespecs.in/brochures/hobart-india-hl400-3hp-legacy-planetary-mixer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl400_flat_beater_40_qt', 'mod_hobart_hl400', 'Flat Beater 40 Qt', 'HOB-B-BEAT-40', 'Hobart Heavy B Flat Beater HL400')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl400_spiral_dough_arm_40_qt', 'mod_hobart_hl400', 'Spiral Dough Arm 40 Qt', 'HOB-ED-HOOK-40', 'Hobart ED Spiral Dough Arm HL400')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl400_heavy_wire_whip_40_qt', 'mod_hobart_hl400', 'Heavy Wire Whip 40 Qt', 'HOB-D-WHIP-40', 'Hobart D Stainless Steel Wire Whip HL400')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl400_bowl_cushion_ring', 'mod_hobart_hl400', 'Bowl Cushion Ring', 'HOB-BCR-40', 'Neoprene Sanitary Bowl Cushion O-Ring')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_hobart_hl600', 'cat_food', 'brand_hobart', 'HL600', 'hobart-india-hl600-5hp-legacy-planetary-mixer', 'Hobart Legacy Commercial Planetary Series', 'Active', 'NSF / UL / CE / FSSAI',
  5, 'HP', '3-Phase 415V', 980, 720, 1450,
  285, 67.5, '{"processingCapacityKgHr":95,"batchCapacityKg":32,"bowlOrChamberVolumeLiters":60,"motorPowerHp":5,"motorPowerKw":3.7,"operatingSpeedRpm":"4 Speeds: Stir (36), 1st (71), 2nd (128), 3rd (233 RPM)","finenessMesh":"Heavy Bread, Pizza & Confectionery Emulsion","contactMaterialGrade":"SS 304 Heavy Gauge Mirror Finished","bodyMaterialGrade":"Heavy Duty Cast Iron Monobloc Construction","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"N/A","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient Bakery Prep","safetyInterlockMechanism":"Interlocked Stainless Wire Guard with Ingredient Chute","driveMechanism":"Patented Direct Gear-Drive Transmission with VFD","tiltOrDischargeType":"Electric Power Bowl Lift Mechanism","ipProtectionRating":"IP55 Washdown Resistant","certificationsAndCompliance":"NSF/ANSI 8, UL 763, CE, FSSAI Certified Food Contact"}', '/uploads/generators/hobart-india/hobart-india-hl600-5hp-legacy-planetary-mixer.svg', 'https://machinespecs.in/brochures/hobart-india-hl600-5hp-legacy-planetary-mixer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl600_cast_ss_b_flat_beater_60_qt', 'mod_hobart_hl600', 'Cast SS B Flat Beater 60 Qt', 'HOB-B-BEAT-60', 'Hobart B-BEATER Stainless HL600')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl600_ed_dough_hook_60_qt', 'mod_hobart_hl600', 'ED Dough Hook 60 Qt', 'HOB-ED-HOOK-60', 'Hobart ED-DOUGH Heavy Spiral Hook HL600')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl600_heavy_d_wire_whisk_60_qt', 'mod_hobart_hl600', 'Heavy D Wire Whisk 60 Qt', 'HOB-D-WHIP-60', 'Hobart D-WHIP Reinforced Wire Agitator')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl600_planetary_shaft_oil_seal', 'mod_hobart_hl600', 'Planetary Shaft Oil Seal', 'HOB-POS-60', 'Sanitary Viton Shaft Oil Seal 60 Qt')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_hobart_hl800', 'cat_food', 'brand_hobart', 'HL800', 'hobart-india-hl800-7-5hp-industrial-planetary-mixer', 'Hobart Legacy Heavy Industrial Series', 'Active', 'NSF / UL / CE / FSSAI',
  7.5, 'HP', '3-Phase 415V', 1120, 810, 1650,
  440, 69, '{"processingCapacityKgHr":150,"batchCapacityKg":50,"bowlOrChamberVolumeLiters":80,"motorPowerHp":7.5,"motorPowerKw":5.5,"operatingSpeedRpm":"4 Speeds + Shift-on-the-Fly (55 - 285 RPM)","finenessMesh":"Industrial Bakery Batch Emulsification","contactMaterialGrade":"SS 304 Seamless Dished Sanitary Bowl","bodyMaterialGrade":"Heavy Vibration-Absorbing Cast Iron Frame","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"N/A","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient Bakery Prep","safetyInterlockMechanism":"Full Enclosure Interlock Guard with Front Loading Port","driveMechanism":"High-Efficiency Bevel Gear Transmission","tiltOrDischargeType":"Motorized Powered Bowl Lift with Bowl Truck Compatibility","ipProtectionRating":"IP56 Heavy Washdown","certificationsAndCompliance":"NSF, UL, CE, ISO 22000, FSSAI Schedule 4"}', '/uploads/generators/hobart-india/hobart-india-hl800-7-5hp-industrial-planetary-mixer.svg', 'https://machinespecs.in/brochures/hobart-india-hl800-7-5hp-industrial-planetary-mixer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl800_stainless_b_beater_80_qt', 'mod_hobart_hl800', 'Stainless B Beater 80 Qt', 'HOB-B-BEAT-80', 'Hobart Heavy B-BEATER HL800')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl800_ed_heavy_dough_hook_80_qt', 'mod_hobart_hl800', 'ED Heavy Dough Hook 80 Qt', 'HOB-ED-HOOK-80', 'Hobart Heavy Duty Cast Spiral Arm 80L')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl800_stainless_wire_whip_80_qt', 'mod_hobart_hl800', 'Stainless Wire Whip 80 Qt', 'HOB-D-WHIP-80', 'Hobart Reinforced Whip HL800')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl800_bowl_dolly_transport_wheels', 'mod_hobart_hl800', 'Bowl Dolly Transport Wheels', 'HOB-BDW-80', 'Heavy Polyurethane Swivel Caster Wheel Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_hobart_hl1400', 'cat_food', 'brand_hobart', 'HL1400', 'hobart-india-hl1400-10hp-industrial-planetary-mixer', 'Hobart Legacy Heavy Industrial Series', 'Active', 'NSF / UL / CE / FSSAI',
  10, 'HP', '3-Phase 415V', 1280, 950, 1850,
  610, 71, '{"processingCapacityKgHr":240,"batchCapacityKg":85,"bowlOrChamberVolumeLiters":140,"motorPowerHp":10,"motorPowerKw":7.5,"operatingSpeedRpm":"4 Speeds: Stir (28), 1st (46), 2nd (80), 3rd (150 RPM)","finenessMesh":"High-Volume FMCG Confectionery, Cake & Bread Production","contactMaterialGrade":"SS 304 Sanitary Hand Polished","bodyMaterialGrade":"Cast Iron Base Column with Sealed Enamel Finish","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"N/A","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient Bakery Prep","safetyInterlockMechanism":"Dual Redundant Magnetic Guard Switches & Emergency Stop","driveMechanism":"Planetary Reduction Helical Gearbox with Automatic Clutches","tiltOrDischargeType":"Heavy-Duty Powered Bowl Lift with Mechanical Interlock","ipProtectionRating":"IP65 Waterproof Console","certificationsAndCompliance":"NSF Standard 8, UL, CE, FSSAI Certified"}', '/uploads/generators/hobart-india/hobart-india-hl1400-10hp-industrial-planetary-mixer.svg', 'https://machinespecs.in/brochures/hobart-india-hl1400-10hp-industrial-planetary-mixer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl1400_sanitary_b_flat_beater_140_qt', 'mod_hobart_hl1400', 'Sanitary B Flat Beater 140 Qt', 'HOB-B-BEAT-140', 'Hobart B Flat Beater HL1400 Stainless')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl1400_high_gluten_ed_dough_arm_140_qt', 'mod_hobart_hl1400', 'High-Gluten ED Dough Arm 140 Qt', 'HOB-ED-HOOK-140', 'Hobart Heavy Spiral Dough Hook HL1400')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl1400_planetary_transmission_clutch_pack', 'mod_hobart_hl1400', 'Planetary Transmission Clutch Pack', 'HOB-CP-140', 'Genuine Hobart Friction Clutch Disk Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_hl1400_synthetic_food_machinery_grease', 'mod_hobart_hl1400', 'Synthetic Food Machinery Grease', 'HOB-SYN-400', 'Mobil SHC Polyrex 462 / Kluberfood NH1')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_hobart_vcm40', 'cat_food', 'brand_hobart', 'VCM-40', 'hobart-india-vcm-40-15hp-vertical-cutter-mixer', 'Hobart High-Speed Cutter Mixer Series', 'Active', 'NSF / UL / CE / FSSAI',
  15, 'HP', '3-Phase 415V', 1050, 800, 1350,
  340, 76, '{"processingCapacityKgHr":350,"batchCapacityKg":28,"bowlOrChamberVolumeLiters":40,"motorPowerHp":15,"motorPowerKw":11,"operatingSpeedRpm":"Dual High Speed: 1500 / 3000 RPM","finenessMesh":"Micro-Cut Emulsification, Puree & Meat Paste","contactMaterialGrade":"SS 316 Food Contact Grade","bodyMaterialGrade":"Stainless Steel Monobloc Casing","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"High-Shear Kinetic Dissolution","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Chilled / Ambient (0°C to 40°C)","safetyInterlockMechanism":"Electromechanical Cover Lock with Rapid 2-Sec Dynamic Brake","driveMechanism":"Direct Shaft Motor Coupling with Water-Cooled Seal","tiltOrDischargeType":"Tilting Bowl 90° with Locking Latch","ipProtectionRating":"IP66 Full Washdown Sealed","certificationsAndCompliance":"NSF Standard 8, CE, FSSAI Food Safety"}', '/uploads/generators/hobart-india/hobart-india-vcm-40-15hp-vertical-cutter-mixer.svg', 'https://machinespecs.in/brochures/hobart-india-vcm-40-15hp-vertical-cutter-mixer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_vcm40_high_speed_serrated_cutter_knife_set', 'mod_hobart_vcm40', 'High-Speed Serrated Cutter Knife Set', 'HOB-CK-40S', 'SS420 Hardened Knife Blades (Set of 2)')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_vcm40_smooth_emulsifier_blade', 'mod_hobart_vcm40', 'Smooth Emulsifier Blade', 'HOB-CK-40E', 'High Shear Puree Blade Assembly')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_vcm40_cover_silicone_gasket', 'mod_hobart_vcm40', 'Cover Silicone Gasket', 'HOB-CSG-40', 'FDA Food Grade Silicone Bowl Gasket')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_hobart_vcm40_shaft_mechanical_seal', 'mod_hobart_vcm40', 'Shaft Mechanical Seal', 'BUR-MFS-35', 'Burgmann Sanitary Carbon/Silicon Carbide Seal')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_kalsi_pulv_2hp', 'cat_food', 'brand_kalsi', 'KL-CP-2', 'kalsi-machinery-kl-cp-2-2hp-commercial-pulverizer', 'Kalsi Heavy Commercial Pulverizer Series', 'Active', 'BIS / ISO 9001 / FSSAI',
  2, 'HP', '1-Phase 230V', 680, 450, 920,
  78, 74, '{"processingCapacityKgHr":25,"batchCapacityKg":12,"bowlOrChamberVolumeLiters":12,"motorPowerHp":2,"motorPowerKw":1.5,"operatingSpeedRpm":2880,"finenessMesh":"50 - 80 Mesh","contactMaterialGrade":"SS 304 Food Grade Chamber","bodyMaterialGrade":"Heavy Cast Iron Frame with MS Stand","electricalSupply":"230V, 1-Phase, 50 Hz","heatingType":"Natural Air Circulation","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient to 42°C","safetyInterlockMechanism":"Door Locking Threaded Handwheel & Guard","driveMechanism":"V-Belt Single Stage Drive","tiltOrDischargeType":"Bottom Cotton Bag Collector","ipProtectionRating":"IP54 Splashproof","certificationsAndCompliance":"BIS IS 11461, ISO 9001:2015, FSSAI Compliant"}', '/uploads/generators/kalsi-machinery/kalsi-machinery-kl-cp-2-2hp-commercial-pulverizer.svg', 'https://machinespecs.in/brochures/kalsi-machinery-kl-cp-2-2hp-commercial-pulverizer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_2hp_ss_beater_blades_set', 'mod_kalsi_pulv_2hp', 'SS Beater Blades Set', 'KAL-BB-2HP', 'Hardened SS304 Dual Beater Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_2hp_jali___perforated_screen__set_of_6_', 'mod_kalsi_pulv_2hp', 'Jali / Perforated Screen (Set of 6)', 'KAL-JAL-SET2', 'Brass/SS 0.5mm to 3.0mm Screen Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_2hp_drive_v_belt', 'mod_kalsi_pulv_2hp', 'Drive V-Belt', 'PIX-A-38', 'Pix / Fenner A-38 Standard V-Belt')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_2hp_cotton_collector_bag', 'mod_kalsi_pulv_2hp', 'Cotton Collector Bag', 'KAL-CB-2HP', 'High Density Cotton Dust Bag')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_kalsi_pulv_3hp', 'cat_food', 'brand_kalsi', 'KL-CP-3', 'kalsi-machinery-kl-cp-3-3hp-commercial-pulverizer', 'Kalsi Heavy Commercial Pulverizer Series', 'Active', 'BIS / ISO 9001 / FSSAI',
  3, 'HP', '1-Phase / 3-Phase', 780, 520, 1040,
  110, 76, '{"processingCapacityKgHr":45,"batchCapacityKg":20,"bowlOrChamberVolumeLiters":18,"motorPowerHp":3,"motorPowerKw":2.2,"operatingSpeedRpm":2880,"finenessMesh":"60 - 100 Mesh","contactMaterialGrade":"SS 304 Food Grade","bodyMaterialGrade":"Cast Iron Body with Powder Coated Enclosure","electricalSupply":"415V 3-Phase (Opt. 230V 1-Phase), 50 Hz","heatingType":"Air Cooled Fin Geometry","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient to 45°C","safetyInterlockMechanism":"Heavy Toggle Latch with Motor Microswitch","driveMechanism":"Twin V-Belt Drive","tiltOrDischargeType":"Cyclone Cloth Collector Discharge","ipProtectionRating":"IP54","certificationsAndCompliance":"BIS Approved Machinery, FSSAI Food Hygiene"}', '/uploads/generators/kalsi-machinery/kalsi-machinery-kl-cp-3-3hp-commercial-pulverizer.svg', 'https://machinespecs.in/brochures/kalsi-machinery-kl-cp-3-3hp-commercial-pulverizer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_3hp_pulverizer_4_beater_assembly', 'mod_kalsi_pulv_3hp', 'Pulverizer 4-Beater Assembly', 'KAL-BB-3HP', 'Hardfaced SS304 Cross Beater Assembly')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_3hp_sieve_screens_kit', 'mod_kalsi_pulv_3hp', 'Sieve Screens Kit', 'KAL-JAL-SET3', 'SS Sieve Screens Kit (0.6, 0.8, 1.2, 2.0 mm)')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_3hp_drive_v_belts__pair_', 'mod_kalsi_pulv_3hp', 'Drive V-Belts (Pair)', 'FEN-B-42', 'Fenner PowerPlus B-42 Matched Pair')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_3hp_main_shaft_bearings', 'mod_kalsi_pulv_3hp', 'Main Shaft Bearings', 'NBC-6206-2RS', 'NBC / SKF 6206 Deep Groove Bearings')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_kalsi_pulv_5hp', 'cat_food', 'brand_kalsi', 'KL-CP-5', 'kalsi-machinery-kl-cp-5-5hp-commercial-pulverizer', 'Kalsi Heavy Commercial Pulverizer Series', 'Active', 'BIS / ISO 9001 / FSSAI',
  5, 'HP', '3-Phase 415V', 920, 620, 1180,
  165, 78.5, '{"processingCapacityKgHr":80,"batchCapacityKg":35,"bowlOrChamberVolumeLiters":26,"motorPowerHp":5,"motorPowerKw":3.7,"operatingSpeedRpm":2880,"finenessMesh":"60 - 120 Mesh","contactMaterialGrade":"SS 304 Food Grade","bodyMaterialGrade":"Reinforced Rigid Steel Stand with Vibration Mounts","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"External Chamber Air Heat Dissipation","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient to 48°C","safetyInterlockMechanism":"Double Microswitch Chamber Interlock","driveMechanism":"Dual B-Section V-Belt Drive","tiltOrDischargeType":"Cyclone Collector Hopper with Fabric Filter","ipProtectionRating":"IP55 Washdown","certificationsAndCompliance":"ISO 9001:2015, BIS Standard, FSSAI"}', '/uploads/generators/kalsi-machinery/kalsi-machinery-kl-cp-5-5hp-commercial-pulverizer.svg', 'https://machinespecs.in/brochures/kalsi-machinery-kl-cp-5-5hp-commercial-pulverizer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_5hp_hammer_beaters_set', 'mod_kalsi_pulv_5hp', 'Hammer Beaters Set', 'KAL-HB-5HP', 'Manganese Steel / SS Hardened Beaters Set of 6')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_5hp_serrated_liners_set', 'mod_kalsi_pulv_5hp', 'Serrated Liners Set', 'KAL-LNR-5HP', 'SS304 Chamber Serrated Breaker Liners')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_5hp_drive_belts__pair_', 'mod_kalsi_pulv_5hp', 'Drive Belts (Pair)', 'FEN-B-48', 'Fenner PowerPlus B-48 Pair')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_5hp_cyclone_filter_sleeve', 'mod_kalsi_pulv_5hp', 'Cyclone Filter Sleeve', 'KAL-CFS-5HP', 'Cotton Canvas Filter Sleeve')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_kalsi_pulv_75hp', 'cat_food', 'brand_kalsi', 'KL-CP-7.5', 'kalsi-machinery-kl-cp-7-5-7-5hp-commercial-pulverizer', 'Kalsi Heavy Commercial Pulverizer Series', 'Active', 'BIS / ISO 9001 / FSSAI',
  7.5, 'HP', '3-Phase 415V', 1080, 720, 1320,
  235, 80.5, '{"processingCapacityKgHr":130,"batchCapacityKg":55,"bowlOrChamberVolumeLiters":40,"motorPowerHp":7.5,"motorPowerKw":5.5,"operatingSpeedRpm":2880,"finenessMesh":"80 - 150 Mesh","contactMaterialGrade":"SS 304 Food Grade","bodyMaterialGrade":"Heavy Structural Channel Frame","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"Forced Draft Air Swept Chamber","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient to 50°C","safetyInterlockMechanism":"Mechanical Deadbolt & Microswitch Interlock","driveMechanism":"Triple B-Section V-Belt Drive","tiltOrDischargeType":"Cyclone Separator with Twin Filter Bags","ipProtectionRating":"IP55","certificationsAndCompliance":"BIS Certified, ISO 9001:2015, FSSAI"}', '/uploads/generators/kalsi-machinery/kalsi-machinery-kl-cp-7-5-7-5hp-commercial-pulverizer.svg', 'https://machinespecs.in/brochures/kalsi-machinery-kl-cp-7-5-7-5hp-commercial-pulverizer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_75hp_heavy_duty_rotor_hammers', 'mod_kalsi_pulv_75hp', 'Heavy Duty Rotor Hammers', 'KAL-RH-75', 'Tungsten Hardfaced Beater Kit')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_75hp_perforated_screen_0_6mm', 'mod_kalsi_pulv_75hp', 'Perforated Screen 0.6mm', 'KAL-SCR-06', '0.6mm Heavy Duty Perforated SS Screen')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_75hp_drive_belts__set_of_3_', 'mod_kalsi_pulv_75hp', 'Drive Belts (Set of 3)', 'FEN-B-52-3X', 'Fenner PowerPlus B-52 Triple Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_75hp_flange_bearings', 'mod_kalsi_pulv_75hp', 'Flange Bearings', 'SKF-FY-30', 'SKF FY30 4-Bolt Flange Housing Unit')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_kalsi_pulv_10hp', 'cat_food', 'brand_kalsi', 'KL-CP-10', 'kalsi-machinery-kl-cp-10-10hp-commercial-pulverizer', 'Kalsi Heavy Commercial Pulverizer Series', 'Active', 'BIS / ISO 9001 / FSSAI',
  10, 'HP', '3-Phase 415V', 1220, 800, 1420,
  310, 82.5, '{"processingCapacityKgHr":190,"batchCapacityKg":85,"bowlOrChamberVolumeLiters":60,"motorPowerHp":10,"motorPowerKw":7.5,"operatingSpeedRpm":2880,"finenessMesh":"80 - 180 Mesh","contactMaterialGrade":"SS 304 Food Grade","bodyMaterialGrade":"High-Tensile Fabricated Steel Bed","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"High-Volume Centrifugal Sieve Airflow","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient to 52°C","safetyInterlockMechanism":"Electronic Rotor Rotation Cutout","driveMechanism":"4x B-Section V-Belt Transmission","tiltOrDischargeType":"Cyclone with Double Bag Collector Unit","ipProtectionRating":"IP55","certificationsAndCompliance":"BIS IS 11461, FSSAI Food Machinery Norms"}', '/uploads/generators/kalsi-machinery/kalsi-machinery-kl-cp-10-10hp-commercial-pulverizer.svg', 'https://machinespecs.in/brochures/kalsi-machinery-kl-cp-10-10hp-commercial-pulverizer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_10hp_heavy_beater_blades_kit', 'mod_kalsi_pulv_10hp', 'Heavy Beater Blades Kit', 'KAL-BB-10HP', 'Hardened Chrome SS304 Beater Set of 8')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_10hp_micro_screen_0_4mm', 'mod_kalsi_pulv_10hp', 'Micro Screen 0.4mm', 'KAL-SCR-04', '0.4mm Fine Grinding Screen Sheet')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_10hp_matched_v_belts__set_of_4_', 'mod_kalsi_pulv_10hp', 'Matched V-Belts (Set of 4)', 'FEN-B-58-4X', 'Fenner PowerPlus B-58 Quad Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_10hp_shaft_seals_pack', 'mod_kalsi_pulv_10hp', 'Shaft Seals Pack', 'KAL-SSP-10', 'Food Grade Teflon Gland Packing')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_kalsi_pulv_15hp', 'cat_food', 'brand_kalsi', 'KL-CP-15', 'kalsi-machinery-kl-cp-15-15hp-commercial-pulverizer', 'Kalsi Heavy Commercial Pulverizer Series', 'Active', 'BIS / ISO 9001 / FSSAI',
  15, 'HP', '3-Phase 415V', 1380, 890, 1560,
  420, 84, '{"processingCapacityKgHr":300,"batchCapacityKg":135,"bowlOrChamberVolumeLiters":90,"motorPowerHp":15,"motorPowerKw":11,"operatingSpeedRpm":2880,"finenessMesh":"100 - 200 Mesh","contactMaterialGrade":"SS 304 Food Grade","bodyMaterialGrade":"Heavy Steel Channel Base with Anti-Vibration Footers","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"High Throughput Pneumatic Sieve Draft","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient to 55°C","safetyInterlockMechanism":"Zero-Speed Magnetic Safety Door Switch","driveMechanism":"4x C-Section V-Belt Industrial Drive","tiltOrDischargeType":"Continuous Cyclone Blower Hopper","ipProtectionRating":"IP55 Washdown Protected","certificationsAndCompliance":"BIS Certified, ISO 9001:2015, FSSAI"}', '/uploads/generators/kalsi-machinery/kalsi-machinery-kl-cp-15-15hp-commercial-pulverizer.svg', 'https://machinespecs.in/brochures/kalsi-machinery-kl-cp-15-15hp-commercial-pulverizer.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_15hp_hardened_stellite_beater_hammers', 'mod_kalsi_pulv_15hp', 'Hardened Stellite Beater Hammers', 'KAL-HB-15HP', 'Stellite Hardfaced Beater Set of 8')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_15hp_screen_liner_assembly', 'mod_kalsi_pulv_15hp', 'Screen Liner Assembly', 'KAL-SLA-15', 'SS304 Corrugated Heavy Impact Liner')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_15hp_heavy_c_belts__set_of_4_', 'mod_kalsi_pulv_15hp', 'Heavy C-Belts (Set of 4)', 'FEN-C-68-4X', 'Fenner PowerPlus C-68 Matched Quad')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kalsi_pulv_15hp_heavy_pillow_block_bearings', 'mod_kalsi_pulv_15hp', 'Heavy Pillow Block Bearings', 'SKF-SY-40', 'SKF SY40 Plumber Block Housing Unit')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_cookman_tk150', 'cat_food', 'brand_cookman', 'CK-TK-150', 'cookman-equipment-ck-tk-150-3hp-steam-boiling-pan', 'Cookman Commercial Steam Boiling Pan Series', 'Active', 'IBR / FSSAI / ISO 22000',
  3, 'HP', '3-Phase 415V', 1200, 1000, 1200,
  250, 63, '{"processingCapacityKgHr":150,"batchCapacityKg":130,"bowlOrChamberVolumeLiters":150,"motorPowerHp":3,"motorPowerKw":2.2,"operatingSpeedRpm":"Variable Agitator: 15 - 40 RPM","finenessMesh":"Uniform Commercial Gravy & Rice Cooking","contactMaterialGrade":"SS 304 Food Contact Grade","bodyMaterialGrade":"SS 304 External Cladding with Rockwool Insulation","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"Full Steam Jacketed Vessel","jacketWorkingPressureBar":3,"coolingRefrigerant":"N/A","temperatureRangeC":"60°C to 135°C","safetyInterlockMechanism":"Pressure Relief Safety Valve & Vacuum Breaker","driveMechanism":"Top Bridge Helical Geared Motor with Scraper Agitators","tiltOrDischargeType":"Manual Worm Wheel 90° Tilting Handle","ipProtectionRating":"IP65 Waterproof","certificationsAndCompliance":"IBR Boiler Regulation, ISO 22000, FSSAI Certified"}', '/uploads/generators/cookman-equipment/cookman-equipment-ck-tk-150-3hp-steam-boiling-pan.svg', 'https://machinespecs.in/brochures/cookman-equipment-ck-tk-150-3hp-steam-boiling-pan.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_tk150_teflon_food_scraper_blades', 'mod_cookman_tk150', 'Teflon Food Scraper Blades', 'CK-TSB-150', 'FDA Virgin PTFE Scrapers (Set of 4)')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_tk150_steam_safety_relief_valve', 'mod_cookman_tk150', 'Steam Safety Relief Valve', 'SPI-SV-30-CK', 'Spirax Sarco 3.0 Bar Safety Valve')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_tk150_rotary_steam_union_3_4_', 'mod_cookman_tk150', 'Rotary Steam Union 3/4"', 'ROTO-34-CK', 'Rotoflux / Deublin 3/4" Carbon Steam Joint')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_tk150_condensate_ball_float_trap', 'mod_cookman_tk150', 'Condensate Ball Float Trap', 'SPI-FT-14', 'Spirax Sarco FT14 Float Steam Trap')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_cookman_tk250', 'cat_food', 'brand_cookman', 'CK-TK-250', 'cookman-equipment-ck-tk-250-5hp-steam-boiling-pan', 'Cookman Commercial Steam Boiling Pan Series', 'Active', 'IBR / FSSAI / ISO 22000',
  5, 'HP', '3-Phase 415V', 1400, 1150, 1350,
  350, 64.5, '{"processingCapacityKgHr":250,"batchCapacityKg":215,"bowlOrChamberVolumeLiters":250,"motorPowerHp":5,"motorPowerKw":3.7,"operatingSpeedRpm":"Variable Agitator: 15 - 50 RPM","finenessMesh":"High-Volume Catering & Confectionery Boiling","contactMaterialGrade":"SS 316 Food Contact Vessel","bodyMaterialGrade":"Heavy SS 304 Outer Structure","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"Dimple Steam Jacketed Hemispherical Shell","jacketWorkingPressureBar":3.5,"coolingRefrigerant":"N/A","temperatureRangeC":"60°C to 140°C","safetyInterlockMechanism":"Automatic Agitator Stop on Tilt Sensor","driveMechanism":"Planetary Reduction Geared Motor with Scrapers","tiltOrDischargeType":"Motorized Gearbox Tilting with Inch Control","ipProtectionRating":"IP65 Washdown Protected","certificationsAndCompliance":"IBR Registered, ISO 22000, FSSAI Food Machinery Norms"}', '/uploads/generators/cookman-equipment/cookman-equipment-ck-tk-250-5hp-steam-boiling-pan.svg', 'https://machinespecs.in/brochures/cookman-equipment-ck-tk-250-5hp-steam-boiling-pan.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_tk250_heavy_ptfe_scrapers_set', 'mod_cookman_tk250', 'Heavy PTFE Scrapers Set', 'CK-TSB-250', 'Teflon Food Scraper Set (6 Blades)')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_tk250_steam_safety_relief_valve_3_5_bar', 'mod_cookman_tk250', 'Steam Safety Relief Valve 3.5 Bar', 'SPI-SV-35-CK', 'Spirax Sarco SV35 Certified Valve')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_tk250_sanitary_steam_rotary_joint_1_', 'mod_cookman_tk250', 'Sanitary Steam Rotary Joint 1"', 'ROTO-100-CK', 'Deublin 1-Inch Carbon Steam Union')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_tk250_triclamp_sanitary_gaskets', 'mod_cookman_tk250', 'Triclamp Sanitary Gaskets', 'CK-TCG-15', 'Food Grade 1.5" Silicon Triclamp Gaskets')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_cookman_tk400', 'cat_food', 'brand_cookman', 'CK-TK-400', 'cookman-equipment-ck-tk-400-7-5hp-steam-boiling-pan', 'Cookman Commercial Steam Boiling Pan Series', 'Active', 'IBR / FSSAI / ISO 22000',
  7.5, 'HP', '3-Phase 415V', 1650, 1300, 1520,
  490, 66, '{"processingCapacityKgHr":400,"batchCapacityKg":350,"bowlOrChamberVolumeLiters":400,"motorPowerHp":7.5,"motorPowerKw":5.5,"operatingSpeedRpm":"Heavy Scraper Agitator: 12 - 45 RPM","finenessMesh":"Bulk Institutional Food & Ready-to-Eat Gravies","contactMaterialGrade":"SS 316 Dished Sanitary Shell","bodyMaterialGrade":"Full SS 304 High-Density Insulated Cladding","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"Double Jacketed Pressurized Steam Vessel","jacketWorkingPressureBar":4,"coolingRefrigerant":"N/A","temperatureRangeC":"60°C to 145°C","safetyInterlockMechanism":"Twin Safety Valves + Hydraulic Tilt Lock","driveMechanism":"High-Torque Hollow Shaft Gearmotor","tiltOrDischargeType":"Hydraulic Ram 90° Smooth Tilting","ipProtectionRating":"IP66 Water Jet Proof","certificationsAndCompliance":"IBR Boiler Inspectorate Certified, CE, FSSAI"}', '/uploads/generators/cookman-equipment/cookman-equipment-ck-tk-400-7-5hp-steam-boiling-pan.svg', 'https://machinespecs.in/brochures/cookman-equipment-ck-tk-400-7-5hp-steam-boiling-pan.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_tk400_spring_loaded_teflon_scrapers__set_of_8_', 'mod_cookman_tk400', 'Spring-Loaded Teflon Scrapers (Set of 8)', 'CK-TSB-400', 'FDA PTFE Scraper Blade Pack 400L')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_tk400_safety_relief_valve_4_bar', 'mod_cookman_tk400', 'Safety Relief Valve 4 Bar', 'SPI-SV-40-CK', 'Spirax Sarco SV40 Bronze Safety Valve')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_tk400_hydraulic_tilt_power_pack_oil', 'mod_cookman_tk400', 'Hydraulic Tilt Power Pack Oil', 'SER-VG-68', 'Indian Oil Servomesh VG 68 Hydraulic Oil')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_tk400_pt100_temperature_sensor', 'mod_cookman_tk400', 'PT100 Temperature Sensor', 'TMP-PT100-TC', 'Tempsens Sanitary Triclover PT100 Sensor')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_cookman_dk50', 'cat_food', 'brand_cookman', 'CK-DK-50', 'cookman-equipment-ck-dk-50-5hp-commercial-atta-kneader', 'Cookman Heavy Commercial Atta Kneader Series', 'Active', 'FSSAI / ISO 22000 / CE',
  5, 'HP', '3-Phase 415V', 950, 620, 1050,
  175, 70, '{"processingCapacityKgHr":90,"batchCapacityKg":25,"bowlOrChamberVolumeLiters":55,"motorPowerHp":5,"motorPowerKw":3.7,"operatingSpeedRpm":"Dual Arm: 45 / 90 RPM","finenessMesh":"Uniform Roti & Chapati Atta Kneading","contactMaterialGrade":"SS 304 Food Grade Drum","bodyMaterialGrade":"Heavy Steel Fabricated Stand","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"Low Heat Transfer Friction Design","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient Dough Prep","safetyInterlockMechanism":"Cover Microswitch with Emergency Reverse","driveMechanism":"Heavy Duty Gearbox & Chain Transmission","tiltOrDischargeType":"Tilting Drum 90° Manual Lock","ipProtectionRating":"IP54 Washdown","certificationsAndCompliance":"ISO 22000:2018, FSSAI Food Contact Sanitary"}', '/uploads/generators/cookman-equipment/cookman-equipment-ck-dk-50-5hp-commercial-atta-kneader.svg', 'https://machinespecs.in/brochures/cookman-equipment-ck-dk-50-5hp-commercial-atta-kneader.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_dk50_ss_kneader_arm', 'mod_cookman_dk50', 'SS Kneader Arm', 'CK-KA-50', 'SS304 Heavy Duty Atta Mixing Blade')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_dk50_drive_roller_chain', 'mod_cookman_dk50', 'Drive Roller Chain', 'ROL-08B-1', 'Rolon / Diamond 08B Single Strand Chain')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_dk50_gearbox_food_lubricant', 'mod_cookman_dk50', 'Gearbox Food Lubricant', 'MOB-SHC-220', 'Mobil SHC Cibus 220 Food Grade Gear Oil')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_dk50_drum_bushing_set', 'mod_cookman_dk50', 'Drum Bushing Set', 'CK-DB-50', 'Self-Lubricating Bronze Flanged Bushing Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_cookman_dk100', 'cat_food', 'brand_cookman', 'CK-DK-100', 'cookman-equipment-ck-dk-100-7-5hp-commercial-atta-kneader', 'Cookman Heavy Commercial Atta Kneader Series', 'Active', 'FSSAI / ISO 22000 / CE',
  7.5, 'HP', '3-Phase 415V', 1150, 750, 1220,
  280, 71.5, '{"processingCapacityKgHr":180,"batchCapacityKg":50,"bowlOrChamberVolumeLiters":110,"motorPowerHp":7.5,"motorPowerKw":5.5,"operatingSpeedRpm":"Dual Arm: 45 / 90 RPM","finenessMesh":"Commercial Naan, Roti & Paratha Dough Prep","contactMaterialGrade":"SS 304 Heavy Gauge","bodyMaterialGrade":"Heavy Steel Channel Frame Powder Coated","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"Low Heat Transfer Tool Design","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient Dough Prep","safetyInterlockMechanism":"Safety Screen Microswitch Interlock & Emergency Stop","driveMechanism":"Dual Stage Heavy Worm Reduction Gearbox","tiltOrDischargeType":"Motorized Drum Tilting Discharge","ipProtectionRating":"IP55 Washdown","certificationsAndCompliance":"ISO 22000, CE, FSSAI Food Equipment Standards"}', '/uploads/generators/cookman-equipment/cookman-equipment-ck-dk-100-7-5hp-commercial-atta-kneader.svg', 'https://machinespecs.in/brochures/cookman-equipment-ck-dk-100-7-5hp-commercial-atta-kneader.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_dk100_ss_s_type_kneader_blades_pair', 'mod_cookman_dk100', 'SS S-Type Kneader Blades Pair', 'CK-KA-100', 'Hardened SS304 Twin Kneader Blades')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_dk100_heavy_drive_v_belt_set', 'mod_cookman_dk100', 'Heavy Drive V-Belt Set', 'FEN-B-50-2X', 'Fenner PowerPlus B-50 Matched Pair')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_dk100_shaft_nitrile_oil_seal', 'mod_cookman_dk100', 'Shaft Nitrile Oil Seal', 'CK-NOS-45', 'Food Grade 45mm Nitrile Shaft Seal')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_dk100_tilting_gear_drive_motor', 'mod_cookman_dk100', 'Tilting Gear Drive Motor', 'CK-TGM-05', '0.5 HP 3-Phase Worm Reduction Tilt Motor')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_cookman_dk200', 'cat_food', 'brand_cookman', 'CK-DK-200', 'cookman-equipment-ck-dk-200-10hp-commercial-atta-kneader', 'Cookman Heavy Commercial Atta Kneader Series', 'Active', 'FSSAI / ISO 22000 / CE',
  10, 'HP', '3-Phase 415V', 1380, 890, 1380,
  420, 73, '{"processingCapacityKgHr":340,"batchCapacityKg":100,"bowlOrChamberVolumeLiters":220,"motorPowerHp":10,"motorPowerKw":7.5,"operatingSpeedRpm":"Heavy Duty Dual Speed: 40 / 80 RPM","finenessMesh":"Industrial Roti Automation Lines & Food Processing","contactMaterialGrade":"SS 304 Sanitary Hand Buffed","bodyMaterialGrade":"Reinforced Structural Box Channel Construction","electricalSupply":"415V, 3-Phase, 50 Hz","heatingType":"Low Kinetic Heat Build-up","jacketWorkingPressureBar":0,"coolingRefrigerant":"N/A","temperatureRangeC":"Ambient Dough Prep","safetyInterlockMechanism":"Electromechanical Guard Lock & Safety Trip Bar","driveMechanism":"Heavy Duty Helical Bevel Gear Drive with VFD Option","tiltOrDischargeType":"Hydraulic Tilting Discharge Mechanism","ipProtectionRating":"IP65 Waterproof Electrical Panel","certificationsAndCompliance":"ISO 22000:2018, CE, FSSAI Certified"}', '/uploads/generators/cookman-equipment/cookman-equipment-ck-dk-200-10hp-commercial-atta-kneader.svg', 'https://machinespecs.in/brochures/cookman-equipment-ck-dk-200-10hp-commercial-atta-kneader.pdf'
) ON CONFLICT(id) DO UPDATE SET
  category_id = excluded.category_id,
  brand_id = excluded.brand_id,
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  production_status = excluded.production_status,
  compliance_standard = excluded.compliance_standard,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  phase_or_power_type = excluded.phase_or_power_type,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba,
  specs_json = excluded.specs_json,
  image_url = excluded.image_url,
  brochure_r2_url = excluded.brochure_r2_url,
  updated_at = datetime('now');

INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_dk200_heavy_duty_ss_kneader_blade_assembly', 'mod_cookman_dk200', 'Heavy Duty SS Kneader Blade Assembly', 'CK-KA-200', 'Cast SS304 Heavy Mixing Tool Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_dk200_heavy_duty_drive_belts_set', 'mod_cookman_dk200', 'Heavy Duty Drive Belts Set', 'FEN-B-62-3X', 'Fenner PowerPlus B-62 Triple Set')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_dk200_spherical_roller_bearings', 'mod_cookman_dk200', 'Spherical Roller Bearings', 'SKF-22210-E', 'SKF Explorer 22210 Heavy Roller Bearing')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cookman_dk200_hydraulic_tilting_power_pack_pump', 'mod_cookman_dk200', 'Hydraulic Tilting Power Pack Pump', 'YUK-PUMP-2HP', 'Yuken / Polyhydron 2HP Hydraulic Gear Pump')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

