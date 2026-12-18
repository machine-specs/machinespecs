-- MachineSpecs.in Cloudflare D1 Agricultural Machinery Seed

-- 1. Category
INSERT INTO categories (id, name, slug, icon_name, description, spec_schema_json, is_active)
VALUES ('cat_agri', 'Agricultural Machinery', 'agricultural-machinery', 'Tractor', 'Utility and heavy-duty farm tractors, sugarcane haulage prime movers, and rotavator utility implements engineered for Indian agrarian conditions.', '{"groups":[{"name":"Engine & Powertrain","fields":[{"key":"engineHp","label":"Engine Power","unit":"HP"},{"key":"ptoHp","label":"PTO Power","unit":"HP"},{"key":"engineMake","label":"Engine Make & Model","unit":""},{"key":"engineCylinders","label":"Cylinder Configuration","unit":""},{"key":"displacementCc","label":"Engine Displacement","unit":"cc"},{"key":"ratedRpm","label":"Rated Engine Speed","unit":"RPM"},{"key":"maxTorqueNm","label":"Maximum Torque","unit":"Nm"},{"key":"coolingSystem","label":"Cooling System","unit":""},{"key":"airCleaner","label":"Air Cleaner Type","unit":""}]},{"name":"Transmission & Hydraulics","fields":[{"key":"transmissionType","label":"Transmission Type","unit":""},{"key":"gearbox","label":"Gearbox Speeds","unit":""},{"key":"forwardSpeedKmph","label":"Max Forward Speed","unit":"km/h"},{"key":"clutchType","label":"Clutch System","unit":""},{"key":"liftingCapacityKg","label":"Hydraulic Lift Capacity","unit":"kg"},{"key":"threePointLinkage","label":"3-Point Hitch Linkage","unit":""},{"key":"hydraulicPumpFlowLpm","label":"Hydraulic Pump Delivery","unit":"L/min"}]},{"name":"Steering, Brakes & PTO","fields":[{"key":"steeringType","label":"Steering Type","unit":""},{"key":"brakes","label":"Brake Mechanism","unit":""},{"key":"ptoSpeedRpm","label":"Rated PTO Speed","unit":""},{"key":"ptoType","label":"PTO System Class","unit":""}]},{"name":"Dimensions, Fuel & Running Gear","fields":[{"key":"fuelTankLiters","label":"Fuel Tank Capacity","unit":"Liters"},{"key":"wheelbaseMm","label":"Wheelbase","unit":"mm"},{"key":"groundClearanceMm","label":"Ground Clearance","unit":"mm"},{"key":"frontTires","label":"Front Tire Size","unit":""},{"key":"rearTires","label":"Rear Tire Size","unit":""}]}]}', 1)
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  icon_name = excluded.icon_name,
  description = excluded.description,
  spec_schema_json = excluded.spec_schema_json,
  is_active = 1;

