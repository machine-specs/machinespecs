-- MachineSpecs.in Cloudflare D1 Industrial Air Compressors Seed

-- 1. Category
INSERT INTO categories (id, name, slug, icon_name, description, spec_schema_json, is_active)
VALUES ('cat_compressor', 'Industrial Air Compressors', 'industrial-air-compressors', 'Wind', 'Rotary screw, reciprocating, and centrifugal air compressors engineered for plant utilities, CNC machine shops, and textile mills.', '{"groups":[{"name":"Compressor Performance","fields":[{"key":"freeAirDeliveryCfm","label":"Free Air Delivery","unit":"CFM"},{"key":"workingPressureBar","label":"Working Pressure","unit":"bar"},{"key":"motorPowerHp","label":"Motor Power","unit":"HP"},{"key":"coolingMethod","label":"Cooling Method","unit":""}]}]}', 1)
ON CONFLICT(id) DO UPDATE SET is_active = 1;

-- 2. Brands
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_elgi', 'ELGi Equipments', 'elgi-equipments', 'India', 'Global air compressor manufacturer headquartered in Coimbatore, India. Pioneer in energy-efficient lubricated rotary screw (EG Series) and oil-free compressors.', 'ELGi Airmate PAN-India service network with UPTIME assurance and 10-year warranty on airends.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_atlas_copco', 'Atlas Copco India', 'atlas-copco-india', 'India', 'Pioneering Swedish-Indian industrial compressor engineering with advanced VSD+ variable speed drive screw technology, built in Pune, India.', 'Atlas Copco Authorized Service centers with SMARTLINK remote monitoring across 80+ industrial clusters.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_ingersoll', 'Ingersoll Rand India', 'ingersoll-rand-india', 'India', 'Renowned manufacturer of heavy-duty industrial rotary screw and reciprocating utility compressors with manufacturing plants in Naroda and Sahibabad.', 'Comprehensive Care maintenance contracts and original Ultra Coolant spare parts warranty.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_kaeser', 'Kaeser Compressors India', 'kaeser-compressors', 'India', 'Premium German compressed air systems engineered with SIGMA Profile airends, assembled in Pune with industry-leading specific power efficiency.', 'Kaeser Sigma Air Care maintenance with 24-hour rapid spare delivery across India.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_cp', 'Chicago Pneumatic India', 'chicago-pneumatic', 'India', 'Trusted global manufacturer of durable rotary screw and piston compressors with full-scale Indian manufacturing in Chakan, Pune.', 'Over 150 authorized service dealers across tier 1-3 Indian manufacturing hubs.')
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
  'mod_elgi_eg11', 'cat_compressor', 'brand_elgi', 'EG 11-8.5', 'elgi-eg11-8-5-rotary-screw', 'ELGi EG Series', 'Active', 'ISO 1217',
  68, 'CFM', '3-Phase 415V', 1100, 850, 1200,
  420, 69, '{"freeAirDeliveryCfm":68,"workingPressureBar":8.5,"motorPowerHp":15,"motorPowerKw":11,"coolingMethod":"Air Cooled","airendType":"Single Stage Oil-Flooded Screw","dischargeTemperatureC":75,"airOutletSizeInch":"0.75 BSP","oilCapacityLiters":5.5,"starterType":"Star-Delta / VFD Option"}', '/uploads/generators/elgi-equipments/elgi-eg11-8-5-rotary-screw.svg', 'https://media.machinespecs.in/brochures/elgi-eg11-8-5-rotary-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_elgi_eg11_10', 'cat_compressor', 'brand_elgi', 'EG 11-10', 'elgi-eg11-10-rotary-screw', 'ELGi EG Series', 'Active', 'ISO 1217',
  60, 'CFM', '3-Phase 415V', 1100, 850, 1200,
  420, 69, '{"freeAirDeliveryCfm":60,"workingPressureBar":10,"motorPowerHp":15,"motorPowerKw":11,"coolingMethod":"Air Cooled","airendType":"Single Stage Oil-Flooded Screw","dischargeTemperatureC":75,"airOutletSizeInch":"0.75 BSP","oilCapacityLiters":5.5,"starterType":"Star-Delta Integrated"}', '/uploads/generators/elgi-equipments/elgi-eg11-10-rotary-screw.svg', 'https://media.machinespecs.in/brochures/elgi-eg11-10-rotary-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_elgi_eg15', 'cat_compressor', 'brand_elgi', 'EG 15-8.5', 'elgi-eg15-8-5-rotary-screw', 'ELGi EG Series', 'Active', 'ISO 1217',
  95, 'CFM', '3-Phase 415V', 1300, 900, 1350,
  540, 69, '{"freeAirDeliveryCfm":95,"workingPressureBar":8.5,"motorPowerHp":20,"motorPowerKw":15,"coolingMethod":"Air Cooled","airendType":"Single Stage Oil-Flooded Screw eta-V","dischargeTemperatureC":76,"airOutletSizeInch":"1.00 BSP","oilCapacityLiters":7,"starterType":"Star-Delta Integrated"}', '/uploads/generators/elgi-equipments/elgi-eg15-8-5-rotary-screw.svg', 'https://media.machinespecs.in/brochures/elgi-eg15-8-5-rotary-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_elgi_eg18', 'cat_compressor', 'brand_elgi', 'EG 18-8.5', 'elgi-eg18-8-5-rotary-screw', 'ELGi EG Series', 'Active', 'ISO 1217',
  118, 'CFM', '3-Phase 415V', 1350, 920, 1380,
  610, 69, '{"freeAirDeliveryCfm":118,"workingPressureBar":8.5,"motorPowerHp":25,"motorPowerKw":18.5,"coolingMethod":"Air Cooled","airendType":"Single Stage Oil-Flooded Screw eta-V","dischargeTemperatureC":77,"airOutletSizeInch":"1.00 BSP","oilCapacityLiters":8,"starterType":"Star-Delta Integrated"}', '/uploads/generators/elgi-equipments/elgi-eg18-8-5-rotary-screw.svg', 'https://media.machinespecs.in/brochures/elgi-eg18-8-5-rotary-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_elgi_eg22_85', 'cat_compressor', 'brand_elgi', 'EG 22-8.5', 'elgi-eg22-8-5-rotary-screw', 'ELGi EG Series', 'Active', 'ISO 1217',
  142, 'CFM', '3-Phase 415V', 1450, 950, 1400,
  680, 69, '{"freeAirDeliveryCfm":142,"workingPressureBar":8.5,"motorPowerHp":30,"motorPowerKw":22,"coolingMethod":"Air Cooled with High Efficiency Aftercooler","airendType":"Single Stage Oil-Flooded Screw with eta-V Rotor","dischargeTemperatureC":78,"airOutletSizeInch":"1.00 BSP","oilCapacityLiters":9,"starterType":"Star-Delta Integrated"}', '/uploads/generators/elgi-equipments/elgi-eg22-8-5-rotary-screw.svg', 'https://media.machinespecs.in/brochures/elgi-eg22-8-5-rotary-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_elgi_eg22', 'cat_compressor', 'brand_elgi', 'EG 22-9.5', 'elgi-eg22-9-5-rotary-screw', 'ELGi EG Series', 'Active', 'ISO 1217',
  135, 'CFM', '3-Phase 415V', 1450, 950, 1400,
  680, 69, '{"freeAirDeliveryCfm":135,"workingPressureBar":9.5,"motorPowerHp":30,"motorPowerKw":22,"coolingMethod":"Air Cooled with High Efficiency Aftercooler","airendType":"Single Stage Oil-Flooded Screw with eta-V Rotor","dischargeTemperatureC":78,"airOutletSizeInch":"1.00 BSP","oilCapacityLiters":9,"starterType":"Star-Delta Integrated"}', '/uploads/generators/elgi-equipments/elgi-eg22-9-5-rotary-screw.svg', 'https://media.machinespecs.in/brochures/elgi-eg22-9-5-rotary-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_elgi_eg30', 'cat_compressor', 'brand_elgi', 'EG 30-8.5', 'elgi-eg30-8-5-rotary-screw', 'ELGi EG Series', 'Active', 'ISO 1217',
  195, 'CFM', '3-Phase 415V', 1650, 1050, 1550,
  890, 70, '{"freeAirDeliveryCfm":195,"workingPressureBar":8.5,"motorPowerHp":40,"motorPowerKw":30,"coolingMethod":"Air Cooled","airendType":"eta-V Rotor Direct Coupled","dischargeTemperatureC":79,"airOutletSizeInch":"1.25 BSP","oilCapacityLiters":14,"starterType":"Star-Delta Integrated"}', '/uploads/generators/elgi-equipments/elgi-eg30-8-5-rotary-screw.svg', 'https://media.machinespecs.in/brochures/elgi-eg30-8-5-rotary-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_elgi_eg37', 'cat_compressor', 'brand_elgi', 'EG 37-8.5', 'elgi-eg37-8-5-rotary-screw', 'ELGi EG Series', 'Active', 'ISO 1217',
  240, 'CFM', '3-Phase 415V', 1750, 1100, 1600,
  1050, 70, '{"freeAirDeliveryCfm":240,"workingPressureBar":8.5,"motorPowerHp":50,"motorPowerKw":37,"coolingMethod":"Air Cooled Heavy Industrial","airendType":"eta-V Rotor Direct Coupled","dischargeTemperatureC":80,"airOutletSizeInch":"1.50 BSP","oilCapacityLiters":18,"starterType":"Star-Delta Integrated"}', '/uploads/generators/elgi-equipments/elgi-eg37-8-5-rotary-screw.svg', 'https://media.machinespecs.in/brochures/elgi-eg37-8-5-rotary-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_elgi_eg45', 'cat_compressor', 'brand_elgi', 'EG 45-8.5', 'elgi-eg45-8-5-rotary-screw', 'ELGi EG Series', 'Active', 'ISO 1217',
  292, 'CFM', '3-Phase 415V', 1950, 1150, 1700,
  1280, 71, '{"freeAirDeliveryCfm":292,"workingPressureBar":8.5,"motorPowerHp":60,"motorPowerKw":45,"coolingMethod":"Air Cooled High Capacity","airendType":"Single Stage eta-V Screw","dischargeTemperatureC":82,"airOutletSizeInch":"1.50 BSP","oilCapacityLiters":22,"starterType":"Star-Delta Integrated"}', '/uploads/generators/elgi-equipments/elgi-eg45-8-5-rotary-screw.svg', 'https://media.machinespecs.in/brochures/elgi-eg45-8-5-rotary-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_elgi_eg75', 'cat_compressor', 'brand_elgi', 'EG 75-8.5', 'elgi-eg75-8-5-rotary-screw', 'ELGi EG Series', 'Active', 'ISO 1217',
  492, 'CFM', '3-Phase 415V', 2250, 1300, 1850,
  1750, 72, '{"freeAirDeliveryCfm":492,"workingPressureBar":8.5,"motorPowerHp":100,"motorPowerKw":75,"coolingMethod":"Air Cooled Heavy Duty","airendType":"Direct Drive eta-V Screw","dischargeTemperatureC":83,"airOutletSizeInch":"2.00 BSP","oilCapacityLiters":32,"starterType":"Star-Delta / Neuron III Controller"}', '/uploads/generators/elgi-equipments/elgi-eg75-8-5-rotary-screw.svg', 'https://media.machinespecs.in/brochures/elgi-eg75-8-5-rotary-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_atlas_ga11', 'cat_compressor', 'brand_atlas_copco', 'GA 11 VSD+', 'atlas-copco-ga11-vsd-plus-screw', 'GA VSD+ Series', 'Active', 'ISO 1217 Ed.4',
  69, 'CFM', '3-Phase 415V', 985, 780, 1420,
  420, 66, '{"freeAirDeliveryCfm":69,"workingPressureBar":10,"motorPowerHp":15,"motorPowerKw":11,"coolingMethod":"Air Cooled Vertical Architecture","airendType":"Interior Permanent Magnet (iPM) Motor Direct Drive","dischargeTemperatureC":70,"airOutletSizeInch":"1.00 BSP","oilCapacityLiters":5.5,"starterType":"Integrated Variable Speed Drive (VSD+)"}', '/uploads/generators/atlas-copco-india/atlas-copco-ga11-vsd-plus-screw.svg', 'https://media.machinespecs.in/brochures/atlas-copco-ga11-vsd-plus-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_atlas_ga15', 'cat_compressor', 'brand_atlas_copco', 'GA 15 VSD+', 'atlas-copco-ga15-vsd-plus-screw', 'GA VSD+ Series', 'Active', 'ISO 1217 Ed.4',
  92, 'CFM', '3-Phase 415V', 985, 780, 1420,
  440, 67, '{"freeAirDeliveryCfm":92,"workingPressureBar":10,"motorPowerHp":20,"motorPowerKw":15,"coolingMethod":"Air Cooled Vertical Architecture","airendType":"Interior Permanent Magnet (iPM) Motor Direct Drive","dischargeTemperatureC":72,"airOutletSizeInch":"1.00 BSP","oilCapacityLiters":6,"starterType":"Integrated Variable Speed Drive (VSD+)"}', '/uploads/generators/atlas-copco-india/atlas-copco-ga15-vsd-plus-screw.svg', 'https://media.machinespecs.in/brochures/atlas-copco-ga15-vsd-plus-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_atlas_ga18', 'cat_compressor', 'brand_atlas_copco', 'GA 18 VSD+', 'atlas-copco-ga18-vsd-plus-screw', 'GA VSD+ Series', 'Active', 'ISO 1217 Ed.4',
  114, 'CFM', '3-Phase 415V', 1150, 865, 1560,
  510, 67, '{"freeAirDeliveryCfm":114,"workingPressureBar":10,"motorPowerHp":25,"motorPowerKw":18.5,"coolingMethod":"Air Cooled Vertical Architecture","airendType":"iPM Motor Direct Drive Screw","dischargeTemperatureC":73,"airOutletSizeInch":"1.00 BSP","oilCapacityLiters":7.5,"starterType":"Integrated Variable Speed Drive (VSD+)"}', '/uploads/generators/atlas-copco-india/atlas-copco-ga18-vsd-plus-screw.svg', 'https://media.machinespecs.in/brochures/atlas-copco-ga18-vsd-plus-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_atlas_ga22', 'cat_compressor', 'brand_atlas_copco', 'GA 22 VSD+', 'atlas-copco-ga22-vsd-plus-screw', 'GA VSD+ Series', 'Active', 'ISO 1217 Ed.4',
  141, 'CFM', '3-Phase 415V', 1150, 865, 1560,
  540, 68, '{"freeAirDeliveryCfm":141,"workingPressureBar":10,"motorPowerHp":30,"motorPowerKw":22,"coolingMethod":"Air Cooled Vertical Architecture","airendType":"iPM Motor Direct Drive Screw","dischargeTemperatureC":74,"airOutletSizeInch":"1.00 BSP","oilCapacityLiters":8,"starterType":"Integrated Variable Speed Drive (VSD+)"}', '/uploads/generators/atlas-copco-india/atlas-copco-ga22-vsd-plus-screw.svg', 'https://media.machinespecs.in/brochures/atlas-copco-ga22-vsd-plus-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_atlas_ga26', 'cat_compressor', 'brand_atlas_copco', 'GA 26 VSD+', 'atlas-copco-ga26-vsd-plus-screw', 'GA VSD+ Series', 'Active', 'ISO 1217 Ed.4',
  172, 'CFM', '3-Phase 415V', 1250, 950, 1620,
  620, 68, '{"freeAirDeliveryCfm":172,"workingPressureBar":8.5,"motorPowerHp":35,"motorPowerKw":26,"coolingMethod":"Air Cooled Vertical Architecture","airendType":"iPM Motor Direct Drive Screw","dischargeTemperatureC":75,"airOutletSizeInch":"1.25 BSP","oilCapacityLiters":10,"starterType":"Integrated Variable Speed Drive (VSD+)"}', '/uploads/generators/atlas-copco-india/atlas-copco-ga26-vsd-plus-screw.svg', 'https://media.machinespecs.in/brochures/atlas-copco-ga26-vsd-plus-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_atlas_ga30', 'cat_compressor', 'brand_atlas_copco', 'GA 30 VSD+', 'atlas-copco-ga30-vsd-plus-screw', 'GA VSD+ Series', 'Active', 'ISO 1217 Ed.4',
  202, 'CFM', '3-Phase 415V', 1250, 950, 1620,
  650, 69, '{"freeAirDeliveryCfm":202,"workingPressureBar":8.5,"motorPowerHp":40,"motorPowerKw":30,"coolingMethod":"Air Cooled Vertical Architecture","airendType":"iPM Motor Direct Drive Screw","dischargeTemperatureC":76,"airOutletSizeInch":"1.25 BSP","oilCapacityLiters":11,"starterType":"Integrated Variable Speed Drive (VSD+)"}', '/uploads/generators/atlas-copco-india/atlas-copco-ga30-vsd-plus-screw.svg', 'https://media.machinespecs.in/brochures/atlas-copco-ga30-vsd-plus-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_atlas_ga37', 'cat_compressor', 'brand_atlas_copco', 'GA 37 VSD+', 'atlas-copco-ga37-vsd-plus-screw', 'GA VSD+ Series', 'Active', 'ISO 1217 Ed.4',
  245, 'CFM', '3-Phase 415V', 1420, 1060, 1720,
  850, 69, '{"freeAirDeliveryCfm":245,"workingPressureBar":8.5,"motorPowerHp":50,"motorPowerKw":37,"coolingMethod":"Air Cooled Vertical Architecture","airendType":"iPM Motor Direct Drive Screw","dischargeTemperatureC":78,"airOutletSizeInch":"1.50 BSP","oilCapacityLiters":15,"starterType":"Elektronikon Touch VSD+"}', '/uploads/generators/atlas-copco-india/atlas-copco-ga37-vsd-plus-screw.svg', 'https://media.machinespecs.in/brochures/atlas-copco-ga37-vsd-plus-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_atlas_ga45', 'cat_compressor', 'brand_atlas_copco', 'GA 45 VSD+', 'atlas-copco-ga45-vsd-plus-screw', 'GA VSD+ Series', 'Active', 'ISO 1217 Ed.4',
  305, 'CFM', '3-Phase 415V', 1420, 1060, 1720,
  910, 70, '{"freeAirDeliveryCfm":305,"workingPressureBar":8.5,"motorPowerHp":60,"motorPowerKw":45,"coolingMethod":"Air Cooled Vertical Architecture","airendType":"iPM Motor Direct Drive Screw","dischargeTemperatureC":79,"airOutletSizeInch":"1.50 BSP","oilCapacityLiters":17,"starterType":"Elektronikon Touch VSD+"}', '/uploads/generators/atlas-copco-india/atlas-copco-ga45-vsd-plus-screw.svg', 'https://media.machinespecs.in/brochures/atlas-copco-ga45-vsd-plus-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_atlas_ga55', 'cat_compressor', 'brand_atlas_copco', 'GA 55 VSD+', 'atlas-copco-ga55-vsd-plus-screw', 'GA VSD+ Series', 'Active', 'ISO 1217 Ed.4',
  375, 'CFM', '3-Phase 415V', 1680, 1180, 1880,
  1240, 71, '{"freeAirDeliveryCfm":375,"workingPressureBar":8.5,"motorPowerHp":75,"motorPowerKw":55,"coolingMethod":"Air Cooled Vertical Architecture","airendType":"iPM Motor Direct Drive Screw","dischargeTemperatureC":80,"airOutletSizeInch":"2.00 BSP","oilCapacityLiters":24,"starterType":"Elektronikon Touch VSD+"}', '/uploads/generators/atlas-copco-india/atlas-copco-ga55-vsd-plus-screw.svg', 'https://media.machinespecs.in/brochures/atlas-copco-ga55-vsd-plus-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_atlas_ga75', 'cat_compressor', 'brand_atlas_copco', 'GA 75 VSD+', 'atlas-copco-ga75-vsd-plus-screw', 'GA VSD+ Series', 'Active', 'ISO 1217 Ed.4',
  510, 'CFM', '3-Phase 415V', 1680, 1180, 1880,
  1390, 71, '{"freeAirDeliveryCfm":510,"workingPressureBar":8.5,"motorPowerHp":100,"motorPowerKw":75,"coolingMethod":"Air Cooled Vertical Architecture","airendType":"iPM Motor Direct Drive Screw","dischargeTemperatureC":81,"airOutletSizeInch":"2.00 BSP","oilCapacityLiters":28,"starterType":"Elektronikon Touch VSD+"}', '/uploads/generators/atlas-copco-india/atlas-copco-ga75-vsd-plus-screw.svg', 'https://media.machinespecs.in/brochures/atlas-copco-ga75-vsd-plus-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_ir_r11', 'cat_compressor', 'brand_ingersoll', 'R11i-8.5', 'ingersoll-rand-r11i-screw-compressor', 'Next Generation R-Series', 'Active', 'ISO 1217',
  67, 'CFM', '3-Phase 415V', 1350, 920, 1380,
  520, 68, '{"freeAirDeliveryCfm":67,"workingPressureBar":8.5,"motorPowerHp":15,"motorPowerKw":11,"coolingMethod":"Air Cooled","airendType":"Single Stage High-Output Rotor","dischargeTemperatureC":75,"airOutletSizeInch":"0.75 BSP","oilCapacityLiters":7,"starterType":"Star-Delta / Xe-50 Controller"}', '/uploads/generators/ingersoll-rand-india/ingersoll-rand-r11i-screw-compressor.svg', 'https://media.machinespecs.in/brochures/ingersoll-rand-r11i-screw-compressor.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_ir_r15', 'cat_compressor', 'brand_ingersoll', 'R15i-8.5', 'ingersoll-rand-r15i-screw-compressor', 'Next Generation R-Series', 'Active', 'ISO 1217',
  96, 'CFM', '3-Phase 415V', 1350, 920, 1380,
  560, 68, '{"freeAirDeliveryCfm":96,"workingPressureBar":8.5,"motorPowerHp":20,"motorPowerKw":15,"coolingMethod":"Air Cooled","airendType":"Single Stage High-Output Rotor","dischargeTemperatureC":76,"airOutletSizeInch":"1.00 BSP","oilCapacityLiters":8,"starterType":"Star-Delta / Xe-50 Controller"}', '/uploads/generators/ingersoll-rand-india/ingersoll-rand-r15i-screw-compressor.svg', 'https://media.machinespecs.in/brochures/ingersoll-rand-r15i-screw-compressor.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_ir_r18', 'cat_compressor', 'brand_ingersoll', 'R18i-8.5', 'ingersoll-rand-r18i-screw-compressor', 'Next Generation R-Series', 'Active', 'ISO 1217',
  118, 'CFM', '3-Phase 415V', 1550, 980, 1480,
  690, 69, '{"freeAirDeliveryCfm":118,"workingPressureBar":8.5,"motorPowerHp":25,"motorPowerKw":18.5,"coolingMethod":"Air Cooled","airendType":"Single Stage High-Output Rotor","dischargeTemperatureC":77,"airOutletSizeInch":"1.00 BSP","oilCapacityLiters":10,"starterType":"Star-Delta / Xe-50 Controller"}', '/uploads/generators/ingersoll-rand-india/ingersoll-rand-r18i-screw-compressor.svg', 'https://media.machinespecs.in/brochures/ingersoll-rand-r18i-screw-compressor.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_ir_r22', 'cat_compressor', 'brand_ingersoll', 'R22i-8.5', 'ingersoll-rand-r22i-screw-compressor', 'Next Generation R-Series', 'Active', 'ISO 1217',
  142, 'CFM', '3-Phase 415V', 1550, 980, 1480,
  730, 69, '{"freeAirDeliveryCfm":142,"workingPressureBar":8.5,"motorPowerHp":30,"motorPowerKw":22,"coolingMethod":"Air Cooled Heavy Industrial","airendType":"Single Stage High-Output Rotor","dischargeTemperatureC":78,"airOutletSizeInch":"1.00 BSP","oilCapacityLiters":11,"starterType":"Star-Delta / Xe-50 Controller"}', '/uploads/generators/ingersoll-rand-india/ingersoll-rand-r22i-screw-compressor.svg', 'https://media.machinespecs.in/brochures/ingersoll-rand-r22i-screw-compressor.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_ir_r30', 'cat_compressor', 'brand_ingersoll', 'R30i-8.5', 'ingersoll-rand-r30i-screw-compressor', 'Next Generation R-Series', 'Active', 'ISO 1217',
  195, 'CFM', '3-Phase 415V', 1850, 1100, 1680,
  1080, 69, '{"freeAirDeliveryCfm":195,"workingPressureBar":8.5,"motorPowerHp":40,"motorPowerKw":30,"coolingMethod":"Air Cooled Heavy Industrial","airendType":"Single Stage High-Output Rotor","dischargeTemperatureC":79,"airOutletSizeInch":"1.50 BSP","oilCapacityLiters":15,"starterType":"Star-Delta / Xe-70 Controller"}', '/uploads/generators/ingersoll-rand-india/ingersoll-rand-r30i-screw-compressor.svg', 'https://media.machinespecs.in/brochures/ingersoll-rand-r30i-screw-compressor.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_ir_r37', 'cat_compressor', 'brand_ingersoll', 'R37i-8.5', 'ingersoll-rand-r37i-screw-compressor', 'Next Generation R-Series', 'Active', 'ISO 1217',
  242, 'CFM', '3-Phase 415V', 1850, 1100, 1680,
  1150, 69, '{"freeAirDeliveryCfm":242,"workingPressureBar":8.5,"motorPowerHp":50,"motorPowerKw":37,"coolingMethod":"Air Cooled Heavy Industrial","airendType":"Single Stage High-Output Rotor","dischargeTemperatureC":80,"airOutletSizeInch":"1.50 BSP","oilCapacityLiters":16,"starterType":"Star-Delta / Xe-Series Controller"}', '/uploads/generators/ingersoll-rand-india/ingersoll-rand-r37i-screw-compressor.svg', 'https://media.machinespecs.in/brochures/ingersoll-rand-r37i-screw-compressor.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_ir_r45', 'cat_compressor', 'brand_ingersoll', 'R45i-8.5', 'ingersoll-rand-r45i-screw-compressor', 'Next Generation R-Series', 'Active', 'ISO 1217',
  292, 'CFM', '3-Phase 415V', 2050, 1200, 1750,
  1350, 70, '{"freeAirDeliveryCfm":292,"workingPressureBar":8.5,"motorPowerHp":60,"motorPowerKw":45,"coolingMethod":"Air Cooled Heavy Industrial","airendType":"Single Stage High-Output Rotor","dischargeTemperatureC":81,"airOutletSizeInch":"1.50 BSP","oilCapacityLiters":22,"starterType":"Star-Delta / Xe-70 Controller"}', '/uploads/generators/ingersoll-rand-india/ingersoll-rand-r45i-screw-compressor.svg', 'https://media.machinespecs.in/brochures/ingersoll-rand-r45i-screw-compressor.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_ir_r75', 'cat_compressor', 'brand_ingersoll', 'R75i-8.5', 'ingersoll-rand-r75i-screw-compressor', 'Next Generation R-Series', 'Active', 'ISO 1217',
  498, 'CFM', '3-Phase 415V', 2350, 1350, 1900,
  1850, 72, '{"freeAirDeliveryCfm":498,"workingPressureBar":8.5,"motorPowerHp":100,"motorPowerKw":75,"coolingMethod":"Air Cooled Heavy Duty","airendType":"Single Stage High-Output Rotor","dischargeTemperatureC":82,"airOutletSizeInch":"2.00 BSP","oilCapacityLiters":30,"starterType":"Star-Delta / Xe-90 Controller"}', '/uploads/generators/ingersoll-rand-india/ingersoll-rand-r75i-screw-compressor.svg', 'https://media.machinespecs.in/brochures/ingersoll-rand-r75i-screw-compressor.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_kaeser_sk22', 'cat_compressor', 'brand_kaeser', 'SK 22', 'kaeser-sk22-sigma-screw', 'Kaeser SK Series', 'Active', 'ISO 1217',
  71, 'CFM', '3-Phase 415V', 1100, 790, 1240,
  430, 65, '{"freeAirDeliveryCfm":71,"workingPressureBar":8,"motorPowerHp":15,"motorPowerKw":11,"coolingMethod":"Air Cooled Energy Efficient","airendType":"Kaeser SIGMA Profile with Flow Optimization","dischargeTemperatureC":72,"airOutletSizeInch":"0.75 BSP","oilCapacityLiters":6,"starterType":"SIGMA CONTROL 2 Electronic Controller"}', '/uploads/generators/kaeser-compressors/kaeser-sk22-sigma-screw.svg', 'https://media.machinespecs.in/brochures/kaeser-sk22-sigma-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_kaeser_sk25', 'cat_compressor', 'brand_kaeser', 'SK 25', 'kaeser-sk25-sigma-screw', 'Kaeser SK Series', 'Active', 'ISO 1217',
  95, 'CFM', '3-Phase 415V', 1100, 790, 1240,
  460, 66, '{"freeAirDeliveryCfm":95,"workingPressureBar":8,"motorPowerHp":20,"motorPowerKw":15,"coolingMethod":"Air Cooled Energy Efficient","airendType":"Kaeser SIGMA Profile with Flow Optimization","dischargeTemperatureC":73,"airOutletSizeInch":"1.00 BSP","oilCapacityLiters":7,"starterType":"SIGMA CONTROL 2 Electronic Controller"}', '/uploads/generators/kaeser-compressors/kaeser-sk25-sigma-screw.svg', 'https://media.machinespecs.in/brochures/kaeser-sk25-sigma-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_kaeser_ask34', 'cat_compressor', 'brand_kaeser', 'ASK 34', 'kaeser-ask34-sigma-screw', 'Kaeser ASK Series', 'Active', 'ISO 1217',
  122, 'CFM', '3-Phase 415V', 1260, 850, 1350,
  580, 67, '{"freeAirDeliveryCfm":122,"workingPressureBar":8,"motorPowerHp":25,"motorPowerKw":18.5,"coolingMethod":"Air Cooled Dual Flow","airendType":"Kaeser SIGMA Profile Low RPM","dischargeTemperatureC":74,"airOutletSizeInch":"1.00 BSP","oilCapacityLiters":8.5,"starterType":"SIGMA CONTROL 2"}', '/uploads/generators/kaeser-compressors/kaeser-ask34-sigma-screw.svg', 'https://media.machinespecs.in/brochures/kaeser-ask34-sigma-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_kaeser_ask40', 'cat_compressor', 'brand_kaeser', 'ASK 40', 'kaeser-ask40-sigma-screw', 'Kaeser ASK Series', 'Active', 'ISO 1217',
  145, 'CFM', '3-Phase 415V', 1260, 850, 1350,
  620, 68, '{"freeAirDeliveryCfm":145,"workingPressureBar":8,"motorPowerHp":30,"motorPowerKw":22,"coolingMethod":"Air Cooled Dual Flow","airendType":"Kaeser SIGMA Profile Low RPM","dischargeTemperatureC":75,"airOutletSizeInch":"1.00 BSP","oilCapacityLiters":9,"starterType":"SIGMA CONTROL 2"}', '/uploads/generators/kaeser-compressors/kaeser-ask40-sigma-screw.svg', 'https://media.machinespecs.in/brochures/kaeser-ask40-sigma-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_cp_cpb20', 'cat_compressor', 'brand_cp', 'CPB 20', 'chicago-pneumatic-cpb20-rotary-screw', 'CPB Series', 'Active', 'ISO 1217',
  98, 'CFM', '3-Phase 415V', 1280, 840, 1320,
  490, 67, '{"freeAirDeliveryCfm":98,"workingPressureBar":8.5,"motorPowerHp":20,"motorPowerKw":15,"coolingMethod":"Air Cooled","airendType":"Direct Drive Rotary Screw","dischargeTemperatureC":74,"airOutletSizeInch":"1.00 BSP","oilCapacityLiters":6.5,"starterType":"ES4000 Advanced Electronic Controller"}', '/uploads/generators/chicago-pneumatic/chicago-pneumatic-cpb20-rotary-screw.svg', 'https://media.machinespecs.in/brochures/chicago-pneumatic-cpb20-rotary-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_cp_cpb30', 'cat_compressor', 'brand_cp', 'CPB 30', 'chicago-pneumatic-cpb30-rotary-screw', 'CPB Series', 'Active', 'ISO 1217',
  144, 'CFM', '3-Phase 415V', 1380, 890, 1420,
  590, 68, '{"freeAirDeliveryCfm":144,"workingPressureBar":8.5,"motorPowerHp":30,"motorPowerKw":22,"coolingMethod":"Air Cooled Heavy Duty","airendType":"Direct Drive Rotary Screw","dischargeTemperatureC":76,"airOutletSizeInch":"1.00 BSP","oilCapacityLiters":8.5,"starterType":"ES4000 Advanced Electronic Controller"}', '/uploads/generators/chicago-pneumatic/chicago-pneumatic-cpb30-rotary-screw.svg', 'https://media.machinespecs.in/brochures/chicago-pneumatic-cpb30-rotary-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_cp_cpc40', 'cat_compressor', 'brand_cp', 'CPC 40', 'chicago-pneumatic-cpc40-rotary-screw', 'CPC Series', 'Active', 'ISO 1217',
  198, 'CFM', '3-Phase 415V', 1650, 1020, 1580,
  890, 69, '{"freeAirDeliveryCfm":198,"workingPressureBar":8.5,"motorPowerHp":40,"motorPowerKw":30,"coolingMethod":"Air Cooled Heavy Duty","airendType":"Gear Driven High-Efficiency Screw","dischargeTemperatureC":78,"airOutletSizeInch":"1.25 BSP","oilCapacityLiters":13,"starterType":"Airlogic Touch Controller"}', '/uploads/generators/chicago-pneumatic/chicago-pneumatic-cpc40-rotary-screw.svg', 'https://media.machinespecs.in/brochures/chicago-pneumatic-cpc40-rotary-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;
INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_cp_cpc60', 'cat_compressor', 'brand_cp', 'CPC 60', 'chicago-pneumatic-cpc60-rotary-screw', 'CPC Series', 'Active', 'ISO 1217',
  296, 'CFM', '3-Phase 415V', 1850, 1120, 1680,
  1220, 70, '{"freeAirDeliveryCfm":296,"workingPressureBar":8.5,"motorPowerHp":60,"motorPowerKw":45,"coolingMethod":"Air Cooled Heavy Industrial","airendType":"Gear Driven High-Efficiency Screw","dischargeTemperatureC":80,"airOutletSizeInch":"1.50 BSP","oilCapacityLiters":18,"starterType":"Airlogic Touch Controller"}', '/uploads/generators/chicago-pneumatic/chicago-pneumatic-cpc60-rotary-screw.svg', 'https://media.machinespecs.in/brochures/chicago-pneumatic-cpc60-rotary-screw.pdf'
) ON CONFLICT(id) DO UPDATE SET
  model_code = excluded.model_code,
  slug = excluded.slug,
  series_name = excluded.series_name,
  specs_json = excluded.specs_json,
  primary_rating_value = excluded.primary_rating_value,
  primary_rating_unit = excluded.primary_rating_unit,
  length_mm = excluded.length_mm,
  width_mm = excluded.width_mm,
  height_mm = excluded.height_mm,
  dry_weight_kg = excluded.dry_weight_kg,
  noise_level_dba = excluded.noise_level_dba;