-- 2. Brands
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_mahindra_tractors', 'Mahindra Tractors', 'mahindra-tractors', 'India', 'The world''s largest tractor manufacturer by volume. Dominant market leader in India with the iconic 575 DI, 475 DI XP Plus, Arjun Novo, and lightweight OJA series engineered for tough Indian agrarian soil conditions.', 'Over 1,200 authorized dealerships and 4,000+ service touchpoints across rural and semi-urban India with Mahindra Samriddhi outreach vans.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_swaraj', 'Swaraj Tractors', 'swaraj-tractors', 'India', 'Pioneering indigenous Indian tractor brand manufactured in Mohali, Punjab (Mahindra Group). Renowned among farmers for raw pulling power, heavy cast iron chassis, and unbeatable reliability in sugarcane haulage and hardpan puddling.', 'Swaraj Care 24x7 farmer support with doorstep mechanic outreach across 350+ agricultural districts.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_john_deere', 'John Deere India', 'john-deere-india', 'India', 'Global agricultural machinery giant producing high-technology heavy tractors in Pune (Sanand) and Dewas for Indian commercial farming, advanced PTO implements, reversible plows, and sugarcane haulage.', 'John Deere JDLink telematics equipped dealer network covering 25+ states with factory-trained agricultural technicians.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_sonalika', 'Sonalika Tractors', 'sonalika-tractors', 'India', 'India''s No. 1 tractor export brand manufactured by International Tractors Limited (ITL) at its massive integrated plant in Hoshiarpur, Punjab. Renowned for heavy-duty torque, customized HDM+ engines, and modern styling.', 'Over 1,000 dealerships and 3,000+ customer touchpoints across India with 2-hour doorstep service support guarantee.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_massey_ferguson', 'Massey Ferguson (TAFE)', 'massey-ferguson-india', 'India', 'Tractors and Farm Equipment Limited (TAFE), the world''s third largest tractor manufacturer, produces the legendary Massey Ferguson line in Chennai, Madurai, and Bhopal. Revered for high hydraulic precision and low diesel consumption.', 'TAFE Command service network covering all Indian agro-climatic zones with genuine Simpson engine spare parts warranty.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_farmtrac', 'Farmtrac Tractors', 'farmtrac-tractors', 'India', 'Premium heavy-duty agricultural machinery division of Escorts Kubota Limited in Faridabad, Haryana. Engineered with AVL European powertrain technology for high pulling power, heavy haulage, and commercial rotary tillers.', 'Escorts Kubota PAN-India Care 24x7 dealer network with factory-trained mechanics and Farmtrac Telematics integration.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_powertrac', 'Powertrac Tractors', 'powertrac-tractors', 'India', 'Fuel-efficient utility tractor brand manufactured by Escorts Kubota Limited, designed with Diesel Saver technology to deliver maximum acreage per liter of fuel for Indian small and medium farmers.', 'Escorts Kubota authorized service workshops across 450+ rural districts in India with 48-hour parts replenishment.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_new_holland', 'New Holland India', 'new-holland-india', 'India', 'Leading global farm machinery brand by CNH Industrial, manufacturing premium heavy tractors and harvesting implements at its state-of-the-art Greater Noida facility. Renowned for Fiat FPT engines and hydraulic lift accuracy.', 'New Holland SKY WATCH telematics-enabled dealerships and 24x7 toll-free customer helpline (1800-419-0124).')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_eicher_tractors', 'Eicher Tractors', 'eicher-tractors', 'India', 'Iconic Indian farm workhorse produced by TAFE, celebrated for legendary low-revving air-cooled engines, extraordinary diesel economy, rugged cast-iron build, and minimal maintenance overhead.', 'Extensive rural dealership presence across 500+ agricultural sub-districts with ultra-affordable genuine spares.')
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
  'mod_mah_275', 'cat_agri', 'brand_mahindra_tractors', '275 DI TU', 'mahindra-275-di-tu-tractor', 'Mahindra Bhoomiputra', 'Active', 'TREM IV',
  39, 'HP', 'Diesel 2WD', 3360, 1705, 2110,
  1780, 81.5, '{"engineHp":39,"ptoHp":34,"engineMake":"Mahindra mDi 275","engineCylinders":"3-Cylinder In-line Water Cooled","displacementCc":2048,"ratedRpm":1900,"maxTorqueNm":153,"coolingSystem":"Water Cooled with Forced Circulation","airCleaner":"Oil Bath Type with Pre-cleaner","transmissionType":"Partial Constant Mesh","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":31.2,"clutchType":"Single Heavy Duty Dry Friction","liftingCapacityKg":1200,"threePointLinkage":"Category-II with Automatic Depth & Draft Control","hydraulicPumpFlowLpm":28,"steeringType":"Mechanical / Power Steering Option","brakes":"Dry Disc Brakes / Oil Immersed Option","ptoSpeedRpm":"540 RPM @ 1900 ERPM","ptoType":"Single Speed Standard PTO","fuelTankLiters":47,"wheelbaseMm":1880,"groundClearanceMm":350,"frontTires":"6.00-16 (8 PR)","rearTires":"13.6-28 (12 PR)"}', '/uploads/generators/mahindra-tractors/mahindra-275-di-tu-tractor.svg', 'https://media.machinespecs.in/brochures/mahindra-275-di-tu-tractor.pdf'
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
VALUES ('con_mod_mah_275_fuel_filter_element', 'mod_mah_275', 'Fuel Filter Element', 'MAH-005558145R91', 'Bosch F002H20358, Elofic EK-501')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mah_275_engine_lube_oil_filter', 'mod_mah_275', 'Engine Lube Oil Filter', 'MAH-006000455F1', 'Purolator L24470, Fleetguard LF3349')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mah_275_oil_bath_air_cleaner', 'mod_mah_275', 'Oil Bath Air Cleaner', 'MAH-001081702R92', 'Elofic EK-6011')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mah_275_hydraulic_oil_filter', 'mod_mah_275', 'Hydraulic Oil Filter', 'MAH-007202155C1', 'Donaldson P551551')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_mah_475', 'cat_agri', 'brand_mahindra_tractors', '475 DI XP Plus', 'mahindra-475-di-xp-plus-tractor', 'Mahindra XP Plus', 'Active', 'TREM IV',
  44, 'HP', 'Diesel 2WD', 3450, 1720, 2130,
  1890, 82, '{"engineHp":44,"ptoHp":39.2,"engineMake":"Mahindra ELS DI 475","engineCylinders":"4-Cylinder Extra Long Stroke","displacementCc":2979,"ratedRpm":2000,"maxTorqueNm":172,"coolingSystem":"Water Cooled with Compensation Tank","airCleaner":"Dry Type with Clog Indicator","transmissionType":"Partial Constant Mesh","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":29.9,"clutchType":"Dual Clutch Option","liftingCapacityKg":1480,"threePointLinkage":"Category-II with ADDC Hydraulics","hydraulicPumpFlowLpm":29.5,"steeringType":"Dual Acting Power Steering","brakes":"Multi-Disc Oil Immersed Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1890 ERPM","ptoType":"6-Spline Standard & Reverse PTO","fuelTankLiters":50,"wheelbaseMm":1960,"groundClearanceMm":375,"frontTires":"6.00-16","rearTires":"13.6-28"}', '/uploads/generators/mahindra-tractors/mahindra-475-di-xp-plus-tractor.svg', 'https://media.machinespecs.in/brochures/mahindra-475-di-xp-plus-tractor.pdf'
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
VALUES ('con_mod_mah_475_fuel_filter_primary', 'mod_mah_475', 'Fuel Filter Primary', 'MAH-T475-FF1', 'Bosch 1457434310, Elofic EK-501')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mah_475_engine_lube_oil_filter', 'mod_mah_475', 'Engine Lube Oil Filter', 'MAH-T475-OF', 'Purolator L24470, Mann W940')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mah_475_dual_dry_air_filter', 'mod_mah_475', 'Dual Dry Air Filter', 'MAH-T475-AF', 'Donaldson P777409, Elofic EK-7012')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mah_475_hydraulic_suction_strainer', 'mod_mah_475', 'Hydraulic Suction Strainer', 'MAH-T475-HF', 'Fleetguard HF6510')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_mah_575', 'cat_agri', 'brand_mahindra_tractors', '575 DI XP Plus', 'mahindra-575-di-xp-plus-tractor', 'Mahindra XP Plus', 'Active', 'TREM IV',
  47, 'HP', 'Diesel 2WD / 4WD', 3500, 1750, 2100,
  1950, 82, '{"engineHp":47,"ptoHp":42,"engineMake":"Mahindra ELS DI 575","engineCylinders":"4-Cylinder Extra Long Stroke","displacementCc":2979,"ratedRpm":2000,"maxTorqueNm":192,"coolingSystem":"Water Cooled with High Efficiency Axial Fan","airCleaner":"Dual Element Dry Air Cleaner","transmissionType":"Partial Constant Mesh (8 Forward + 2 Reverse)","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":31.4,"clutchType":"Dual Diaphragm Clutch","liftingCapacityKg":1500,"threePointLinkage":"Category-II High Precision ADDC","hydraulicPumpFlowLpm":31,"steeringType":"Power Steering","brakes":"Oil Immersed Multi-Disc Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1890 ERPM","ptoType":"Dual Speed CRPTO & Reverse PTO","fuelTankLiters":47,"wheelbaseMm":1970,"groundClearanceMm":385,"frontTires":"6.00-16","rearTires":"14.9-28"}', '/uploads/generators/mahindra-tractors/mahindra-575-di-xp-plus-tractor.svg', 'https://media.machinespecs.in/brochures/mahindra-575-di-xp-plus-tractor.pdf'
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
VALUES ('con_mod_mah_575_fuel_filter_primary', 'mod_mah_575', 'Fuel Filter Primary', 'MAH-T575-FF1', 'Mico Bosch 1457434310, Elofic EK-501')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mah_575_lube_oil_filter', 'mod_mah_575', 'Lube Oil Filter', 'MAH-T575-OF', 'Purolator L24470, Fleetguard LF3349')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mah_575_air_filter', 'mod_mah_575', 'Air Filter', 'MAH-T575-AF', 'Elofic EK-7012, Donaldson P777409')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mah_575_transmission_oil_filter', 'mod_mah_575', 'Transmission Oil Filter', 'MAH-T575-TF', 'Fleetguard HF35287')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_mah_585', 'cat_agri', 'brand_mahindra_tractors', '585 DI XP Plus', 'mahindra-585-di-xp-plus-tractor', 'Mahindra XP Plus', 'Active', 'TREM IV',
  49.3, 'HP', 'Diesel 2WD', 3520, 1760, 2140,
  2020, 82.5, '{"engineHp":49.3,"ptoHp":44.9,"engineMake":"Mahindra ELS DI 585","engineCylinders":"4-Cylinder DI Engine","displacementCc":3054,"ratedRpm":2100,"maxTorqueNm":198,"coolingSystem":"Water Cooled with Heavy Duty Radiator","airCleaner":"Dry Type Dual Filter","transmissionType":"Partial Constant Mesh","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":32.8,"clutchType":"Double Clutch with Independent PTO Lever","liftingCapacityKg":1640,"threePointLinkage":"Category-II ADDC with Isolator Valve","hydraulicPumpFlowLpm":32.5,"steeringType":"Hydrostatic Power Steering","brakes":"Oil Immersed Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1980 ERPM / 540E @ 1450 ERPM","ptoType":"Dual Speed 540 / 540E","fuelTankLiters":52,"wheelbaseMm":1970,"groundClearanceMm":390,"frontTires":"6.00-16 / 7.50-16","rearTires":"14.9-28"}', '/uploads/generators/mahindra-tractors/mahindra-585-di-xp-plus-tractor.svg', 'https://media.machinespecs.in/brochures/mahindra-585-di-xp-plus-tractor.pdf'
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
VALUES ('con_mod_mah_585_fuel_filter_dual_kit', 'mod_mah_585', 'Fuel Filter Dual Kit', 'MAH-T585-FFK', 'Bosch F002H20358, Fleetguard FF5052')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mah_585_spin_on_lube_oil_filter', 'mod_mah_585', 'Spin-on Lube Oil Filter', 'MAH-T585-SOF', 'Fleetguard LF16015, Mann W940')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mah_585_dual_radial_seal_air_element', 'mod_mah_585', 'Dual Radial Seal Air Element', 'MAH-T585-AF', 'Donaldson P821575, Elofic EK-6220')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mah_585_hydraulic_return_filter', 'mod_mah_585', 'Hydraulic Return Filter', 'MAH-T585-HRF', 'Donaldson P550388')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_mah_arjun_605', 'cat_agri', 'brand_mahindra_tractors', 'Arjun Novo 605 DI-i-4WD', 'mahindra-arjun-novo-605-di-i-4wd-tractor', 'Mahindra Arjun Novo', 'Active', 'TREM IV',
  57, 'HP', 'Diesel 4WD', 3660, 1930, 2280,
  2600, 80.5, '{"engineHp":57,"ptoHp":50.3,"engineMake":"Mahindra mBoost 4-Cylinder CRDi","engineCylinders":"4-Cylinder High Torque Turbo","displacementCc":3531,"ratedRpm":2100,"maxTorqueNm":235,"coolingSystem":"Liquid Cooled with Overheat Protection","airCleaner":"Dry Type Dual Element with Restriction Sensor","transmissionType":"Synchromesh with Mechanical Shuttle Shift","gearbox":"15 Forward + 15 Reverse","forwardSpeedKmph":33.5,"clutchType":"Double Clutch with Independent PTO Control","liftingCapacityKg":2200,"threePointLinkage":"Category-II with Fast Raise-Lower Rockshaft","hydraulicPumpFlowLpm":40,"steeringType":"Hydrostatic Power Steering","brakes":"Mechanical Actuated Oil Immersed Multi-Disc Brakes","ptoSpeedRpm":"540 RPM / 540E & Reverse PTO","ptoType":"Independent Multi-speed PTO","fuelTankLiters":66,"wheelbaseMm":2145,"groundClearanceMm":410,"frontTires":"9.50-24 (4WD)","rearTires":"16.9-28"}', '/uploads/generators/mahindra-tractors/mahindra-arjun-novo-605-di-i-4wd-tractor.svg', 'https://media.machinespecs.in/brochures/mahindra-arjun-novo-605-di-i-4wd-tractor.pdf'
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
VALUES ('con_mod_mah_arjun_605_crdi_pre_fuel_water_separator', 'mod_mah_arjun_605', 'CRDi Pre-Fuel Water Separator', 'MAH-NOV-FS1', 'Fleetguard FS19732, Mann WK842')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mah_arjun_605_crdi_high_pressure_fuel_filter', 'mod_mah_arjun_605', 'CRDi High Pressure Fuel Filter', 'MAH-NOV-FF2', 'Bosch 0986AF0059, Donaldson P550881')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mah_arjun_605_engine_lube_oil_filter', 'mod_mah_arjun_605', 'Engine Lube Oil Filter', 'MAH-NOV-OF', 'Fleetguard LF3970, Mann W950')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mah_arjun_605_dual_element_dry_air_filter', 'mod_mah_arjun_605', 'Dual Element Dry Air Filter', 'MAH-NOV-AF', 'Donaldson P782104, Fleetguard AF26173')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_mah_oja_3140', 'cat_agri', 'brand_mahindra_tractors', 'OJA 3140 4WD', 'mahindra-oja-3140-4wd-tractor', 'Mahindra OJA Global Platform', 'Active', 'TREM IV',
  40, 'HP', 'Diesel 4WD', 2980, 1470, 1980,
  1450, 79.5, '{"engineHp":40,"ptoHp":34.8,"engineMake":"Mahindra-Mitsubishi 3DI Engine","engineCylinders":"3-Cylinder Compact DI","displacementCc":1800,"ratedRpm":2500,"maxTorqueNm":133,"coolingSystem":"Liquid Cooled with Serpentine Radiator","airCleaner":"Dual Stage Dry Air Cleaner","transmissionType":"Synchro Shuttle with Creeper Option","gearbox":"12 Forward + 12 Reverse","forwardSpeedKmph":28.5,"clutchType":"Electric PTO Switch with Wet Clutch","liftingCapacityKg":950,"threePointLinkage":"Category-I Narrow Track","hydraulicPumpFlowLpm":30,"steeringType":"Power Steering with Tilt Column","brakes":"Hydraulically Actuated Wet Disc Brakes","ptoSpeedRpm":"540 / 540E ePTO with Auto-stop","ptoType":"Independent Electric PTO","fuelTankLiters":40,"wheelbaseMm":1670,"groundClearanceMm":330,"frontTires":"7.00-14","rearTires":"11.2-24"}', '/uploads/generators/mahindra-tractors/mahindra-oja-3140-4wd-tractor.svg', 'https://media.machinespecs.in/brochures/mahindra-oja-3140-4wd-tractor.pdf'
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
VALUES ('con_mod_mah_oja_3140_spin_on_compact_fuel_filter', 'mod_mah_oja_3140', 'Spin-on Compact Fuel Filter', 'MAH-OJA-FF', 'Mann WK712/2, Donaldson P502143')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mah_oja_3140_engine_oil_filter_compact', 'mod_mah_oja_3140', 'Engine Oil Filter Compact', 'MAH-OJA-OF', 'Mann W67/1, Fleetguard LF3925')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mah_oja_3140_radial_seal_air_filter', 'mod_mah_oja_3140', 'Radial Seal Air Filter', 'MAH-OJA-AF', 'Donaldson P822768, Elofic EK-6310')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_swaraj_735', 'cat_agri', 'brand_swaraj', '735 FE', 'swaraj-735-fe-40hp-tractor', 'Swaraj FE Series', 'Active', 'TREM IV',
  40, 'HP', 'Diesel 2WD', 3420, 1730, 2060,
  1845, 82.5, '{"engineHp":40,"ptoHp":32.6,"engineMake":"Swaraj RB30 Heritage","engineCylinders":"3-Cylinder Water Cooled 4-Stroke","displacementCc":2734,"ratedRpm":1800,"maxTorqueNm":160,"coolingSystem":"Water Cooled with No-loss Reservoir","airCleaner":"Oil Bath 3-Stage Filter","transmissionType":"Central Shift Sliding Mesh & Constant Mesh","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":28.5,"clutchType":"Single / Dual Clutch Option","liftingCapacityKg":1000,"threePointLinkage":"Category-I & II Automatic Depth Control","hydraulicPumpFlowLpm":27,"steeringType":"Heavy Duty Recirculating Ball / Power Steering","brakes":"Dry Disc Brakes / Oil Immersed Option","ptoSpeedRpm":"1000 RPM / 540 RPM Multi-speed","ptoType":"Multi-speed Forward and Reverse PTO","fuelTankLiters":48,"wheelbaseMm":1950,"groundClearanceMm":380,"frontTires":"6.00-16","rearTires":"13.6-28"}', '/uploads/generators/swaraj-tractors/swaraj-735-fe-40hp-tractor.svg', 'https://media.machinespecs.in/brochures/swaraj-735-fe-40hp-tractor.pdf'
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
VALUES ('con_mod_swaraj_735_dual_fuel_filter_bowl_set', 'mod_swaraj_735', 'Dual Fuel Filter Bowl Set', 'SWR-735-FF', 'Bosch F002H20358, Elofic EK-501')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_swaraj_735_full_flow_lube_oil_filter', 'mod_swaraj_735', 'Full Flow Lube Oil Filter', 'SWR-735-OF', 'Purolator L14470, Fleetguard LF3349')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_swaraj_735_oil_bath_cleaner_element', 'mod_swaraj_735', 'Oil Bath Cleaner Element', 'SWR-735-AF', 'Elofic EK-6011')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_swaraj_744', 'cat_agri', 'brand_swaraj', '744 FE', 'swaraj-744-fe-48hp-tractor', 'Swaraj FE Series', 'Active', 'TREM IV',
  48, 'HP', 'Diesel 2WD / 4WD', 3440, 1730, 2080,
  1990, 83, '{"engineHp":48,"ptoHp":41.8,"engineMake":"Swaraj (Kirloskar RB33 TR Heritage)","engineCylinders":"3-Cylinder Water Cooled Direct Injection","displacementCc":3136,"ratedRpm":2000,"maxTorqueNm":195,"coolingSystem":"Water Cooled with Compensation Tank","airCleaner":"Dual Element Dry Cleaner with Clog Indicator","transmissionType":"Center Shift Constant Mesh (8F + 2R)","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":30.5,"clutchType":"Dual Clutch Heavy Duty","liftingCapacityKg":1700,"threePointLinkage":"Category-II with Live Hydraulics ADDC","hydraulicPumpFlowLpm":33,"steeringType":"Power Steering with Balanced Cylinder","brakes":"Oil Immersed Multi-Disc Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1650 ERPM / Multispeed & Reverse","ptoType":"Multispeed and Reverse PTO (CR-PTO)","fuelTankLiters":60,"wheelbaseMm":1950,"groundClearanceMm":400,"frontTires":"6.00-16 / 7.50-16","rearTires":"14.9-28"}', '/uploads/generators/swaraj-tractors/swaraj-744-fe-48hp-tractor.svg', 'https://media.machinespecs.in/brochures/swaraj-744-fe-48hp-tractor.pdf'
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
VALUES ('con_mod_swaraj_744_fuel_filter_dual', 'mod_swaraj_744', 'Fuel Filter Dual', 'SWR-744-FF', 'Bosch F002H20358, Fleetguard FF5052')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_swaraj_744_engine_oil_filter', 'mod_swaraj_744', 'Engine Oil Filter', 'SWR-744-OF', 'Purolator L14470, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_swaraj_744_air_cleaner_element', 'mod_swaraj_744', 'Air Cleaner Element', 'SWR-744-AF', 'Elofic EK-6220, Donaldson P821575')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_swaraj_744_hydraulic_oil_strainer', 'mod_swaraj_744', 'Hydraulic Oil Strainer', 'SWR-744-HS', 'Donaldson P551551')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_swaraj_855', 'cat_agri', 'brand_swaraj', '855 FE', 'swaraj-855-fe-52hp-tractor', 'Swaraj FE Series', 'Active', 'TREM IV',
  52, 'HP', 'Diesel 2WD / 4WD', 3575, 1820, 2150,
  2230, 83, '{"engineHp":52,"ptoHp":46,"engineMake":"Swaraj RB33 TR (High Torque)","engineCylinders":"3-Cylinder Extra Displacement Water Cooled","displacementCc":3478,"ratedRpm":2000,"maxTorqueNm":217,"coolingSystem":"Water Cooled with No-loss Reservoir Tank","airCleaner":"Dry Type Dual Filter Element","transmissionType":"Side Shift / Center Shift Constant Mesh","gearbox":"8 Forward + 2 Reverse / 12F + 3R Multispeed","forwardSpeedKmph":31.8,"clutchType":"Dual Diaphragm Clutch with Independent Hand Lever","liftingCapacityKg":2000,"threePointLinkage":"Category-II ADDC with Adjustable Lift Rods","hydraulicPumpFlowLpm":35,"steeringType":"Hydrostatic Power Steering","brakes":"Self-equalizing Oil Immersed Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1650 ERPM / Multispeed & Reverse","ptoType":"Multispeed and Reverse PTO","fuelTankLiters":62,"wheelbaseMm":2050,"groundClearanceMm":415,"frontTires":"7.50-16","rearTires":"14.9-28 / 16.9-28"}', '/uploads/generators/swaraj-tractors/swaraj-855-fe-52hp-tractor.svg', 'https://media.machinespecs.in/brochures/swaraj-855-fe-52hp-tractor.pdf'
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
VALUES ('con_mod_swaraj_855_fuel_filter_dual_pack', 'mod_swaraj_855', 'Fuel Filter Dual Pack', 'SWR-855-FF', 'Bosch F002H20358, Fleetguard FF5052')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_swaraj_855_heavy_duty_lube_oil_filter', 'mod_swaraj_855', 'Heavy Duty Lube Oil Filter', 'SWR-855-OF', 'Fleetguard LF16015, Mann W950')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_swaraj_855_dual_element_radial_air_filter', 'mod_swaraj_855', 'Dual Element Radial Air Filter', 'SWR-855-AF', 'Donaldson P821575, Elofic EK-6220')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_swaraj_855_hydraulic_line_filter', 'mod_swaraj_855', 'Hydraulic Line Filter', 'SWR-855-HF', 'Fleetguard HF6510')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_swaraj_963', 'cat_agri', 'brand_swaraj', '963 FE 4WD', 'swaraj-963-fe-4wd-60hp-tractor', 'Swaraj 900 Heavy Commercial', 'Active', 'TREM IV',
  60, 'HP', 'Diesel 4WD', 3730, 1930, 2260,
  2650, 81, '{"engineHp":60,"ptoHp":53.6,"engineMake":"Swaraj 3.5L Turbocharged CRDi","engineCylinders":"3-Cylinder Turbocharged Intercooled","displacementCc":3478,"ratedRpm":2100,"maxTorqueNm":245,"coolingSystem":"Intercooled Liquid Cooling with Radiator Guard","airCleaner":"Dual Element Dry Cleaner with Auto Dust Unloader","transmissionType":"Synchromesh Side Shift with Forward-Reverse Shuttle","gearbox":"12 Forward + 2 Reverse","forwardSpeedKmph":34.2,"clutchType":"Double Clutch with Independent PTO Engagement","liftingCapacityKg":2200,"threePointLinkage":"Category-II with Dual Auxiliary Remote Valves","hydraulicPumpFlowLpm":42,"steeringType":"Hydrostatic Power Steering with Differential Lock","brakes":"Oil Immersed Multi-Disc Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1990 ERPM / 540E @ 1500 ERPM","ptoType":"Dual Speed Independent PTO with Reverse","fuelTankLiters":65,"wheelbaseMm":2210,"groundClearanceMm":425,"frontTires":"9.50-24","rearTires":"16.9-28"}', '/uploads/generators/swaraj-tractors/swaraj-963-fe-4wd-60hp-tractor.svg', 'https://media.machinespecs.in/brochures/swaraj-963-fe-4wd-60hp-tractor.pdf'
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
VALUES ('con_mod_swaraj_963_crdi_pre_filter_water_separator', 'mod_swaraj_963', 'CRDi Pre-Filter Water Separator', 'SWR-963-FS', 'Fleetguard FS19732, Mann WK842')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_swaraj_963_main_engine_oil_filter', 'mod_swaraj_963', 'Main Engine Oil Filter', 'SWR-963-OF', 'Fleetguard LF3970, Donaldson P550881')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_swaraj_963_dual_dry_radial_air_filter', 'mod_swaraj_963', 'Dual Dry Radial Air Filter', 'SWR-963-AF', 'Donaldson P782104, Elofic EK-7012')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_swaraj_963_hydraulic_steering_filter', 'mod_swaraj_963', 'Hydraulic Steering Filter', 'SWR-963-SF', 'Donaldson P551551')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_swaraj_target_630', 'cat_agri', 'brand_swaraj', 'Target 630 4WD', 'swaraj-target-630-4wd-tractor', 'Swaraj Target Compact Series', 'Active', 'TREM IV',
  29, 'HP', 'Diesel 4WD', 2840, 1240, 1850,
  1210, 80, '{"engineHp":29,"ptoHp":24,"engineMake":"Swaraj DI Engine","engineCylinders":"3-Cylinder DI Water Cooled","displacementCc":1330,"ratedRpm":2800,"maxTorqueNm":87,"coolingSystem":"Liquid Cooled Compact Radiator","airCleaner":"Dual Element Dry Cleaner","transmissionType":"Mechanical Synchromesh Shuttle Shift","gearbox":"9 Forward + 3 Reverse","forwardSpeedKmph":24.8,"clutchType":"Single Diaphragm Dry Clutch","liftingCapacityKg":980,"threePointLinkage":"Category-I Orchard & Interculture","hydraulicPumpFlowLpm":24,"steeringType":"Power Steering","brakes":"Oil Immersed Brakes (OIB)","ptoSpeedRpm":"540 & 540E / MaxxPTO","ptoType":"Dual Speed Independent PTO","fuelTankLiters":27,"wheelbaseMm":1530,"groundClearanceMm":290,"frontTires":"180/85 D12","rearTires":"8.3-20 / 9.5-20"}', '/uploads/generators/swaraj-tractors/swaraj-target-630-4wd-tractor.svg', 'https://media.machinespecs.in/brochures/swaraj-target-630-4wd-tractor.pdf'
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
VALUES ('con_mod_swaraj_target_630_compact_fuel_filter_cartridge', 'mod_swaraj_target_630', 'Compact Fuel Filter Cartridge', 'SWR-T630-FF', 'Mann WK712/2, Donaldson P502143')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_swaraj_target_630_compact_engine_oil_filter', 'mod_swaraj_target_630', 'Compact Engine Oil Filter', 'SWR-T630-OF', 'Mann W67/1, Fleetguard LF3925')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_swaraj_target_630_orchard_radial_air_filter', 'mod_swaraj_target_630', 'Orchard Radial Air Filter', 'SWR-T630-AF', 'Donaldson P822768')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_jd_3028', 'cat_agri', 'brand_john_deere', '3028 EN 4WD', 'john-deere-3028-en-4wd-tractor', 'John Deere 3000 Series', 'Active', 'TREM IV',
  28, 'HP', 'Diesel 4WD', 2520, 1045, 1980,
  1070, 79, '{"engineHp":28,"ptoHp":22.5,"engineMake":"John Deere 3TNV82A","engineCylinders":"3-Cylinder In-line Liquid Cooled","displacementCc":1320,"ratedRpm":2800,"maxTorqueNm":82,"coolingSystem":"Liquid Cooled with Overflow Reservoir","airCleaner":"Dry Type Dual Element","transmissionType":"Collarshift with Mechanical Synchro Shuttle","gearbox":"8 Forward + 8 Reverse","forwardSpeedKmph":22.8,"clutchType":"Single Dry Clutch Heavy Duty","liftingCapacityKg":910,"threePointLinkage":"Category-I Narrow Orchard Linkage","hydraulicPumpFlowLpm":24.5,"steeringType":"Power Steering","brakes":"Self-adjusting Oil Immersed Disc Brakes","ptoSpeedRpm":"540 @ 2490 ERPM / 540E @ 1925 ERPM","ptoType":"Dual Speed Independent PTO","fuelTankLiters":32,"wheelbaseMm":1550,"groundClearanceMm":285,"frontTires":"6.00-14","rearTires":"8.3-24"}', '/uploads/generators/john-deere-india/john-deere-3028-en-4wd-tractor.svg', 'https://media.machinespecs.in/brochures/john-deere-3028-en-4wd-tractor.pdf'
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
VALUES ('con_mod_jd_3028_fuel_filter_element', 'mod_jd_3028', 'Fuel Filter Element', 'JD-M806418', 'Donaldson P550881, Fleetguard FF5052')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jd_3028_engine_lube_oil_filter', 'mod_jd_3028', 'Engine Lube Oil Filter', 'JD-M806419', 'Mann W67/1, Fleetguard LF3925')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jd_3028_dual_radial_air_element', 'mod_jd_3028', 'Dual Radial Air Element', 'JD-RG60690', 'Donaldson P822768, Mann C1140')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_jd_5105', 'cat_agri', 'brand_john_deere', '5105', 'john-deere-5105-40hp-tractor', 'John Deere 5000 Series', 'Active', 'TREM IV',
  40, 'HP', 'Diesel 2WD / 4WD', 3410, 1810, 2250,
  1810, 81, '{"engineHp":40,"ptoHp":34,"engineMake":"John Deere 3029D PowerTech","engineCylinders":"3-Cylinder Naturally Aspirated","displacementCc":2900,"ratedRpm":2100,"maxTorqueNm":155,"coolingSystem":"Coolant Heated Thermostat with Overflow Tank","airCleaner":"Dual Element Dry Type","transmissionType":"Collarshift Constant Mesh","gearbox":"8 Forward + 4 Reverse","forwardSpeedKmph":31.7,"clutchType":"Single / Dual Clutch Option","liftingCapacityKg":1600,"threePointLinkage":"Category-II with Automatic Depth & Draft Control","hydraulicPumpFlowLpm":31,"steeringType":"Power Steering","brakes":"Self-adjusting Oil Immersed Disc Brakes","ptoSpeedRpm":"540 RPM @ 2100 ERPM / Standard","ptoType":"Independent PTO with Mechanical Lever","fuelTankLiters":60,"wheelbaseMm":1970,"groundClearanceMm":400,"frontTires":"6.00-16","rearTires":"13.6-28"}', '/uploads/generators/john-deere-india/john-deere-5105-40hp-tractor.svg', 'https://media.machinespecs.in/brochures/john-deere-5105-40hp-tractor.pdf'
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
VALUES ('con_mod_jd_5105_fuel_filter_element', 'mod_jd_5105', 'Fuel Filter Element', 'JD-RE522878', 'Donaldson P550881, Fleetguard FS19732')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jd_5105_engine_oil_filter', 'mod_jd_5105', 'Engine Oil Filter', 'JD-RE50517', 'Fleetguard LF3970, Mann W950')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jd_5105_dual_radial_air_cleaner', 'mod_jd_5105', 'Dual Radial Air Cleaner', 'JD-AL172780', 'Donaldson P782104, Fleetguard AF26173')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jd_5105_transmission_oil_strainer', 'mod_jd_5105', 'Transmission Oil Strainer', 'JD-AL156625', 'Donaldson P550388')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_jd_5050', 'cat_agri', 'brand_john_deere', '5050 D', 'john-deere-5050-d-50hp-tractor', 'John Deere 5000 Series', 'Active', 'TREM IV',
  50, 'HP', 'Diesel 2WD / 4WD', 3435, 1815, 2290,
  1870, 81.5, '{"engineHp":50,"ptoHp":42.5,"engineMake":"John Deere 3029D PowerTech Engine","engineCylinders":"3-Cylinder In-line Direct Injection","displacementCc":2900,"ratedRpm":2100,"maxTorqueNm":185,"coolingSystem":"Coolant Radiator with Expansion Bottle","airCleaner":"Dual Element Dry Air Cleaner with Clog Indicator","transmissionType":"Collarshift","gearbox":"8 Forward + 4 Reverse","forwardSpeedKmph":32.4,"clutchType":"Dual Clutch Heavy Duty","liftingCapacityKg":1600,"threePointLinkage":"Category-II ADDC with Live Hydraulics","hydraulicPumpFlowLpm":33,"steeringType":"Power Steering","brakes":"Self-adjusting Oil Immersed Disc Brakes","ptoSpeedRpm":"540 @ 2100 ERPM / 540E @ 1605 ERPM","ptoType":"Dual Speed Independent PTO","fuelTankLiters":60,"wheelbaseMm":1970,"groundClearanceMm":410,"frontTires":"6.50-16 / 8.00-18 (4WD)","rearTires":"14.9-28"}', '/uploads/generators/john-deere-india/john-deere-5050-d-50hp-tractor.svg', 'https://media.machinespecs.in/brochures/john-deere-5050-d-50hp-tractor.pdf'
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
VALUES ('con_mod_jd_5050_fuel_filter_element_primary', 'mod_jd_5050', 'Fuel Filter Element Primary', 'JD-RE522878', 'Donaldson P550881, Fleetguard FS19732')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jd_5050_engine_lube_oil_filter', 'mod_jd_5050', 'Engine Lube Oil Filter', 'JD-RE50517', 'Fleetguard LF3970, Mann W950')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jd_5050_dual_radial_air_filter', 'mod_jd_5050', 'Dual Radial Air Filter', 'JD-AL172780', 'Donaldson P782104, Fleetguard AF26173')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jd_5050_hydraulic_return_cartridge', 'mod_jd_5050', 'Hydraulic Return Cartridge', 'JD-AL156625', 'Donaldson P550388')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_jd_5310', 'cat_agri', 'brand_john_deere', '5310 GearPro', 'john-deere-5310-gearpro-55hp-tractor', 'John Deere 5000 Series', 'Active', 'TREM IV',
  55, 'HP', 'Diesel 4WD / 2WD', 3560, 1870, 2360,
  2210, 80.5, '{"engineHp":55,"ptoHp":49,"engineMake":"John Deere PowerTech Turbo","engineCylinders":"3-Cylinder Turbocharged Direct Injection","displacementCc":2900,"ratedRpm":2100,"maxTorqueNm":210,"coolingSystem":"Liquid Cooled with Overheat Bypass","airCleaner":"Dual Element Dry Air Cleaner with Restriction Switch","transmissionType":"Collarshift / PowrReverser (12F + 4R)","gearbox":"12 Forward + 4 Reverse","forwardSpeedKmph":33.8,"clutchType":"Dual Clutch with Independent PTO Electro-hydraulic Lever","liftingCapacityKg":2000,"threePointLinkage":"Category-II with Remote Selective Control Valve (SCV)","hydraulicPumpFlowLpm":38,"steeringType":"Hydrostatic Power Steering","brakes":"Self-adjusting Oil Immersed Disc Brakes","ptoSpeedRpm":"540 @ 2100 ERPM / 540E @ 1605 ERPM & Reverse","ptoType":"Dual Speed Independent PTO with Reverse","fuelTankLiters":68,"wheelbaseMm":2050,"groundClearanceMm":425,"frontTires":"6.50-20 / 9.50-24 (4WD)","rearTires":"16.9-28"}', '/uploads/generators/john-deere-india/john-deere-5310-gearpro-55hp-tractor.svg', 'https://media.machinespecs.in/brochures/john-deere-5310-gearpro-55hp-tractor.pdf'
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
VALUES ('con_mod_jd_5310_fuel_filter_element', 'mod_jd_5310', 'Fuel Filter Element', 'JD-RE522878', 'Donaldson P550881, Fleetguard FS19732')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jd_5310_engine_oil_filter', 'mod_jd_5310', 'Engine Oil Filter', 'JD-RE50517', 'Fleetguard LF3970, Mann W950')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jd_5310_dual_radial_air_filter', 'mod_jd_5310', 'Dual Radial Air Filter', 'JD-AL172780', 'Donaldson P782104, Fleetguard AF26173')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jd_5310_hydraulic_system_filter', 'mod_jd_5310', 'Hydraulic System Filter', 'JD-AL156625', 'Donaldson P550388')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_jd_5405', 'cat_agri', 'brand_john_deere', '5405 GearPro 4WD', 'john-deere-5405-gearpro-4wd-63hp-tractor', 'John Deere 5000 Series', 'Active', 'TREM IV',
  63, 'HP', 'Diesel 4WD', 3650, 1910, 2380,
  2540, 80, '{"engineHp":63,"ptoHp":55,"engineMake":"John Deere 3029T PowerTech Turbo Intercooled","engineCylinders":"3-Cylinder Turbocharged Aftercooled HPCR","displacementCc":2900,"ratedRpm":2100,"maxTorqueNm":250,"coolingSystem":"High Capacity Coolant Radiator with Dual Fan Hub","airCleaner":"Dual Element Dry Air Cleaner with Dash Indicator","transmissionType":"Top Shaft Synchromesh (TSS) / PowrReverser","gearbox":"12 Forward + 4 Reverse","forwardSpeedKmph":34.6,"clutchType":"Electro-Hydraulically Actuated Wet Clutch","liftingCapacityKg":2500,"threePointLinkage":"Category-II with Dual Auxiliary Quick-Coupler Valves","hydraulicPumpFlowLpm":46,"steeringType":"Hydrostatic Power Steering with Tiltable Wheel","brakes":"Hydraulically Actuated Self-equalizing Oil Immersed Disc Brakes","ptoSpeedRpm":"540 @ 2100 ERPM / 540E @ 1605 ERPM","ptoType":"Independent PTO with Push Button Activation","fuelTankLiters":71,"wheelbaseMm":2050,"groundClearanceMm":440,"frontTires":"11.2-24 (4WD Heavy)","rearTires":"16.9-30 (12 PR)"}', '/uploads/generators/john-deere-india/john-deere-5405-gearpro-4wd-63hp-tractor.svg', 'https://media.machinespecs.in/brochures/john-deere-5405-gearpro-4wd-63hp-tractor.pdf'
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
VALUES ('con_mod_jd_5405_hpcr_high_efficiency_fuel_filter', 'mod_jd_5405', 'HPCR High Efficiency Fuel Filter', 'JD-RE529643', 'Donaldson P550881, Fleetguard FS19732')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jd_5405_high_capacity_engine_lube_filter', 'mod_jd_5405', 'High Capacity Engine Lube Filter', 'JD-RE50517', 'Fleetguard LF3970, Mann W950')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jd_5405_heavy_duty_radial_air_cleaner', 'mod_jd_5405', 'Heavy Duty Radial Air Cleaner', 'JD-AL172780', 'Donaldson P782104, Fleetguard AF26173')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_jd_5405_high_pressure_hydraulic_filter', 'mod_jd_5405', 'High Pressure Hydraulic Filter', 'JD-AL156625', 'Donaldson P550388')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_sonalika_35', 'cat_agri', 'brand_sonalika', 'DI 35 Sikander', 'sonalika-di-35-sikander-39hp-tractor', 'Sonalika Sikander Series', 'Active', 'TREM IV',
  39, 'HP', 'Diesel 2WD', 3410, 1720, 2080,
  1920, 82, '{"engineHp":39,"ptoHp":34,"engineMake":"Sonalika HDM Engine","engineCylinders":"3-Cylinder Water Cooled HDM","displacementCc":2780,"ratedRpm":2000,"maxTorqueNm":167,"coolingSystem":"Water Cooled with Coolant Recovery Reservoir","airCleaner":"Wet Type Oil Bath with Pre-cleaner","transmissionType":"Constant Mesh with Side Shift","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":31.8,"clutchType":"Single / Dual Heavy Duty Clutch","liftingCapacityKg":1500,"threePointLinkage":"Category-II with Exso Sensing ADDC Hydraulics","hydraulicPumpFlowLpm":28,"steeringType":"Mechanical / Hydrostatic Power Steering Option","brakes":"Multi Disc Oil Immersed Brakes (OIB)","ptoSpeedRpm":"540 RPM Standard","ptoType":"Single Speed Live PTO","fuelTankLiters":55,"wheelbaseMm":1970,"groundClearanceMm":390,"frontTires":"6.00-16","rearTires":"13.6-28"}', '/uploads/generators/sonalika-tractors/sonalika-di-35-sikander-39hp-tractor.svg', 'https://media.machinespecs.in/brochures/sonalika-di-35-sikander-39hp-tractor.pdf'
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
VALUES ('con_mod_sonalika_35_pre_fuel_filter_bowl', 'mod_sonalika_35', 'Pre-Fuel Filter Bowl', 'SON-DI35-FF1', 'Bosch F002H20358, Elofic EK-501')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sonalika_35_engine_lube_filter', 'mod_sonalika_35', 'Engine Lube Filter', 'SON-DI35-OF', 'Purolator L24470, Fleetguard LF3349')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sonalika_35_heavy_duty_air_filter', 'mod_sonalika_35', 'Heavy Duty Air Filter', 'SON-DI35-AF', 'Elofic EK-6011, Donaldson P777409')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_sonalika_745', 'cat_agri', 'brand_sonalika', 'DI 745 III Sikander', 'sonalika-di-745-iii-sikander-50hp-tractor', 'Sonalika Sikander Series', 'Active', 'TREM IV',
  50, 'HP', 'Diesel 2WD', 3510, 1780, 2120,
  2060, 82.5, '{"engineHp":50,"ptoHp":43,"engineMake":"Sonalika 3102 EL HDM+","engineCylinders":"3-Cylinder Extra Torque HDM+","displacementCc":3065,"ratedRpm":1900,"maxTorqueNm":205,"coolingSystem":"Water Cooled with Overflow Reservoir","airCleaner":"Dual Element Dry Air Cleaner with Restriction Indicator","transmissionType":"Constant Mesh with Side Shift","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":33.2,"clutchType":"Dual Clutch Heavy Duty","liftingCapacityKg":1800,"threePointLinkage":"Category-II with Hydrostatic Sensing Hydraulics","hydraulicPumpFlowLpm":34,"steeringType":"Hydrostatic Power Steering","brakes":"Oil Immersed Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1750 ERPM & Reverse PTO","ptoType":"Dual PTO with Reverse Gear Speed","fuelTankLiters":55,"wheelbaseMm":2080,"groundClearanceMm":410,"frontTires":"6.50-16 / 7.50-16","rearTires":"14.9-28"}', '/uploads/generators/sonalika-tractors/sonalika-di-745-iii-sikander-50hp-tractor.svg', 'https://media.machinespecs.in/brochures/sonalika-di-745-iii-sikander-50hp-tractor.pdf'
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
VALUES ('con_mod_sonalika_745_fuel_filter_cartridge_dual', 'mod_sonalika_745', 'Fuel Filter Cartridge Dual', 'SON-745-FF', 'Bosch F002H20358, Fleetguard FF5052')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sonalika_745_spin_on_lube_oil_filter', 'mod_sonalika_745', 'Spin-on Lube Oil Filter', 'SON-745-OF', 'Fleetguard LF16015, Mann W940')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sonalika_745_radial_seal_dry_air_filter', 'mod_sonalika_745', 'Radial Seal Dry Air Filter', 'SON-745-AF', 'Donaldson P821575, Elofic EK-6220')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sonalika_745_hydraulic_pump_suction_filter', 'mod_sonalika_745', 'Hydraulic Pump Suction Filter', 'SON-745-HF', 'Donaldson P551551')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_sonalika_750', 'cat_agri', 'brand_sonalika', 'DI 750 III RX Sikander', 'sonalika-di-750-iii-rx-sikander-55hp-tractor', 'Sonalika Sikander Series', 'Active', 'TREM IV',
  55, 'HP', 'Diesel 2WD / 4WD', 3620, 1840, 2190,
  2350, 82, '{"engineHp":55,"ptoHp":47,"engineMake":"Sonalika 4100 FL Engine","engineCylinders":"4-Cylinder Heavy Duty Engine","displacementCc":3707,"ratedRpm":2000,"maxTorqueNm":228,"coolingSystem":"Water Cooled with Heavy Duty Radiator","airCleaner":"Dry Type Dual Element","transmissionType":"Constant Mesh with Side Shift Levers","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":34.5,"clutchType":"Double Clutch with Independent PTO Control","liftingCapacityKg":2000,"threePointLinkage":"Category-II with Dual Remote Tipping Cylinder Port","hydraulicPumpFlowLpm":36,"steeringType":"Hydrostatic Power Steering","brakes":"Multi Disc Oil Immersed Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1800 ERPM / 540E & Reverse","ptoType":"Dual Speed CRPTO & Reverse PTO","fuelTankLiters":65,"wheelbaseMm":2125,"groundClearanceMm":420,"frontTires":"7.50-16","rearTires":"14.9-28 / 16.9-28"}', '/uploads/generators/sonalika-tractors/sonalika-di-750-iii-rx-sikander-55hp-tractor.svg', 'https://media.machinespecs.in/brochures/sonalika-di-750-iii-rx-sikander-55hp-tractor.pdf'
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
VALUES ('con_mod_sonalika_750_fuel_filter_dual_assembly', 'mod_sonalika_750', 'Fuel Filter Dual Assembly', 'SON-750-FF', 'Bosch F002H20358, Fleetguard FF5052')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sonalika_750_engine_lube_oil_filter', 'mod_sonalika_750', 'Engine Lube Oil Filter', 'SON-750-OF', 'Fleetguard LF3970, Mann W950')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sonalika_750_dual_radial_air_filter', 'mod_sonalika_750', 'Dual Radial Air Filter', 'SON-750-AF', 'Donaldson P782104, Elofic EK-7012')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sonalika_750_hydraulic_system_filter', 'mod_sonalika_750', 'Hydraulic System Filter', 'SON-750-HF', 'Fleetguard HF6510')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_sonalika_tiger_55', 'cat_agri', 'brand_sonalika', 'Tiger 55', 'sonalika-tiger-55-tractor', 'Sonalika Tiger European Series', 'Active', 'TREM IV',
  55, 'HP', 'Diesel 2WD / 4WD', 3660, 1870, 2210,
  2380, 80.5, '{"engineHp":55,"ptoHp":49.3,"engineMake":"Sonalika CRDS Euro-Design","engineCylinders":"4-Cylinder Common Rail CRDi","displacementCc":3532,"ratedRpm":2000,"maxTorqueNm":230,"coolingSystem":"Intercooled Liquid Cooling with Electric Fan Shield","airCleaner":"Dual Element Dry Air Cleaner with Electric Clog Sensor","transmissionType":"Multi-Speed Synchromesh Shuttle Shift","gearbox":"12 Forward + 12 Reverse","forwardSpeedKmph":35.8,"clutchType":"Double Clutch with Independent PTO Push Button","liftingCapacityKg":2200,"threePointLinkage":"Category-II with Smart Sensing Rockshaft","hydraulicPumpFlowLpm":38,"steeringType":"Hydrostatic Power Steering with Tilt Column","brakes":"Self-adjusting Oil Immersed Disc Brakes","ptoSpeedRpm":"540 / 540E & Reverse PTO","ptoType":"Independent Multi-speed PTO","fuelTankLiters":65,"wheelbaseMm":2150,"groundClearanceMm":425,"frontTires":"7.50-16 / 9.50-24 (4WD)","rearTires":"16.9-28"}', '/uploads/generators/sonalika-tractors/sonalika-tiger-55-tractor.svg', 'https://media.machinespecs.in/brochures/sonalika-tiger-55-tractor.pdf'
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
VALUES ('con_mod_sonalika_tiger_55_crds_water_separator_pre_filter', 'mod_sonalika_tiger_55', 'CRDS Water Separator Pre-Filter', 'SON-TIG-FS', 'Fleetguard FS19732, Mann WK842')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sonalika_tiger_55_main_engine_oil_filter', 'mod_sonalika_tiger_55', 'Main Engine Oil Filter', 'SON-TIG-OF', 'Fleetguard LF3970, Mann W950')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sonalika_tiger_55_high_flow_air_cleaner_element', 'mod_sonalika_tiger_55', 'High Flow Air Cleaner Element', 'SON-TIG-AF', 'Donaldson P782104, Fleetguard AF26173')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sonalika_tiger_55_transmission_return_filter', 'mod_sonalika_tiger_55', 'Transmission Return Filter', 'SON-TIG-TF', 'Donaldson P550388')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_sonalika_wt_60', 'cat_agri', 'brand_sonalika', 'WT 60 Sikander 4WD', 'sonalika-wt-60-sikander-4wd-tractor', 'Sonalika WorldTrac Series', 'Active', 'TREM IV',
  60, 'HP', 'Diesel 4WD', 3780, 1940, 2280,
  2640, 80, '{"engineHp":60,"ptoHp":52.8,"engineMake":"Sonalika 4.1L Heavy Commercial HDM","engineCylinders":"4-Cylinder Turbocharged Aftercooled","displacementCc":3707,"ratedRpm":2100,"maxTorqueNm":252,"coolingSystem":"Heavy Liquid Cooling with Tropical Radiator","airCleaner":"Dual Dry Radial Filter with Automatic Dust Expeller","transmissionType":"Synchromesh Shuttle Tech Transmission","gearbox":"12 Forward + 12 Reverse","forwardSpeedKmph":36.4,"clutchType":"Dual Diaphragm Clutch with Hydraulic Hand Assist","liftingCapacityKg":2500,"threePointLinkage":"Category-II with Dual Auxiliary Control Spools","hydraulicPumpFlowLpm":45,"steeringType":"Hydrostatic Power Steering with 4WD Differential Lock","brakes":"Heavy Oil Immersed Multi-Disc Brakes (OIB)","ptoSpeedRpm":"540 @ 1950 ERPM / 540E @ 1500 ERPM & Ground Speed","ptoType":"Dual Speed Independent & Ground Speed PTO","fuelTankLiters":68,"wheelbaseMm":2220,"groundClearanceMm":440,"frontTires":"9.50-24 Heavy Lug","rearTires":"16.9-30 (12 PR)"}', '/uploads/generators/sonalika-tractors/sonalika-wt-60-sikander-4wd-tractor.svg', 'https://media.machinespecs.in/brochures/sonalika-wt-60-sikander-4wd-tractor.pdf'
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
VALUES ('con_mod_sonalika_wt_60_fuel_water_separator_filter', 'mod_sonalika_wt_60', 'Fuel Water Separator Filter', 'SON-WT60-FS', 'Fleetguard FS19732, Donaldson P550881')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sonalika_wt_60_high_pressure_engine_oil_filter', 'mod_sonalika_wt_60', 'High Pressure Engine Oil Filter', 'SON-WT60-OF', 'Fleetguard LF3970, Mann W950')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sonalika_wt_60_heavy_duty_radial_air_cleaner', 'mod_sonalika_wt_60', 'Heavy Duty Radial Air Cleaner', 'SON-WT60-AF', 'Donaldson P782104, Fleetguard AF26173')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sonalika_wt_60_auxiliary_hydraulic_line_filter', 'mod_sonalika_wt_60', 'Auxiliary Hydraulic Line Filter', 'SON-WT60-HF', 'Fleetguard HF6510')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_mf_1035', 'cat_agri', 'brand_massey_ferguson', '1035 DI Maha Shakti', 'massey-ferguson-1035-di-maha-shakti-tractor', 'Massey Ferguson Heritage', 'Active', 'TREM IV',
  36, 'HP', 'Diesel 2WD', 3120, 1650, 1980,
  1720, 82, '{"engineHp":36,"ptoHp":30.6,"engineMake":"Simpson S327 DI Engine","engineCylinders":"3-Cylinder Water Cooled Direct Injection","displacementCc":2400,"ratedRpm":2000,"maxTorqueNm":142,"coolingSystem":"Water Cooled with Forced Circulation","airCleaner":"Oil Bath 3-Stage Filter","transmissionType":"Sliding Mesh / Constant Mesh Option","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":28.2,"clutchType":"Single Dry Friction Plate","liftingCapacityKg":1100,"threePointLinkage":"Category-I Ferguson 3-Point System with Draft Control","hydraulicPumpFlowLpm":25,"steeringType":"Manual Steering / Power Steering Option","brakes":"Dry Disc Brakes / Oil Immersed Option","ptoSpeedRpm":"540 RPM @ 1790 ERPM","ptoType":"Live Single Speed PTO","fuelTankLiters":47,"wheelbaseMm":1785,"groundClearanceMm":345,"frontTires":"6.00-16","rearTires":"12.4-28 / 13.6-28"}', '/uploads/generators/massey-ferguson-india/massey-ferguson-1035-di-maha-shakti-tractor.svg', 'https://media.machinespecs.in/brochures/massey-ferguson-1035-di-maha-shakti-tractor.pdf'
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
VALUES ('con_mod_mf_1035_fuel_filter_bowl_element', 'mod_mf_1035', 'Fuel Filter Bowl Element', 'TAFE-1035-FF', 'Bosch 1457434310, Elofic EK-501')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mf_1035_simpson_lube_oil_filter', 'mod_mf_1035', 'Simpson Lube Oil Filter', 'TAFE-1035-OF', 'Purolator L24470, Fleetguard LF3349')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mf_1035_oil_bath_air_filter_element', 'mod_mf_1035', 'Oil Bath Air Filter Element', 'TAFE-1035-AF', 'Elofic EK-6011')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_mf_241', 'cat_agri', 'brand_massey_ferguson', '241 DI Maha Shakti', 'massey-ferguson-241-di-maha-shakti-tractor', 'Massey Ferguson Maha Shakti', 'Active', 'TREM IV',
  42, 'HP', 'Diesel 2WD', 3340, 1690, 2120,
  1875, 82, '{"engineHp":42,"ptoHp":35.7,"engineMake":"Simpson S325.1 TIII A","engineCylinders":"3-Cylinder In-line Water Cooled","displacementCc":2500,"ratedRpm":2100,"maxTorqueNm":165,"coolingSystem":"Water Cooled with Compensation Tank","airCleaner":"Dual Element Dry Cleaner","transmissionType":"Partial Constant Mesh","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":30.4,"clutchType":"Dual Clutch Heavy Duty","liftingCapacityKg":1700,"threePointLinkage":"Category-II Ferguson System with Position & Draft Control","hydraulicPumpFlowLpm":30,"steeringType":"Manual / Power Steering","brakes":"Multi-Disc Sealed Oil Immersed Brakes","ptoSpeedRpm":"540 RPM @ 1790 ERPM & Ground Speed PTO","ptoType":"Live & Ground Speed Dual PTO","fuelTankLiters":47,"wheelbaseMm":1785,"groundClearanceMm":360,"frontTires":"6.00-16","rearTires":"13.6-28"}', '/uploads/generators/massey-ferguson-india/massey-ferguson-241-di-maha-shakti-tractor.svg', 'https://media.machinespecs.in/brochures/massey-ferguson-241-di-maha-shakti-tractor.pdf'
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
VALUES ('con_mod_mf_241_primary_fuel_filter', 'mod_mf_241', 'Primary Fuel Filter', 'TAFE-241-FF', 'Bosch F002H20358, Elofic EK-501')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mf_241_engine_oil_filter_element', 'mod_mf_241', 'Engine Oil Filter Element', 'TAFE-241-OF', 'Purolator L24470, Fleetguard LF3349')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mf_241_dry_type_air_filter_element', 'mod_mf_241', 'Dry Type Air Filter Element', 'TAFE-241-AF', 'Donaldson P777409, Elofic EK-7012')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mf_241_ferguson_hydraulic_strainer', 'mod_mf_241', 'Ferguson Hydraulic Strainer', 'TAFE-241-HS', 'Donaldson P551551')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_mf_245', 'cat_agri', 'brand_massey_ferguson', '245 DI Planetary Plus', 'massey-ferguson-245-di-planetary-plus-tractor', 'Massey Ferguson Planetary Series', 'Active', 'TREM IV',
  46, 'HP', 'Diesel 2WD', 3410, 1720, 2150,
  1980, 82.5, '{"engineHp":46,"ptoHp":40.5,"engineMake":"Simpson SJ327 TIII A","engineCylinders":"3-Cylinder Water Cooled Direct Injection","displacementCc":2700,"ratedRpm":2000,"maxTorqueNm":182,"coolingSystem":"Water Cooled with Anti-freeze Reservoir","airCleaner":"Dual Stage Dry Air Cleaner","transmissionType":"Partial Constant Mesh Planetary Drive Reduction","gearbox":"8 Forward + 2 Reverse / 10F + 2R Option","forwardSpeedKmph":32.1,"clutchType":"Dual Diaphragm Clutch","liftingCapacityKg":1700,"threePointLinkage":"Category-II ADDC Ferguson System","hydraulicPumpFlowLpm":32,"steeringType":"Hydrostatic Power Steering","brakes":"Oil Immersed Multi-Disc Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1790 ERPM / Ground Speed PTO","ptoType":"Live PTO with Ground Speed Control","fuelTankLiters":47,"wheelbaseMm":1830,"groundClearanceMm":380,"frontTires":"6.00-16","rearTires":"14.9-28"}', '/uploads/generators/massey-ferguson-india/massey-ferguson-245-di-planetary-plus-tractor.svg', 'https://media.machinespecs.in/brochures/massey-ferguson-245-di-planetary-plus-tractor.pdf'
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
VALUES ('con_mod_mf_245_dual_fuel_filter_set', 'mod_mf_245', 'Dual Fuel Filter Set', 'TAFE-245-FF', 'Bosch F002H20358, Fleetguard FF5052')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mf_245_full_flow_engine_oil_filter', 'mod_mf_245', 'Full Flow Engine Oil Filter', 'TAFE-245-OF', 'Fleetguard LF16015, Mann W940')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mf_245_dual_radial_air_cleaner', 'mod_mf_245', 'Dual Radial Air Cleaner', 'TAFE-245-AF', 'Donaldson P821575, Elofic EK-6220')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mf_245_planetary_hub_oil_seal', 'mod_mf_245', 'Planetary Hub Oil Seal', 'TAFE-245-PS', 'TAFE Genuine OEM')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_mf_dynatrack_246', 'cat_agri', 'brand_massey_ferguson', 'DYNATRACK 246', 'massey-ferguson-dynatrack-246-tractor', 'Massey Ferguson DYNATRACK', 'Active', 'TREM IV',
  46, 'HP', 'Diesel 2WD / 4WD', 3480, 1750, 2180,
  2080, 81.5, '{"engineHp":46,"ptoHp":40,"engineMake":"Simpson Super Torque DI","engineCylinders":"3-Cylinder High Fuel Efficiency","displacementCc":2700,"ratedRpm":2000,"maxTorqueNm":188,"coolingSystem":"Liquid Cooled with Radiator Shroud","airCleaner":"Dual Element Dry Cleaner with Pre-cleaner","transmissionType":"Super Shuttle Fully Constant Mesh","gearbox":"12 Forward + 12 Reverse","forwardSpeedKmph":33.4,"clutchType":"Dual Clutch with Dynapad Operator Comfort","liftingCapacityKg":2050,"threePointLinkage":"Category-II with DynaLift Hydraulics Control","hydraulicPumpFlowLpm":36,"steeringType":"Hydrostatic Power Steering with Extendable Wheelbase","brakes":"Oil Immersed Multi-Disc Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1790 ERPM / 540E & 4-in-1 Quadra PTO","ptoType":"Live, Reverse, Multispeed & Ground PTO","fuelTankLiters":55,"wheelbaseMm":1935,"groundClearanceMm":400,"frontTires":"6.00-16 / 8.00-18 (4WD)","rearTires":"14.9-28"}', '/uploads/generators/massey-ferguson-india/massey-ferguson-dynatrack-246-tractor.svg', 'https://media.machinespecs.in/brochures/massey-ferguson-dynatrack-246-tractor.pdf'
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
VALUES ('con_mod_mf_dynatrack_246_pre_fuel_water_separator', 'mod_mf_dynatrack_246', 'Pre-Fuel Water Separator', 'TAFE-D246-FS', 'Bosch F002H20358, Fleetguard FF5052')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mf_dynatrack_246_engine_lube_oil_filter', 'mod_mf_dynatrack_246', 'Engine Lube Oil Filter', 'TAFE-D246-OF', 'Fleetguard LF16015, Mann W940')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mf_dynatrack_246_dual_radial_air_filter', 'mod_mf_dynatrack_246', 'Dual Radial Air Filter', 'TAFE-D246-AF', 'Donaldson P821575, Elofic EK-6220')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mf_dynatrack_246_dynalift_hydraulic_filter', 'mod_mf_dynatrack_246', 'DynaLift Hydraulic Filter', 'TAFE-D246-HF', 'Donaldson P550388')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_mf_9500', 'cat_agri', 'brand_massey_ferguson', '9500 4WD', 'massey-ferguson-9500-4wd-58hp-tractor', 'Massey Ferguson 9000 Heavy Series', 'Active', 'TREM IV',
  58, 'HP', 'Diesel 4WD', 3740, 1890, 2280,
  2390, 81, '{"engineHp":58,"ptoHp":52,"engineMake":"Simpson SJ327 TIII A Turbo","engineCylinders":"3-Cylinder Turbocharged Water Cooled","displacementCc":2700,"ratedRpm":2000,"maxTorqueNm":225,"coolingSystem":"Intercooled Liquid System with Heavy Radiator","airCleaner":"Dual Element Dry Air Cleaner with Restriction Indicator","transmissionType":"Comfimesh Transmission Side Shift","gearbox":"8 Forward + 2 Reverse / 10F + 2R","forwardSpeedKmph":35.8,"clutchType":"Dual Dry Ceramic Clutch with Independent Lever","liftingCapacityKg":2050,"threePointLinkage":"Category-II with Qudra-Link Hitch ADDC","hydraulicPumpFlowLpm":38,"steeringType":"Hydrostatic Power Steering with 4WD Center Drive","brakes":"Hydraulically Actuated Oil Immersed Multi-Disc Brakes","ptoSpeedRpm":"540 RPM @ 1790 ERPM / 540 Plus","ptoType":"Dual Speed Independent PTO with Reverse","fuelTankLiters":60,"wheelbaseMm":1980,"groundClearanceMm":420,"frontTires":"9.50-24 (4WD Heavy)","rearTires":"16.9-28"}', '/uploads/generators/massey-ferguson-india/massey-ferguson-9500-4wd-58hp-tractor.svg', 'https://media.machinespecs.in/brochures/massey-ferguson-9500-4wd-58hp-tractor.pdf'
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
VALUES ('con_mod_mf_9500_fuel_filter_water_trap_set', 'mod_mf_9500', 'Fuel Filter Water Trap Set', 'TAFE-9500-FS', 'Fleetguard FS19732, Donaldson P550881')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mf_9500_turbo_high_duty_lube_filter', 'mod_mf_9500', 'Turbo High Duty Lube Filter', 'TAFE-9500-OF', 'Fleetguard LF3970, Mann W950')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mf_9500_high_flow_radial_air_cleaner', 'mod_mf_9500', 'High Flow Radial Air Cleaner', 'TAFE-9500-AF', 'Donaldson P782104, Fleetguard AF26173')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_mf_9500_hydraulic_line_return_filter', 'mod_mf_9500', 'Hydraulic Line Return Filter', 'TAFE-9500-HF', 'Donaldson P550388')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_ft_atom_26', 'cat_agri', 'brand_farmtrac', 'Atom 26 4WD', 'farmtrac-atom-26-4wd-tractor', 'Farmtrac Compact Series', 'Active', 'TREM IV',
  26, 'HP', 'Diesel 4WD', 2710, 1040, 1890,
  990, 79, '{"engineHp":26,"ptoHp":21.3,"engineMake":"Escorts-Kubota Compact Engine","engineCylinders":"3-Cylinder Naturally Aspirated DI","displacementCc":1318,"ratedRpm":2700,"maxTorqueNm":79,"coolingSystem":"Liquid Cooled with Overflow Bottle","airCleaner":"Dry Type Dual Element","transmissionType":"Constant Mesh with Side Shift","gearbox":"9 Forward + 3 Reverse","forwardSpeedKmph":24.2,"clutchType":"Single Heavy Duty Dry Clutch","liftingCapacityKg":750,"threePointLinkage":"Category-I Orchard & Vineyard Mount","hydraulicPumpFlowLpm":22,"steeringType":"Power Steering","brakes":"Multi-Disc Oil Immersed Brakes (OIB)","ptoSpeedRpm":"540 @ 2500 ERPM / 540E @ 1800 ERPM","ptoType":"Dual Speed Independent PTO","fuelTankLiters":24,"wheelbaseMm":1420,"groundClearanceMm":310,"frontTires":"5.00-12 / 6.00-12","rearTires":"8.3-20 / 9.5-20"}', '/uploads/generators/farmtrac-tractors/farmtrac-atom-26-4wd-tractor.svg', 'https://media.machinespecs.in/brochures/farmtrac-atom-26-4wd-tractor.pdf'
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
VALUES ('con_mod_ft_atom_26_compact_spin_on_fuel_filter', 'mod_ft_atom_26', 'Compact Spin-on Fuel Filter', 'FT-ATOM-FF', 'Mann WK712/2, Donaldson P502143')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ft_atom_26_compact_engine_oil_filter', 'mod_ft_atom_26', 'Compact Engine Oil Filter', 'FT-ATOM-OF', 'Mann W67/1, Fleetguard LF3925')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ft_atom_26_dual_radial_mini_air_cleaner', 'mod_ft_atom_26', 'Dual Radial Mini Air Cleaner', 'FT-ATOM-AF', 'Donaldson P822768')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_ft_45', 'cat_agri', 'brand_farmtrac', 'Farmtrac 45 Classic', 'farmtrac-45-classic-tractor', 'Farmtrac Classic Series', 'Active', 'TREM IV',
  45, 'HP', 'Diesel 2WD', 3340, 1710, 2160,
  1965, 82, '{"engineHp":45,"ptoHp":38.3,"engineMake":"Escorts AVL Technology Engine","engineCylinders":"3-Cylinder Water Cooled Direct Injection","displacementCc":2868,"ratedRpm":2000,"maxTorqueNm":180,"coolingSystem":"Water Cooled with Forced Circulation","airCleaner":"Oil Bath 3-Stage / Dry Type Option","transmissionType":"Full Constant Mesh Center Shift","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":30.6,"clutchType":"Dual Clutch Heavy Duty","liftingCapacityKg":1800,"threePointLinkage":"Category-II with Automatic Depth & Draft Control","hydraulicPumpFlowLpm":32,"steeringType":"Mechanical / Balanced Power Steering","brakes":"Multi-Plate Oil Immersed Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1810 ERPM & Multi-speed Reverse","ptoType":"Dual PTO with Multispeed Reverse (MR-PTO)","fuelTankLiters":50,"wheelbaseMm":2050,"groundClearanceMm":377,"frontTires":"6.00-16","rearTires":"13.6-28 / 14.9-28"}', '/uploads/generators/farmtrac-tractors/farmtrac-45-classic-tractor.svg', 'https://media.machinespecs.in/brochures/farmtrac-45-classic-tractor.pdf'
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
VALUES ('con_mod_ft_45_fuel_filter_dual_cartridge', 'mod_ft_45', 'Fuel Filter Dual Cartridge', 'FT-45-FF', 'Bosch F002H20358, Elofic EK-501')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ft_45_spin_on_lube_oil_filter', 'mod_ft_45', 'Spin-on Lube Oil Filter', 'FT-45-OF', 'Purolator L24470, Fleetguard LF3349')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ft_45_heavy_duty_air_element', 'mod_ft_45', 'Heavy Duty Air Element', 'FT-45-AF', 'Donaldson P777409, Elofic EK-7012')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ft_45_hydraulic_system_filter', 'mod_ft_45', 'Hydraulic System Filter', 'FT-45-HF', 'Donaldson P551551')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_ft_60_powermaxx', 'cat_agri', 'brand_farmtrac', 'Farmtrac 60 Powermaxx', 'farmtrac-60-powermaxx-55hp-tractor', 'Farmtrac Powermaxx Series', 'Active', 'TREM IV',
  55, 'HP', 'Diesel 2WD / 4WD', 3450, 1840, 2210,
  2280, 81.5, '{"engineHp":55,"ptoHp":49,"engineMake":"Escorts AVL High Torque Engine","engineCylinders":"3-Cylinder Extra Displacement Direct Injection","displacementCc":3514,"ratedRpm":2000,"maxTorqueNm":240,"coolingSystem":"Forced Water Cooled with Radiator Shroud","airCleaner":"Dual Element Dry Air Cleaner with Restriction Sensor","transmissionType":"Constant Mesh with Side Shift Levers (T20)","gearbox":"8 Forward + 2 Reverse / 16F + 4R Multi-speed","forwardSpeedKmph":34,"clutchType":"Double Clutch with Independent PTO Hand Clutch","liftingCapacityKg":2500,"threePointLinkage":"Category-II with Electronic Draft Control Option","hydraulicPumpFlowLpm":38,"steeringType":"Hydrostatic Power Steering","brakes":"Oil Immersed Multi-Disc Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1810 ERPM / 540E & MRPTO","ptoType":"Dual Speed MRPTO with Reverse","fuelTankLiters":60,"wheelbaseMm":2090,"groundClearanceMm":420,"frontTires":"7.50-16 / 9.50-24 (4WD)","rearTires":"14.9-28 / 16.9-28"}', '/uploads/generators/farmtrac-tractors/farmtrac-60-powermaxx-55hp-tractor.svg', 'https://media.machinespecs.in/brochures/farmtrac-60-powermaxx-55hp-tractor.pdf'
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
VALUES ('con_mod_ft_60_powermaxx_dual_fuel_filter_pack', 'mod_ft_60_powermaxx', 'Dual Fuel Filter Pack', 'FT-60-FF', 'Bosch F002H20358, Fleetguard FF5052')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ft_60_powermaxx_high_capacity_oil_filter', 'mod_ft_60_powermaxx', 'High Capacity Oil Filter', 'FT-60-OF', 'Fleetguard LF16015, Mann W940')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ft_60_powermaxx_radial_seal_dry_air_cleaner', 'mod_ft_60_powermaxx', 'Radial Seal Dry Air Cleaner', 'FT-60-AF', 'Donaldson P821575, Elofic EK-6220')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ft_60_powermaxx_high_pressure_hydraulic_cartridge', 'mod_ft_60_powermaxx', 'High Pressure Hydraulic Cartridge', 'FT-60-HF', 'Donaldson P550388')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_ft_6055', 'cat_agri', 'brand_farmtrac', 'Farmtrac 6055 Powermaxx 4WD', 'farmtrac-6055-powermaxx-4wd-60hp-tractor', 'Farmtrac Powermaxx Series', 'Active', 'TREM IV',
  60, 'HP', 'Diesel 4WD', 3710, 1910, 2270,
  2580, 81, '{"engineHp":60,"ptoHp":52,"engineMake":"Escorts 4-Cylinder Heavy Duty CRDi","engineCylinders":"4-Cylinder Direct Injection Turbo","displacementCc":3680,"ratedRpm":2200,"maxTorqueNm":251,"coolingSystem":"Liquid Cooled with High Efficiency Copper Radiator","airCleaner":"Dual Element Dry Air Cleaner with Auto Dust Unloader","transmissionType":"Synchromesh Shuttle Shift Transmission","gearbox":"16 Forward + 4 Reverse (T20 Multispeed)","forwardSpeedKmph":35.2,"clutchType":"Double Clutch with Hydraulic Engagement","liftingCapacityKg":2500,"threePointLinkage":"Category-II with Dual Remote Auxiliary Valves","hydraulicPumpFlowLpm":42,"steeringType":"Hydrostatic Power Steering with 4WD Center Axle","brakes":"Hydraulically Actuated Oil Immersed Brakes","ptoSpeedRpm":"540 @ 1950 ERPM / 540E @ 1500 ERPM & Reverse","ptoType":"Independent PTO with Reverse and Multispeed","fuelTankLiters":65,"wheelbaseMm":2210,"groundClearanceMm":435,"frontTires":"9.50-24 (4WD)","rearTires":"16.9-28"}', '/uploads/generators/farmtrac-tractors/farmtrac-6055-powermaxx-4wd-60hp-tractor.svg', 'https://media.machinespecs.in/brochures/farmtrac-6055-powermaxx-4wd-60hp-tractor.pdf'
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
VALUES ('con_mod_ft_6055_crdi_pre_filter_water_trap', 'mod_ft_6055', 'CRDi Pre-Filter Water Trap', 'FT-6055-FS', 'Fleetguard FS19732, Mann WK842')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ft_6055_high_efficiency_engine_oil_filter', 'mod_ft_6055', 'High Efficiency Engine Oil Filter', 'FT-6055-OF', 'Fleetguard LF3970, Mann W950')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ft_6055_dual_element_radial_air_cleaner', 'mod_ft_6055', 'Dual Element Radial Air Cleaner', 'FT-6055-AF', 'Donaldson P782104, Fleetguard AF26173')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_ft_6055_hydraulic_system_return_filter', 'mod_ft_6055', 'Hydraulic System Return Filter', 'FT-6055-HF', 'Donaldson P550388')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_pt_434', 'cat_agri', 'brand_powertrac', '434 Plus', 'powertrac-434-plus-tractor', 'Powertrac Diesel Saver Plus', 'Active', 'TREM IV',
  37, 'HP', 'Diesel 2WD', 3220, 1690, 2040,
  1805, 82, '{"engineHp":37,"ptoHp":31.5,"engineMake":"Escorts Diesel Saver Engine","engineCylinders":"3-Cylinder In-line Water Cooled","displacementCc":2340,"ratedRpm":2000,"maxTorqueNm":148,"coolingSystem":"Forced Water Cooled with Expansion Tank","airCleaner":"Oil Bath 3-Stage Cleaner","transmissionType":"Center Shift Sliding Mesh & Constant Mesh","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":29.5,"clutchType":"Single Dry Clutch","liftingCapacityKg":1500,"threePointLinkage":"Category-II with Sensi-1 Lift Hydraulics","hydraulicPumpFlowLpm":26,"steeringType":"Mechanical / Power Steering Option","brakes":"Multi-Disc Oil Immersed Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1810 ERPM","ptoType":"Single Speed Standard PTO","fuelTankLiters":50,"wheelbaseMm":1980,"groundClearanceMm":370,"frontTires":"6.00-16","rearTires":"13.6-28"}', '/uploads/generators/powertrac-tractors/powertrac-434-plus-tractor.svg', 'https://media.machinespecs.in/brochures/powertrac-434-plus-tractor.pdf'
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
VALUES ('con_mod_pt_434_fuel_filter_bowl_element', 'mod_pt_434', 'Fuel Filter Bowl Element', 'PT-434-FF', 'Bosch F002H20358, Elofic EK-501')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_pt_434_lube_oil_spin_on_filter', 'mod_pt_434', 'Lube Oil Spin-on Filter', 'PT-434-OF', 'Purolator L24470, Fleetguard LF3349')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_pt_434_oil_bath_air_cleaner_mesh', 'mod_pt_434', 'Oil Bath Air Cleaner Mesh', 'PT-434-AF', 'Elofic EK-6011')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_pt_439', 'cat_agri', 'brand_powertrac', '439 Plus', 'powertrac-439-plus-tractor', 'Powertrac Diesel Saver Plus', 'Active', 'TREM IV',
  41, 'HP', 'Diesel 2WD', 3260, 1700, 2060,
  1850, 82, '{"engineHp":41,"ptoHp":35,"engineMake":"Escorts Diesel Saver 3-Cylinder","engineCylinders":"3-Cylinder High Fuel Efficiency","displacementCc":2340,"ratedRpm":2200,"maxTorqueNm":162,"coolingSystem":"Water Cooled with Overflow Reservoir","airCleaner":"Dual Element Dry Cleaner","transmissionType":"Full Constant Mesh Center Shift","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":30.8,"clutchType":"Dual Clutch Heavy Duty","liftingCapacityKg":1600,"threePointLinkage":"Category-II with Sensi-1 High Precision ADDC","hydraulicPumpFlowLpm":29,"steeringType":"Balanced Power Steering","brakes":"Multi-Plate Oil Immersed Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1810 ERPM / Reverse PTO","ptoType":"Dual PTO with Reverse Speed","fuelTankLiters":50,"wheelbaseMm":2010,"groundClearanceMm":385,"frontTires":"6.00-16","rearTires":"13.6-28"}', '/uploads/generators/powertrac-tractors/powertrac-439-plus-tractor.svg', 'https://media.machinespecs.in/brochures/powertrac-439-plus-tractor.pdf'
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
VALUES ('con_mod_pt_439_dual_fuel_filter_kit', 'mod_pt_439', 'Dual Fuel Filter Kit', 'PT-439-FF', 'Bosch F002H20358, Fleetguard FF5052')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_pt_439_full_flow_lube_oil_filter', 'mod_pt_439', 'Full Flow Lube Oil Filter', 'PT-439-OF', 'Purolator L24470, Fleetguard LF3349')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_pt_439_dual_radial_air_element', 'mod_pt_439', 'Dual Radial Air Element', 'PT-439-AF', 'Donaldson P777409, Elofic EK-7012')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_pt_439_hydraulic_pump_suction_filter', 'mod_pt_439', 'Hydraulic Pump Suction Filter', 'PT-439-HF', 'Donaldson P551551')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_pt_euro_50', 'cat_agri', 'brand_powertrac', 'Euro 50', 'powertrac-euro-50-tractor', 'Powertrac Euro Series', 'Active', 'TREM IV',
  50, 'HP', 'Diesel 2WD / 4WD', 3510, 1810, 2190,
  2170, 81.5, '{"engineHp":50,"ptoHp":42.5,"engineMake":"Escorts AVL Diesel Saver Engine","engineCylinders":"3-Cylinder Extra Displacement Direct Injection","displacementCc":2761,"ratedRpm":2200,"maxTorqueNm":200,"coolingSystem":"Liquid Cooled with Coolant Recovery Reservoir","airCleaner":"Dual Element Dry Cleaner with Auto Dust Unloader","transmissionType":"Full Constant Mesh Side Shift","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":33.1,"clutchType":"Dual Clutch with Independent PTO Lever","liftingCapacityKg":2000,"threePointLinkage":"Category-II with Sensi-1 Auto Depth Hydraulics","hydraulicPumpFlowLpm":34,"steeringType":"Hydrostatic Power Steering","brakes":"Oil Immersed Multi-Disc Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1810 ERPM / 540E & MRPTO","ptoType":"Dual Speed MRPTO with Reverse","fuelTankLiters":60,"wheelbaseMm":2060,"groundClearanceMm":410,"frontTires":"6.50-16 / 7.50-16","rearTires":"14.9-28"}', '/uploads/generators/powertrac-tractors/powertrac-euro-50-tractor.svg', 'https://media.machinespecs.in/brochures/powertrac-euro-50-tractor.pdf'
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
VALUES ('con_mod_pt_euro_50_dual_fuel_filter_pack', 'mod_pt_euro_50', 'Dual Fuel Filter Pack', 'PT-E50-FF', 'Bosch F002H20358, Fleetguard FF5052')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_pt_euro_50_engine_oil_filter_element', 'mod_pt_euro_50', 'Engine Oil Filter Element', 'PT-E50-OF', 'Fleetguard LF16015, Mann W940')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_pt_euro_50_dual_radial_air_cleaner', 'mod_pt_euro_50', 'Dual Radial Air Cleaner', 'PT-E50-AF', 'Donaldson P821575, Elofic EK-6220')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_pt_euro_50_hydraulic_line_return_filter', 'mod_pt_euro_50', 'Hydraulic Line Return Filter', 'PT-E50-HF', 'Donaldson P550388')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_pt_euro_60', 'cat_agri', 'brand_powertrac', 'Euro 60 Next 4WD', 'powertrac-euro-60-next-4wd-tractor', 'Powertrac Euro Next Series', 'Active', 'TREM IV',
  60, 'HP', 'Diesel 4WD', 3720, 1890, 2260,
  2540, 81, '{"engineHp":60,"ptoHp":51.5,"engineMake":"Escorts 4-Cylinder Turbocharged CRDi","engineCylinders":"4-Cylinder Heavy Duty Turbo","displacementCc":3680,"ratedRpm":2200,"maxTorqueNm":245,"coolingSystem":"Intercooled Liquid System with Heavy Duty Radiator","airCleaner":"Dual Element Dry Air Cleaner with Clog Indicator","transmissionType":"Side Shift Synchromesh Shuttle Shift","gearbox":"12 Forward + 3 Reverse","forwardSpeedKmph":35,"clutchType":"Double Clutch with Hydraulic Hand Assist","liftingCapacityKg":2000,"threePointLinkage":"Category-II with Dual Auxiliary Control Spools","hydraulicPumpFlowLpm":40,"steeringType":"Hydrostatic Power Steering with 4WD Center Drive","brakes":"Heavy Oil Immersed Multi-Disc Brakes","ptoSpeedRpm":"540 @ 1950 ERPM / 540E @ 1500 ERPM & Multi-speed","ptoType":"Dual Speed Independent & Ground Speed PTO","fuelTankLiters":60,"wheelbaseMm":2180,"groundClearanceMm":425,"frontTires":"9.50-24 (4WD)","rearTires":"16.9-28"}', '/uploads/generators/powertrac-tractors/powertrac-euro-60-next-4wd-tractor.svg', 'https://media.machinespecs.in/brochures/powertrac-euro-60-next-4wd-tractor.pdf'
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
VALUES ('con_mod_pt_euro_60_crdi_pre_filter_water_trap', 'mod_pt_euro_60', 'CRDi Pre-Filter Water Trap', 'PT-E60-FS', 'Fleetguard FS19732, Mann WK842')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_pt_euro_60_engine_lube_oil_filter', 'mod_pt_euro_60', 'Engine Lube Oil Filter', 'PT-E60-OF', 'Fleetguard LF3970, Mann W950')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_pt_euro_60_heavy_duty_radial_air_cleaner', 'mod_pt_euro_60', 'Heavy Duty Radial Air Cleaner', 'PT-E60-AF', 'Donaldson P782104, Fleetguard AF26173')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_pt_euro_60_hydraulic_system_return_filter', 'mod_pt_euro_60', 'Hydraulic System Return Filter', 'PT-E60-HF', 'Donaldson P550388')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_nh_3230', 'cat_agri', 'brand_new_holland', '3230 TX Super', 'new-holland-3230-tx-super-44hp-tractor', 'New Holland TX Series', 'Active', 'TREM IV',
  44, 'HP', 'Diesel 2WD', 3410, 1720, 2160,
  1810, 81.5, '{"engineHp":44,"ptoHp":38,"engineMake":"FPT (Fiat Powertrain) S8000 Series","engineCylinders":"3-Cylinder Naturally Aspirated Direct Injection","displacementCc":2500,"ratedRpm":2000,"maxTorqueNm":178,"coolingSystem":"Liquid Cooled with Recovery Bottle","airCleaner":"Dual Element Dry Cleaner with Clog Indicator","transmissionType":"Constant Mesh with Side Shift","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":31.5,"clutchType":"Dual Diaphragm Heavy Clutch","liftingCapacityKg":1500,"threePointLinkage":"Category-II with Lift-O-Matic Fast Hitch Controller","hydraulicPumpFlowLpm":31,"steeringType":"Mechanical / Power Steering","brakes":"Real Oil Immersed Multi-Disc Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1790 ERPM / Ground Speed PTO","ptoType":"Live PTO with Ground Speed Control","fuelTankLiters":42,"wheelbaseMm":1920,"groundClearanceMm":385,"frontTires":"6.00-16","rearTires":"13.6-28"}', '/uploads/generators/new-holland-india/new-holland-3230-tx-super-44hp-tractor.svg', 'https://media.machinespecs.in/brochures/new-holland-3230-tx-super-44hp-tractor.pdf'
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
VALUES ('con_mod_nh_3230_fpt_fuel_filter_cartridge', 'mod_nh_3230', 'FPT Fuel Filter Cartridge', 'NH-3230-FF', 'Bosch F002H20358, Fleetguard FF5052')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_nh_3230_engine_lube_oil_filter', 'mod_nh_3230', 'Engine Lube Oil Filter', 'NH-3230-OF', 'Mann W940, Fleetguard LF16015')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_nh_3230_dual_radial_air_cleaner', 'mod_nh_3230', 'Dual Radial Air Cleaner', 'NH-3230-AF', 'Donaldson P777409, Elofic EK-7012')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_nh_3230_lift_o_matic_hydraulic_filter', 'mod_nh_3230', 'Lift-O-Matic Hydraulic Filter', 'NH-3230-HF', 'Donaldson P551551')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_nh_3600_2', 'cat_agri', 'brand_new_holland', '3600-2 TX All Rounder Plus', 'new-holland-3600-2-tx-all-rounder-plus-50hp-tractor', 'New Holland All Rounder Series', 'Active', 'TREM IV',
  50, 'HP', 'Diesel 2WD / 4WD', 3450, 1770, 2180,
  2055, 81, '{"engineHp":50,"ptoHp":45,"engineMake":"FPT S8000 High Torque Engine","engineCylinders":"3-Cylinder Extra Displacement Water Cooled","displacementCc":2931,"ratedRpm":2100,"maxTorqueNm":205,"coolingSystem":"Water Cooled with De-aeration Tank","airCleaner":"Dual Element Dry Cleaner with Pre-cleaner","transmissionType":"Constant Mesh / Partial Synchromesh Option","gearbox":"8 Forward + 2 Reverse / 12F + 3R Option","forwardSpeedKmph":33.2,"clutchType":"Double Clutch with Independent PTO Lever","liftingCapacityKg":1800,"threePointLinkage":"Category-II with Lift-O-Matic with Height Limiter","hydraulicPumpFlowLpm":34,"steeringType":"Hydrostatic Power Steering","brakes":"Multi-Plate Sealed Oil Immersed Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1965 ERPM / 540E & Ground Speed","ptoType":"Dual Speed Independent & Ground PTO","fuelTankLiters":60,"wheelbaseMm":2045,"groundClearanceMm":410,"frontTires":"6.50-16 / 7.50-16","rearTires":"14.9-28"}', '/uploads/generators/new-holland-india/new-holland-3600-2-tx-all-rounder-plus-50hp-tractor.svg', 'https://media.machinespecs.in/brochures/new-holland-3600-2-tx-all-rounder-plus-50hp-tractor.pdf'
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
VALUES ('con_mod_nh_3600_2_primary_fuel_filter_water_trap', 'mod_nh_3600_2', 'Primary Fuel Filter Water Trap', 'NH-3600-FF', 'Bosch F002H20358, Fleetguard FF5052')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_nh_3600_2_spin_on_engine_lube_oil_filter', 'mod_nh_3600_2', 'Spin-on Engine Lube Oil Filter', 'NH-3600-OF', 'Fleetguard LF16015, Mann W940')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_nh_3600_2_dual_radial_dry_air_filter', 'mod_nh_3600_2', 'Dual Radial Dry Air Filter', 'NH-3600-AF', 'Donaldson P821575, Elofic EK-6220')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_nh_3600_2_lift_o_matic_hydraulic_filter', 'mod_nh_3600_2', 'Lift-O-Matic Hydraulic Filter', 'NH-3600-HF', 'Donaldson P550388')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_nh_3630', 'cat_agri', 'brand_new_holland', '3630 TX Special Edition', 'new-holland-3630-tx-special-edition-55hp-tractor', 'New Holland TX Special Edition', 'Active', 'TREM IV',
  55, 'HP', 'Diesel 2WD / 4WD', 3590, 1820, 2240,
  2180, 80.5, '{"engineHp":55,"ptoHp":48,"engineMake":"FPT S8000 Turbocharged Engine","engineCylinders":"3-Cylinder Turbocharged Water Cooled","displacementCc":2931,"ratedRpm":2100,"maxTorqueNm":230,"coolingSystem":"Liquid Cooled with Heavy Radiator Shroud","airCleaner":"Dual Element Dry Cleaner with Dashboard Sensor","transmissionType":"Partial Synchro / Constant Mesh with Side Shift","gearbox":"8 Forward + 2 Reverse / 12F + 3R Creeper","forwardSpeedKmph":34,"clutchType":"Double Clutch with Independent PTO Control","liftingCapacityKg":2000,"threePointLinkage":"Category-II Lift-O-Matic with Dual Remote Spools","hydraulicPumpFlowLpm":37,"steeringType":"Hydrostatic Power Steering","brakes":"Real Oil Immersed Multi-Disc Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1965 ERPM / 540E & Reverse","ptoType":"Dual Speed Independent PTO with Reverse","fuelTankLiters":60,"wheelbaseMm":2050,"groundClearanceMm":420,"frontTires":"7.50-16 / 9.50-24 (4WD)","rearTires":"14.9-28 / 16.9-28"}', '/uploads/generators/new-holland-india/new-holland-3630-tx-special-edition-55hp-tractor.svg', 'https://media.machinespecs.in/brochures/new-holland-3630-tx-special-edition-55hp-tractor.pdf'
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
VALUES ('con_mod_nh_3630_fuel_filter_water_trap_cartridge', 'mod_nh_3630', 'Fuel Filter Water Trap Cartridge', 'NH-3630-FS', 'Fleetguard FS19732, Mann WK842')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_nh_3630_turbo_high_duty_lube_filter', 'mod_nh_3630', 'Turbo High Duty Lube Filter', 'NH-3630-OF', 'Fleetguard LF3970, Mann W950')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_nh_3630_high_flow_radial_air_cleaner', 'mod_nh_3630', 'High Flow Radial Air Cleaner', 'NH-3630-AF', 'Donaldson P782104, Elofic EK-7012')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_nh_3630_high_pressure_hydraulic_cartridge', 'mod_nh_3630', 'High Pressure Hydraulic Cartridge', 'NH-3630-HF', 'Donaldson P550388')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_nh_5620', 'cat_agri', 'brand_new_holland', '5620 TX Plus 4WD', 'new-holland-5620-tx-plus-4wd-65hp-tractor', 'New Holland 5600 Series', 'Active', 'TREM IV',
  65, 'HP', 'Diesel 4WD', 3740, 1940, 2320,
  2530, 80, '{"engineHp":65,"ptoHp":57,"engineMake":"FPT S8000 Turbo Intercooled CRDi","engineCylinders":"3-Cylinder Turbocharged Aftercooled HPCR","displacementCc":2931,"ratedRpm":2300,"maxTorqueNm":262,"coolingSystem":"Intercooled Liquid System with Viscous Fan","airCleaner":"Dual Element Dry Cleaner with Electronic Sensor","transmissionType":"UG Synchro Shuttle Transmission","gearbox":"12 Forward + 3 Reverse","forwardSpeedKmph":36,"clutchType":"Double Clutch with Hydraulic Hand Clutch","liftingCapacityKg":2000,"threePointLinkage":"Category-II with Dual Remote Auxiliary Quick Couplers","hydraulicPumpFlowLpm":46,"steeringType":"Hydrostatic Power Steering with 4WD Center Drive","brakes":"Hydraulically Actuated Oil Immersed Multi-Disc Brakes","ptoSpeedRpm":"540 @ 2050 ERPM / 540E @ 1580 ERPM & Ground Speed","ptoType":"Independent PTO with Reverse and Ground Speed","fuelTankLiters":60,"wheelbaseMm":2080,"groundClearanceMm":440,"frontTires":"9.50-24 Heavy Lug","rearTires":"16.9-30 (12 PR)"}', '/uploads/generators/new-holland-india/new-holland-5620-tx-plus-4wd-65hp-tractor.svg', 'https://media.machinespecs.in/brochures/new-holland-5620-tx-plus-4wd-65hp-tractor.pdf'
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
VALUES ('con_mod_nh_5620_hpcr_high_efficiency_fuel_water_trap', 'mod_nh_5620', 'HPCR High Efficiency Fuel Water Trap', 'NH-5620-FS', 'Fleetguard FS19732, Donaldson P550881')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_nh_5620_heavy_duty_engine_lube_oil_filter', 'mod_nh_5620', 'Heavy Duty Engine Lube Oil Filter', 'NH-5620-OF', 'Fleetguard LF3970, Mann W950')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_nh_5620_dual_element_radial_air_cleaner', 'mod_nh_5620', 'Dual Element Radial Air Cleaner', 'NH-5620-AF', 'Donaldson P782104, Fleetguard AF26173')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_nh_5620_hydraulic_system_return_filter', 'mod_nh_5620', 'Hydraulic System Return Filter', 'NH-5620-HF', 'Donaldson P550388')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_eicher_242', 'cat_agri', 'brand_eicher_tractors', 'Eicher 242', 'eicher-242-25hp-tractor', 'Eicher Classic Air-Cooled', 'Active', 'TREM IV',
  25, 'HP', 'Diesel 2WD', 3175, 1625, 2185,
  1540, 83.5, '{"engineHp":25,"ptoHp":21.3,"engineMake":"Eicher Single Cylinder Air-Cooled 115","engineCylinders":"1-Cylinder Naturally Aspirated Air-Cooled","displacementCc":1557,"ratedRpm":1650,"maxTorqueNm":110,"coolingSystem":"Air Cooled with Axial Blower & Decompression Lever","airCleaner":"Oil Bath Type Cleaner","transmissionType":"Central Shift Sliding Mesh","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":27.6,"clutchType":"Single Dry Plate Heavy Duty","liftingCapacityKg":1000,"threePointLinkage":"Category-I & II Automatic Depth & Draft Control","hydraulicPumpFlowLpm":23,"steeringType":"Mechanical Steering","brakes":"Dry Disc Brakes / Drum Brakes","ptoSpeedRpm":"1000 RPM Live Multispeed PTO","ptoType":"Live Single Speed / 1000 RPM PTO","fuelTankLiters":34,"wheelbaseMm":1780,"groundClearanceMm":380,"frontTires":"6.00-16","rearTires":"12.4-28"}', '/uploads/generators/eicher-tractors/eicher-242-25hp-tractor.svg', 'https://media.machinespecs.in/brochures/eicher-242-25hp-tractor.pdf'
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
VALUES ('con_mod_eicher_242_eicher_felt_fuel_filter_element', 'mod_eicher_242', 'Eicher Felt Fuel Filter Element', 'EIC-242-FF', 'Bosch 1457434310, Elofic EK-501')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_eicher_242_engine_lube_strainer_filter', 'mod_eicher_242', 'Engine Lube Strainer Filter', 'EIC-242-OF', 'Purolator L24470, Elofic EK-3011')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_eicher_242_air_cleaner_oil_bath_ring', 'mod_eicher_242', 'Air Cleaner Oil Bath Ring', 'EIC-242-AF', 'Elofic EK-6011')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_eicher_380', 'cat_agri', 'brand_eicher_tractors', 'Eicher 380 Super DI', 'eicher-380-super-di-40hp-tractor', 'Eicher Super Series', 'Active', 'TREM IV',
  40, 'HP', 'Diesel 2WD', 3450, 1720, 2190,
  1920, 82, '{"engineHp":40,"ptoHp":34,"engineMake":"Eicher/Simpson Water Cooled Engine","engineCylinders":"3-Cylinder Water Cooled Direct Injection","displacementCc":2500,"ratedRpm":2150,"maxTorqueNm":155,"coolingSystem":"Water Cooled with Coolant Expansion Reservoir","airCleaner":"Dual Element Dry Air Cleaner with Clog Sensor","transmissionType":"Central Shift Partial Constant Mesh","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":30.8,"clutchType":"Single / Dual Heavy Duty Clutch","liftingCapacityKg":1650,"threePointLinkage":"Category-II with ADDC Hydraulics","hydraulicPumpFlowLpm":28,"steeringType":"Mechanical / Power Steering Option","brakes":"Multi Disc Sealed Oil Immersed Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1944 ERPM / Multispeed & Reverse","ptoType":"Dual Speed Multispeed and Reverse PTO","fuelTankLiters":45,"wheelbaseMm":1910,"groundClearanceMm":390,"frontTires":"6.00-16","rearTires":"13.6-28"}', '/uploads/generators/eicher-tractors/eicher-380-super-di-40hp-tractor.svg', 'https://media.machinespecs.in/brochures/eicher-380-super-di-40hp-tractor.pdf'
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
VALUES ('con_mod_eicher_380_dual_fuel_filter_bowl_set', 'mod_eicher_380', 'Dual Fuel Filter Bowl Set', 'EIC-380-FF', 'Bosch F002H20358, Elofic EK-501')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_eicher_380_full_flow_engine_oil_filter', 'mod_eicher_380', 'Full Flow Engine Oil Filter', 'EIC-380-OF', 'Purolator L24470, Fleetguard LF3349')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_eicher_380_dry_type_radial_air_filter', 'mod_eicher_380', 'Dry Type Radial Air Filter', 'EIC-380-AF', 'Donaldson P777409, Elofic EK-7012')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_eicher_380_hydraulic_pump_suction_filter', 'mod_eicher_380', 'Hydraulic Pump Suction Filter', 'EIC-380-HF', 'Donaldson P551551')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_eicher_485', 'cat_agri', 'brand_eicher_tractors', 'Eicher 485 Super DI', 'eicher-485-super-di-45hp-tractor', 'Eicher Super Series', 'Active', 'TREM IV',
  45, 'HP', 'Diesel 2WD', 3490, 1750, 2210,
  2045, 82.5, '{"engineHp":45,"ptoHp":38.3,"engineMake":"Eicher E348 High Fuel Economy DI","engineCylinders":"3-Cylinder Extra Stroke Engine","displacementCc":2945,"ratedRpm":2150,"maxTorqueNm":178,"coolingSystem":"Air Cooled / Water Cooled Option with Radiator","airCleaner":"Dual Element Dry Cleaner with Dust Sensor","transmissionType":"Side Shift / Center Shift Constant Mesh","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":32.3,"clutchType":"Dual Clutch Heavy Duty","liftingCapacityKg":1650,"threePointLinkage":"Category-II with ADDC Top-Link Sensing","hydraulicPumpFlowLpm":31,"steeringType":"Hydrostatic Power Steering","brakes":"Oil Immersed Multi-Disc Brakes (OIB)","ptoSpeedRpm":"540 RPM @ 1944 ERPM / Reverse PTO","ptoType":"Live Single / Dual Speed MRPTO","fuelTankLiters":48,"wheelbaseMm":1980,"groundClearanceMm":395,"frontTires":"6.00-16","rearTires":"14.9-28"}', '/uploads/generators/eicher-tractors/eicher-485-super-di-45hp-tractor.svg', 'https://media.machinespecs.in/brochures/eicher-485-super-di-45hp-tractor.pdf'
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
VALUES ('con_mod_eicher_485_dual_fuel_filter_pack', 'mod_eicher_485', 'Dual Fuel Filter Pack', 'EIC-485-FF', 'Bosch F002H20358, Fleetguard FF5052')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_eicher_485_engine_lube_oil_filter', 'mod_eicher_485', 'Engine Lube Oil Filter', 'EIC-485-OF', 'Fleetguard LF16015, Mann W940')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_eicher_485_dual_radial_air_element', 'mod_eicher_485', 'Dual Radial Air Element', 'EIC-485-AF', 'Donaldson P821575, Elofic EK-6220')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_eicher_485_hydraulic_return_cartridge', 'mod_eicher_485', 'Hydraulic Return Cartridge', 'EIC-485-HF', 'Donaldson P550388')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_eicher_551', 'cat_agri', 'brand_eicher_tractors', 'Eicher 551 Super Plus', 'eicher-551-super-plus-50hp-tractor', 'Eicher Super Plus Series', 'Active', 'TREM IV',
  50, 'HP', 'Diesel 2WD / 4WD', 3580, 1810, 2230,
  2190, 82, '{"engineHp":50,"ptoHp":43,"engineMake":"Eicher E355 High Torque Engine","engineCylinders":"3-Cylinder High Volume Water Cooled","displacementCc":3300,"ratedRpm":2150,"maxTorqueNm":202,"coolingSystem":"Liquid Cooled with Heavy Duty Radiator","airCleaner":"Dual Element Dry Air Cleaner with Restriction Indicator","transmissionType":"Side Shift Constant Mesh Transmission","gearbox":"8 Forward + 2 Reverse","forwardSpeedKmph":33.5,"clutchType":"Dual Clutch with Independent PTO Engagement","liftingCapacityKg":1850,"threePointLinkage":"Category-II ADDC with Auxiliary Spool Valve","hydraulicPumpFlowLpm":34,"steeringType":"Hydrostatic Power Steering","brakes":"Self-equalizing Oil Immersed Multi-Disc Brakes","ptoSpeedRpm":"540 RPM @ 1944 ERPM / Multispeed & Reverse","ptoType":"Dual Speed Multispeed & Reverse PTO","fuelTankLiters":52,"wheelbaseMm":2040,"groundClearanceMm":410,"frontTires":"6.50-16 / 7.50-16","rearTires":"14.9-28"}', '/uploads/generators/eicher-tractors/eicher-551-super-plus-50hp-tractor.svg', 'https://media.machinespecs.in/brochures/eicher-551-super-plus-50hp-tractor.pdf'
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
VALUES ('con_mod_eicher_551_pre_fuel_filter_element', 'mod_eicher_551', 'Pre-Fuel Filter Element', 'EIC-551-FF', 'Bosch F002H20358, Fleetguard FF5052')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_eicher_551_engine_lube_oil_filter', 'mod_eicher_551', 'Engine Lube Oil Filter', 'EIC-551-OF', 'Fleetguard LF16015, Mann W940')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_eicher_551_heavy_duty_radial_air_cleaner', 'mod_eicher_551', 'Heavy Duty Radial Air Cleaner', 'EIC-551-AF', 'Donaldson P821575, Elofic EK-6220')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_eicher_551_high_pressure_hydraulic_filter', 'mod_eicher_551', 'High Pressure Hydraulic Filter', 'EIC-551-HF', 'Donaldson P550388')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