-- 4. Consumables
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg11_air_filter_element', 'mod_elgi_eg11', 'Air Filter Element', 'ELGI-02250125', 'Mann C1140, Donaldson P778905')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg11_oil_filter_element', 'mod_elgi_eg11', 'Oil Filter Element', 'ELGI-02250140', 'Mann W940, Fleetguard LF3970')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg11_air_oil_separator', 'mod_elgi_eg11', 'Air-Oil Separator', 'ELGI-02250160', 'Mann LB962/2, Sotras DC3002')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg11_synthetic_compressor_oil', 'mod_elgi_eg11', 'Synthetic Compressor Oil', 'ELGI-Airlube-UT', 'Mobil Rarus SHC 1025 (4000 hr)')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg11_10_air_filter_element', 'mod_elgi_eg11_10', 'Air Filter Element', 'ELGI-02250125', 'Mann C1140, Donaldson P778905')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg11_10_oil_filter_element', 'mod_elgi_eg11_10', 'Oil Filter Element', 'ELGI-02250140', 'Mann W940, Fleetguard LF3970')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg11_10_air_oil_separator', 'mod_elgi_eg11_10', 'Air-Oil Separator', 'ELGI-02250160', 'Mann LB962/2, Sotras DC3002')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg15_air_filter_element', 'mod_elgi_eg15', 'Air Filter Element', 'ELGI-02250128', 'Mann C1250, Donaldson P778905')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg15_oil_filter_element', 'mod_elgi_eg15', 'Oil Filter Element', 'ELGI-02250142', 'Mann W940, Fleetguard LF3970')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg15_air_oil_separator', 'mod_elgi_eg15', 'Air-Oil Separator', 'ELGI-02250162', 'Mann LB962, Sotras DC3002')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg18_air_filter_element', 'mod_elgi_eg18', 'Air Filter Element', 'ELGI-02250130', 'Mann C14200, Donaldson P782104')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg18_oil_filter_element', 'mod_elgi_eg18', 'Oil Filter Element', 'ELGI-02250145', 'Mann W950, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg18_air_oil_separator', 'mod_elgi_eg18', 'Air-Oil Separator', 'ELGI-02250165', 'Mann LB13145, Sotras DC3110')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg22_85_air_filter_element', 'mod_elgi_eg22_85', 'Air Filter Element', 'ELGI-02250130', 'Mann C14200, Donaldson P782104')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg22_85_oil_filter_element', 'mod_elgi_eg22_85', 'Oil Filter Element', 'ELGI-02250145', 'Mann W950, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg22_85_air_oil_separator', 'mod_elgi_eg22_85', 'Air-Oil Separator', 'ELGI-02250165', 'Mann LB13145, Sotras DC3110')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg22_air_filter_element', 'mod_elgi_eg22', 'Air Filter Element', 'ELGI-02250130', 'Mann C14200, Donaldson P782104')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg22_oil_filter_element', 'mod_elgi_eg22', 'Oil Filter Element', 'ELGI-02250145', 'Mann W950, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg22_air_oil_separator', 'mod_elgi_eg22', 'Air-Oil Separator', 'ELGI-02250165', 'Mann LB13145, Sotras DC3110')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg30_air_filter_element', 'mod_elgi_eg30', 'Air Filter Element', 'ELGI-02250135', 'Mann C16400, Donaldson P782106')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg30_oil_filter_element', 'mod_elgi_eg30', 'Oil Filter Element', 'ELGI-02250150', 'Mann W962, Fleetguard LF3970')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg30_air_oil_separator', 'mod_elgi_eg30', 'Air-Oil Separator', 'ELGI-02250170', 'Mann LB1374, Sotras DC3120')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg37_air_filter_element', 'mod_elgi_eg37', 'Air Filter Element', 'ELGI-02250138', 'Mann C17225, Donaldson P782108')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg37_oil_filter_element', 'mod_elgi_eg37', 'Oil Filter Element', 'ELGI-02250150', 'Mann W962, Fleetguard LF3970')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg37_air_oil_separator', 'mod_elgi_eg37', 'Air-Oil Separator', 'ELGI-02250175', 'Mann LB13145, Sotras DC3120')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg45_air_filter_element', 'mod_elgi_eg45', 'Air Filter Element', 'ELGI-02250140', 'Mann C20500, Donaldson P782110')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg45_oil_filter_element', 'mod_elgi_eg45', 'Oil Filter Element', 'ELGI-02250155', 'Mann W11102, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg45_air_oil_separator', 'mod_elgi_eg45', 'Air-Oil Separator', 'ELGI-02250180', 'Mann LB13145, Sotras DC3130')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg75_air_filter_element', 'mod_elgi_eg75', 'Air Filter Element', 'ELGI-02250145', 'Mann C23610, Donaldson P782112')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg75_oil_filter_element', 'mod_elgi_eg75', 'Oil Filter Element', 'ELGI-02250160', 'Mann W11102, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_elgi_eg75_air_oil_separator', 'mod_elgi_eg75', 'Air-Oil Separator', 'ELGI-02250185', 'Mann LB1374/2, Sotras DC3140')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga11_air_filter', 'mod_atlas_ga11', 'Air Filter', 'AC-1613900100', 'Mann C1250, Donaldson P778905')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga11_oil_filter', 'mod_atlas_ga11', 'Oil Filter', 'AC-1613610500', 'Mann W940/25, Fleetguard LF3970')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga11_oil_separator', 'mod_atlas_ga11', 'Oil Separator', 'AC-1622087100', 'Mann LB962, Sotras DC3002')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga11_roto_inject_fluid', 'mod_atlas_ga11', 'Roto-Inject Fluid', 'AC-2901052200', 'Atlas Copco Roto-Inject NDURANCE')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga15_air_filter', 'mod_atlas_ga15', 'Air Filter', 'AC-1613900100', 'Mann C1250, Donaldson P778905')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga15_oil_filter', 'mod_atlas_ga15', 'Oil Filter', 'AC-1613610500', 'Mann W940/25, Fleetguard LF3970')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga15_oil_separator', 'mod_atlas_ga15', 'Oil Separator', 'AC-1622087100', 'Mann LB962, Sotras DC3002')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga15_roto_inject_fluid', 'mod_atlas_ga15', 'Roto-Inject Fluid', 'AC-2901052200', 'Atlas Copco Roto-Inject NDURANCE')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga18_air_filter', 'mod_atlas_ga18', 'Air Filter', 'AC-1613950100', 'Mann C14200, Donaldson P782104')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga18_oil_filter', 'mod_atlas_ga18', 'Oil Filter', 'AC-1613610500', 'Mann W940, Fleetguard LF3970')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga18_oil_separator', 'mod_atlas_ga18', 'Oil Separator', 'AC-1622087100', 'Mann LB962, Sotras DC3002')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga22_air_filter', 'mod_atlas_ga22', 'Air Filter', 'AC-1613950100', 'Mann C14200, Donaldson P782104')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga22_oil_filter', 'mod_atlas_ga22', 'Oil Filter', 'AC-1613610500', 'Mann W940, Fleetguard LF3970')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga22_oil_separator', 'mod_atlas_ga22', 'Oil Separator', 'AC-1622087100', 'Mann LB962, Sotras DC3002')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga26_air_filter', 'mod_atlas_ga26', 'Air Filter', 'AC-1613950200', 'Mann C16400, Donaldson P782106')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga26_oil_filter', 'mod_atlas_ga26', 'Oil Filter', 'AC-1622783600', 'Mann W950, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga26_oil_separator', 'mod_atlas_ga26', 'Oil Separator', 'AC-1622087100', 'Mann LB13145, Sotras DC3110')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga30_air_filter', 'mod_atlas_ga30', 'Air Filter', 'AC-1613950200', 'Mann C16400, Donaldson P782106')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga30_oil_filter', 'mod_atlas_ga30', 'Oil Filter', 'AC-1622783600', 'Mann W950, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga30_oil_separator', 'mod_atlas_ga30', 'Oil Separator', 'AC-1622087100', 'Mann LB13145, Sotras DC3110')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga37_air_filter', 'mod_atlas_ga37', 'Air Filter', 'AC-1613800400', 'Mann C17225, Donaldson P782108')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga37_oil_filter', 'mod_atlas_ga37', 'Oil Filter', 'AC-1622783600', 'Mann W962, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga37_oil_separator', 'mod_atlas_ga37', 'Oil Separator', 'AC-1622314000', 'Mann LB13145, Sotras DC3120')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga45_air_filter', 'mod_atlas_ga45', 'Air Filter', 'AC-1613800400', 'Mann C17225, Donaldson P782108')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga45_oil_filter', 'mod_atlas_ga45', 'Oil Filter', 'AC-1622783600', 'Mann W962, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga45_oil_separator', 'mod_atlas_ga45', 'Oil Separator', 'AC-1622314000', 'Mann LB13145, Sotras DC3120')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga55_air_filter', 'mod_atlas_ga55', 'Air Filter', 'AC-1613950300', 'Mann C20500, Donaldson P782110')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga55_oil_filter', 'mod_atlas_ga55', 'Oil Filter', 'AC-1622783600', 'Mann W11102, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga55_oil_separator', 'mod_atlas_ga55', 'Oil Separator', 'AC-1622314200', 'Mann LB1374, Sotras DC3130')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga75_air_filter', 'mod_atlas_ga75', 'Air Filter', 'AC-1613950300', 'Mann C20500, Donaldson P782110')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga75_oil_filter', 'mod_atlas_ga75', 'Oil Filter', 'AC-1622783600', 'Mann W11102, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_atlas_ga75_oil_separator', 'mod_atlas_ga75', 'Oil Separator', 'AC-1622314200', 'Mann LB1374, Sotras DC3130')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r11_air_filter', 'mod_ir_r11', 'Air Filter', 'IR-88171911', 'Mann C1250, Donaldson P778905')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r11_oil_filter', 'mod_ir_r11', 'Oil Filter', 'IR-54672650', 'Mann W940, Fleetguard LF3970')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r11_separator_element', 'mod_ir_r11', 'Separator Element', 'IR-54749245', 'Mann LB962, Sotras DC3002')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r11_ultra_coolant', 'mod_ir_r11', 'Ultra Coolant', 'IR-38440236', 'Ingersoll Rand Ultra Coolant (8000 hr)')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r15_air_filter', 'mod_ir_r15', 'Air Filter', 'IR-88171911', 'Mann C1250, Donaldson P778905')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r15_oil_filter', 'mod_ir_r15', 'Oil Filter', 'IR-54672650', 'Mann W940, Fleetguard LF3970')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r15_separator_element', 'mod_ir_r15', 'Separator Element', 'IR-54749245', 'Mann LB962, Sotras DC3002')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r18_air_filter', 'mod_ir_r18', 'Air Filter', 'IR-88171912', 'Mann C14200, Donaldson P782104')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r18_oil_filter', 'mod_ir_r18', 'Oil Filter', 'IR-54672652', 'Mann W950, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r18_separator_element', 'mod_ir_r18', 'Separator Element', 'IR-54749246', 'Mann LB13145, Sotras DC3110')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r22_air_filter', 'mod_ir_r22', 'Air Filter', 'IR-88171912', 'Mann C14200, Donaldson P782104')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r22_oil_filter', 'mod_ir_r22', 'Oil Filter', 'IR-54672652', 'Mann W950, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r22_separator_element', 'mod_ir_r22', 'Separator Element', 'IR-54749246', 'Mann LB13145, Sotras DC3110')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r30_air_filter', 'mod_ir_r30', 'Air Filter', 'IR-88171913', 'Donaldson P782104, Mann C17225')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r30_oil_filter', 'mod_ir_r30', 'Oil Filter', 'IR-54672654', 'Mann W950, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r30_separator_element', 'mod_ir_r30', 'Separator Element', 'IR-54749247', 'Mann LB13145, Sotras DC3110')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r37_air_filter', 'mod_ir_r37', 'Air Filter', 'IR-88171913', 'Donaldson P782104, Mann C17225')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r37_oil_filter', 'mod_ir_r37', 'Oil Filter', 'IR-54672654', 'Mann W950, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r37_separator_element', 'mod_ir_r37', 'Separator Element', 'IR-54749247', 'Mann LB13145, Sotras DC3110')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r37_ultra_coolant', 'mod_ir_r37', 'Ultra Coolant', 'IR-38440236', 'Ingersoll Rand Ultra Coolant (8000 hr)')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r45_air_filter', 'mod_ir_r45', 'Air Filter', 'IR-88171914', 'Donaldson P782106, Mann C20500')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r45_oil_filter', 'mod_ir_r45', 'Oil Filter', 'IR-54672655', 'Mann W11102, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r45_separator_element', 'mod_ir_r45', 'Separator Element', 'IR-54749248', 'Mann LB13145, Sotras DC3120')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r75_air_filter', 'mod_ir_r75', 'Air Filter', 'IR-88171916', 'Donaldson P782110, Mann C23610')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r75_oil_filter', 'mod_ir_r75', 'Oil Filter', 'IR-54672658', 'Mann W11102, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ir_r75_separator_element', 'mod_ir_r75', 'Separator Element', 'IR-54749250', 'Mann LB1374, Sotras DC3140')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kaeser_sk22_air_filter', 'mod_kaeser_sk22', 'Air Filter', 'KAE-6.4163.0', 'Mann C1250, Donaldson P778905')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kaeser_sk22_oil_filter', 'mod_kaeser_sk22', 'Oil Filter', 'KAE-6.4764.0', 'Mann W940, Fleetguard LF3970')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kaeser_sk22_separator_cartridge', 'mod_kaeser_sk22', 'Separator Cartridge', 'KAE-6.4248.0', 'Mann LB962, Sotras DC3002')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kaeser_sk22_sigma_fluid_s_460', 'mod_kaeser_sk22', 'SIGMA Fluid S-460', 'KAE-9.5409.0', 'Kaeser Synthetic S-460 (6000 hr)')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kaeser_sk25_air_filter', 'mod_kaeser_sk25', 'Air Filter', 'KAE-6.4163.0', 'Mann C1250, Donaldson P778905')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kaeser_sk25_oil_filter', 'mod_kaeser_sk25', 'Oil Filter', 'KAE-6.4764.0', 'Mann W940, Fleetguard LF3970')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kaeser_sk25_separator_cartridge', 'mod_kaeser_sk25', 'Separator Cartridge', 'KAE-6.4248.0', 'Mann LB962, Sotras DC3002')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kaeser_ask34_air_filter', 'mod_kaeser_ask34', 'Air Filter', 'KAE-6.4212.0', 'Mann C14200, Donaldson P782104')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kaeser_ask34_oil_filter', 'mod_kaeser_ask34', 'Oil Filter', 'KAE-6.4770.0', 'Mann W950, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kaeser_ask34_separator_cartridge', 'mod_kaeser_ask34', 'Separator Cartridge', 'KAE-6.4250.0', 'Mann LB13145, Sotras DC3110')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kaeser_ask40_air_filter', 'mod_kaeser_ask40', 'Air Filter', 'KAE-6.4212.0', 'Mann C14200, Donaldson P782104')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kaeser_ask40_oil_filter', 'mod_kaeser_ask40', 'Oil Filter', 'KAE-6.4770.0', 'Mann W950, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_kaeser_ask40_separator_cartridge', 'mod_kaeser_ask40', 'Separator Cartridge', 'KAE-6.4250.0', 'Mann LB13145, Sotras DC3110')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cp_cpb20_air_filter', 'mod_cp_cpb20', 'Air Filter', 'CP-6211472500', 'Mann C1250, Donaldson P778905')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cp_cpb20_oil_filter', 'mod_cp_cpb20', 'Oil Filter', 'CP-6211472600', 'Mann W940, Fleetguard LF3970')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cp_cpb20_separator_element', 'mod_cp_cpb20', 'Separator Element', 'CP-6211472700', 'Mann LB962, Sotras DC3002')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cp_cpb20_rotair_fluid', 'mod_cp_cpb20', 'Rotair Fluid', 'CP-6215714000', 'CP Rotair Plus (4000 hr)')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cp_cpb30_air_filter', 'mod_cp_cpb30', 'Air Filter', 'CP-6211472550', 'Mann C14200, Donaldson P782104')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cp_cpb30_oil_filter', 'mod_cp_cpb30', 'Oil Filter', 'CP-6211472650', 'Mann W950, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cp_cpb30_separator_element', 'mod_cp_cpb30', 'Separator Element', 'CP-6211472750', 'Mann LB13145, Sotras DC3110')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cp_cpc40_air_filter', 'mod_cp_cpc40', 'Air Filter', 'CP-6211473000', 'Mann C16400, Donaldson P782106')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cp_cpc40_oil_filter', 'mod_cp_cpc40', 'Oil Filter', 'CP-6211473100', 'Mann W962, Fleetguard LF3970')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cp_cpc40_separator_element', 'mod_cp_cpc40', 'Separator Element', 'CP-6211473200', 'Mann LB1374, Sotras DC3120')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cp_cpc60_air_filter', 'mod_cp_cpc60', 'Air Filter', 'CP-6211473500', 'Mann C20500, Donaldson P782110')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cp_cpc60_oil_filter', 'mod_cp_cpc60', 'Oil Filter', 'CP-6211473600', 'Mann W11102, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_cp_cpc60_separator_element', 'mod_cp_cpc60', 'Separator Element', 'CP-6211473700', 'Mann LB13145, Sotras DC3130')
ON CONFLICT(id) DO UPDATE SET
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;