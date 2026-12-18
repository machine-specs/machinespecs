-- MachineSpecs.in Cloudflare D1 Solar Inverters Seed

-- 1. Category
INSERT INTO categories (id, name, slug, icon_name, description, spec_schema_json, is_active)
VALUES ('cat_solar', 'Solar Inverters', 'solar-inverters', 'Sun', 'Commercial & industrial on-grid string and utility central solar inverters with multi-MPPT tracking, smart AFCI protection, and high-efficiency power conversion for Indian rooftop and ground-mount PV plants.', '{"groups":[{"name":"DC Input & MPPT Architecture","fields":[{"key":"maxDcInputKw","label":"Max DC Input Power","unit":"kWp"},{"key":"maxDcVoltageV","label":"Max DC Input Voltage","unit":"V"},{"key":"nominalDcVoltageV","label":"Nominal DC Voltage","unit":"V"},{"key":"startVoltageV","label":"Start-up DC Voltage","unit":"V"},{"key":"mpptVoltageRangeV","label":"MPPT Operating Range","unit":"V"},{"key":"mpptCount","label":"Number of MPPT Trackers","unit":""},{"key":"stringsPerMppt","label":"PV Strings per MPPT","unit":""},{"key":"maxInputCurrentPerMpptA","label":"Max Input Current per MPPT","unit":"A"},{"key":"maxShortCircuitCurrentA","label":"Max Short Circuit Current","unit":"A"}]},{"name":"AC Grid Power Output","fields":[{"key":"ratedAcPowerKw","label":"Rated AC Output Power","unit":"kW"},{"key":"maxApparentPowerKva","label":"Max Apparent AC Power","unit":"kVA"},{"key":"ratedGridVoltageV","label":"Rated AC Grid Voltage","unit":""},{"key":"ratedGridFrequencyHz","label":"Grid Frequency","unit":"Hz"},{"key":"maxOutputCurrentA","label":"Max AC Output Current","unit":"A"},{"key":"powerFactorRange","label":"Power Factor Range","unit":""},{"key":"thdiPercent","label":"Total Harmonic Distortion (THDi)","unit":""}]},{"name":"Efficiency & System Protection","fields":[{"key":"maxEfficiencyPercent","label":"Maximum Efficiency","unit":"%"},{"key":"euroEfficiencyPercent","label":"European Efficiency","unit":"%"},{"key":"mpptEfficiencyPercent","label":"MPPT Tracking Efficiency","unit":"%"},{"key":"dcReversePolarityProtection","label":"DC Reverse Polarity Protection","unit":""},{"key":"acShortCircuitProtection","label":"AC Short Circuit Protection","unit":""},{"key":"dcSurgeProtection","label":"DC Surge Protection (SPD)","unit":""},{"key":"acSurgeProtection","label":"AC Surge Protection (SPD)","unit":""},{"key":"afciArcFaultProtection","label":"Arc Fault Circuit Interrupter (AFCI)","unit":""},{"key":"antiIslandingProtection","label":"Anti-Islanding Protection","unit":""}]},{"name":"Enclosure & Environmental Architecture","fields":[{"key":"topology","label":"Inverter Topology","unit":""},{"key":"coolingMethod","label":"Cooling Method","unit":""},{"key":"ingressProtection","label":"Ingress Protection Rating","unit":""},{"key":"operatingTempRangeC","label":"Operating Temperature Range","unit":"°C"},{"key":"maxAltitudeMeters","label":"Max Operating Altitude","unit":"m"},{"key":"displayAndCommunication","label":"Display & Communication Interface","unit":""},{"key":"nightPowerLossW","label":"Night-time Power Consumption","unit":"W"}]}]}', 1)
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  icon_name = excluded.icon_name,
  description = excluded.description,
  spec_schema_json = excluded.spec_schema_json,
  is_active = 1;

-- 2. Brands
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_sungrow', 'Sungrow Power Supply', 'sungrow-power', 'China / India', 'Global leader in solar inverter technology with over 405 GW installed worldwide. Sungrow operates a massive 10 GW manufacturing and engineering facility in Bengaluru, India, supplying utility, commercial, and industrial rooftop projects nationwide.', 'Dedicated PAN-India technical support center in Bengaluru with local spare warehouse, 24/7 hotline (1800-212-3299), and on-site field engineering service across all industrial states.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_growatt', 'Growatt Solar', 'growatt-solar', 'China / India', 'World''s #1 residential and top-3 commercial rooftop solar inverter manufacturer. Known for the high-efficiency MIN, MOD, MID, and MAX series with compact design, OLED touch displays, and smart online monitoring.', 'Direct India subsidiary with service headquarters in Shenzhen & regional service centers in Mumbai, Delhi, Ahmedabad, and Hyderabad offering 48-hour RMA swap warranty.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_huawei_solar', 'Huawei FusionSolar', 'huawei-fusionsolar', 'China / India', 'Pioneer in AI-boosted smart string solar inverters. The SUN2000 commercial series integrates AI-powered Arc Fault Circuit Interruption (AFCI), digital IV curve diagnosis, and natural cooling for extreme industrial reliability.', 'Huawei India Enterprise Service network with centralized RMA hub, technical hotlines, and enterprise TAC support for industrial rooftop and solar farm installations.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_solis', 'Solis (Ginlong)', 'solis-inverters', 'China / India', 'Manufactured by Ginlong Technologies, one of the world''s oldest and largest string inverter specialists. Solis 5G & 6G series are widely deployed across Indian textile mills, cold storages, and commercial industrial rooftops.', 'Solis India service center with engineering hubs in Mumbai, Delhi, Bengaluru, and Jaipur providing local repair, commissioning support, and comprehensive 5-to-10 year warranty.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_goodwe', 'GoodWe Solar', 'goodwe-solar', 'China / India', 'Leading smart energy enterprise specializing in commercial & industrial rooftop string inverters and energy storage. The SDT, SMT, and HT series offer up to 12 MPPTs and full compatibility with 182mm/210mm high-power bifacial solar modules.', 'GoodWe India service subsidiary based in Mumbai with dedicated regional field service engineers, customer toll-free support, and authorized service centers across 15+ states.')
ON CONFLICT(id) DO UPDATE SET
  name = excluded.name,
  slug = excluded.slug,
  country = excluded.country,
  description = excluded.description,
  service_notes = excluded.service_notes;
INSERT INTO brands (id, name, slug, country, description, service_notes)
VALUES ('brand_havells_solar', 'Havells Solar', 'havells-solar', 'India', 'Leading Indian Fast Moving Electrical Goods (FMEG) major producing the Enviro GTi series of high-efficiency grid-tied solar inverters. Fully certified under Bureau of Indian Standards (BIS IS 16221 / IS 16169) for Indian grid stability.', 'Havells Havline PAN-India service presence with over 500 authorized service touchpoints, doorstep technician visits, and immediate domestic parts availability.')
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
  'mod_sungrow_sg5rt', 'cat_solar', 'brand_sungrow', 'SG5.0RT', 'sungrow-sg5-0rt-5kw-solar-inverter', 'Sungrow Multi-MPPT String Series', 'Active', 'IEC 62109 / BIS IS 16221',
  5, 'kW', '3-Phase 400V', 370, 480, 195,
  18, 35, '{"maxDcInputKw":7.5,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":180,"mpptVoltageRangeV":"160 - 1000","mpptCount":2,"stringsPerMppt":1,"maxInputCurrentPerMpptA":12.5,"maxShortCircuitCurrentA":16,"ratedAcPowerKw":5,"maxApparentPowerKva":5.5,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":8.4,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.4,"euroEfficiencyPercent":97.4,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated Smart AFCI","antiIslandingProtection":"Yes (IEC 62116 compliant)","topology":"Transformerless","coolingMethod":"Natural Convection","ingressProtection":"IP65","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED Indicators + Wi-Fi / RS485 / iSolarCloud App","nightPowerLossW":"< 1"}', '/uploads/generators/sungrow-power/sungrow-sg5-0rt-5kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/sungrow-sg5-0rt-5kw-solar-inverter.pdf'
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
VALUES ('con_mod_sungrow_sg5rt_dc_fuse_1000v_15a_gpv', 'mod_sungrow_sg5rt', 'DC Fuse 1000V 15A gPV', 'SUN-FUSE-15A', 'Bussmann PV-15A10F, Littelfuse SPF015')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg5rt_dc_surge_protection_module_type_ii', 'mod_sungrow_sg5rt', 'DC Surge Protection Module Type II', 'SUN-SPD-DC-T2', 'Phoenix Contact VAL-MS 1000DC, Dehn DG M YPV 1000')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg5rt_ac_surge_protection_module_type_ii', 'mod_sungrow_sg5rt', 'AC Surge Protection Module Type II', 'SUN-SPD-AC-T2', 'Dehnguard DG M TNS 275, Schneider Acti9 iPRD')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg5rt_solar_mc4_evo2_connectors_pair', 'mod_sungrow_sg5rt', 'Solar MC4-Evo2 Connectors Pair', 'SUN-MC4-PAIR', 'Stäubli MC4-Evo 2, Amphenol H4')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_sungrow_sg10rt', 'cat_solar', 'brand_sungrow', 'SG10RT', 'sungrow-sg10rt-10kw-solar-inverter', 'Sungrow Multi-MPPT String Series', 'Active', 'IEC 62109 / BIS IS 16221',
  10, 'kW', '3-Phase 400V', 370, 480, 195,
  18, 35, '{"maxDcInputKw":15,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":180,"mpptVoltageRangeV":"160 - 1000","mpptCount":2,"stringsPerMppt":1,"maxInputCurrentPerMpptA":12.5,"maxShortCircuitCurrentA":16,"ratedAcPowerKw":10,"maxApparentPowerKva":11,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":16.7,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.5,"euroEfficiencyPercent":97.7,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated Smart AFCI","antiIslandingProtection":"Yes (IEC 62116 compliant)","topology":"Transformerless","coolingMethod":"Natural Convection","ingressProtection":"IP65","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED Indicators + Wi-Fi / RS485 / iSolarCloud App","nightPowerLossW":"< 1"}', '/uploads/generators/sungrow-power/sungrow-sg10rt-10kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/sungrow-sg10rt-10kw-solar-inverter.pdf'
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
VALUES ('con_mod_sungrow_sg10rt_dc_fuse_1000v_20a_gpv', 'mod_sungrow_sg10rt', 'DC Fuse 1000V 20A gPV', 'SUN-FUSE-20A', 'Bussmann PV-20A10F, Littelfuse SPF020')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg10rt_dc_surge_protection_module_type_ii', 'mod_sungrow_sg10rt', 'DC Surge Protection Module Type II', 'SUN-SPD-DC-T2', 'Phoenix Contact VAL-MS 1000DC, Dehn DG M YPV 1000')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg10rt_ac_surge_protection_module_type_ii', 'mod_sungrow_sg10rt', 'AC Surge Protection Module Type II', 'SUN-SPD-AC-T2', 'Dehnguard DG M TNS 275, Schneider Acti9 iPRD')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg10rt_solar_mc4_evo2_connectors_pair', 'mod_sungrow_sg10rt', 'Solar MC4-Evo2 Connectors Pair', 'SUN-MC4-PAIR', 'Stäubli MC4-Evo 2, Amphenol H4')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_sungrow_sg20rt', 'cat_solar', 'brand_sungrow', 'SG20RT', 'sungrow-sg20rt-20kw-solar-inverter', 'Sungrow Multi-MPPT String Series', 'Active', 'IEC 62109 / BIS IS 16221',
  20, 'kW', '3-Phase 400V', 370, 480, 195,
  21, 45, '{"maxDcInputKw":30,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":180,"mpptVoltageRangeV":"160 - 1000","mpptCount":2,"stringsPerMppt":2,"maxInputCurrentPerMpptA":25,"maxShortCircuitCurrentA":32,"ratedAcPowerKw":20,"maxApparentPowerKva":22,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":31.9,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.5,"euroEfficiencyPercent":98.1,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated Smart AFCI","antiIslandingProtection":"Yes (IEC 62116 compliant)","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP65","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED Indicators + Wi-Fi / RS485 / iSolarCloud App","nightPowerLossW":"< 1"}', '/uploads/generators/sungrow-power/sungrow-sg20rt-20kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/sungrow-sg20rt-20kw-solar-inverter.pdf'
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
VALUES ('con_mod_sungrow_sg20rt_brushless_dc_cooling_fan_assembly', 'mod_sungrow_sg20rt', 'Brushless DC Cooling Fan Assembly', 'SUN-FAN-20K', 'EBM-Papst 4114NHH, Delta AFB1212SHE')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg20rt_dc_fuse_1000v_25a_gpv', 'mod_sungrow_sg20rt', 'DC Fuse 1000V 25A gPV', 'SUN-FUSE-25A', 'Bussmann PV-25A10F, Littelfuse SPF025')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg20rt_dc_surge_protection_module_type_ii', 'mod_sungrow_sg20rt', 'DC Surge Protection Module Type II', 'SUN-SPD-DC-T2', 'Phoenix Contact VAL-MS 1000DC, Dehn DG M YPV 1000')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg20rt_rotary_dc_isolator_switch_32a', 'mod_sungrow_sg20rt', 'Rotary DC Isolator Switch 32A', 'SUN-SW-DC32', 'Santon X-Type, IMO SI32-PEL64R-4')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_sungrow_sg33cx', 'cat_solar', 'brand_sungrow', 'SG33CX', 'sungrow-sg33cx-33kw-commercial-inverter', 'Sungrow Commercial CX Series', 'Active', 'IEC 62109 / IEC 61727 / BIS IS 16221',
  33, 'kW', '3-Phase 400V', 702, 595, 310,
  50, 50, '{"maxDcInputKw":50,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":250,"mpptVoltageRangeV":"200 - 1000","mpptCount":3,"stringsPerMppt":2,"maxInputCurrentPerMpptA":26,"maxShortCircuitCurrentA":40,"ratedAcPowerKw":33,"maxApparentPowerKva":36.3,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":55.3,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.6,"euroEfficiencyPercent":98.2,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated Smart AFCI 2.0","antiIslandingProtection":"Yes (IEC 62116 compliant)","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP66 / C5 Anti-Corrosion","operatingTempRangeC":"-30 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED + Bluetooth / RS485 / EyeM4 Dongle","nightPowerLossW":"< 2"}', '/uploads/generators/sungrow-power/sungrow-sg33cx-33kw-commercial-inverter.svg', 'https://media.machinespecs.in/brochures/sungrow-sg33cx-33kw-commercial-inverter.pdf'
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
VALUES ('con_mod_sungrow_sg33cx_high_cfm_axial_cooling_fan_ip68', 'mod_sungrow_sg33cx', 'High-CFM Axial Cooling Fan IP68', 'SUN-FAN-CX33', 'EBM-Papst 4314NN, Sunon MEC0381V1')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg33cx_dc_cartridge_fuse_1000v_30a_gpv', 'mod_sungrow_sg33cx', 'DC Cartridge Fuse 1000V 30A gPV', 'SUN-FUSE-30A', 'Bussmann PV-30A10F, Mersen HP10M30')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg33cx_dc_spd_type_i_ii_surge_arrester', 'mod_sungrow_sg33cx', 'DC SPD Type I+II Surge Arrester', 'SUN-SPD-T12', 'Dehn DG M YPV 1200, Phoenix VAL-MS 1000DC-PV')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg33cx_heavy_duty_dc_load_switch_50a', 'mod_sungrow_sg33cx', 'Heavy-Duty DC Load Switch 50A', 'SUN-ISOL-50A', 'Kraus & Naimer KG41, Santon X75.16')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_sungrow_sg50cx_p2', 'cat_solar', 'brand_sungrow', 'SG50CX-P2', 'sungrow-sg50cx-p2-50kw-commercial-inverter', 'Sungrow Commercial CX-P2 Series', 'Active', 'IEC 62109 / IEC 61727 / BIS IS 16221',
  50, 'kW', '3-Phase 400V', 645, 733, 275,
  46, 55, '{"maxDcInputKw":75,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":200,"mpptVoltageRangeV":"160 - 1000","mpptCount":4,"stringsPerMppt":2,"maxInputCurrentPerMpptA":30,"maxShortCircuitCurrentA":45,"ratedAcPowerKw":50,"maxApparentPowerKva":55,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":83.6,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.5,"euroEfficiencyPercent":98.1,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type I+II SPD","acSurgeProtection":"Type I+II SPD","afciArcFaultProtection":"Integrated Smart AFCI 2.0 (200m distance)","antiIslandingProtection":"Yes (IEC 62116 compliant)","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP66 / C5 Anti-Corrosion","operatingTempRangeC":"-30 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED + Bluetooth / RS485 / EyeM4 Dongle","nightPowerLossW":"< 2"}', '/uploads/generators/sungrow-power/sungrow-sg50cx-p2-50kw-commercial-inverter.svg', 'https://media.machinespecs.in/brochures/sungrow-sg50cx-p2-50kw-commercial-inverter.pdf'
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
VALUES ('con_mod_sungrow_sg50cx_p2_high_cfm_axial_cooling_fan_ip68', 'mod_sungrow_sg50cx_p2', 'High-CFM Axial Cooling Fan IP68', 'SUN-FAN-CX50', 'EBM-Papst 4314NN, Sunon MEC0381V1')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg50cx_p2_dc_cartridge_fuse_1100v_30a_gpv', 'mod_sungrow_sg50cx_p2', 'DC Cartridge Fuse 1100V 30A gPV', 'SUN-FUSE-30A', 'Bussmann PV-30A10F, Mersen HP10M30')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg50cx_p2_dc_spd_type_i_ii_surge_arrester', 'mod_sungrow_sg50cx_p2', 'DC SPD Type I+II Surge Arrester', 'SUN-SPD-T12', 'Dehn DG M YPV 1200, Phoenix VAL-MS 1000DC-PV')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg50cx_p2_heavy_duty_dc_load_switch_63a', 'mod_sungrow_sg50cx_p2', 'Heavy-Duty DC Load Switch 63A', 'SUN-ISOL-63A', 'Kraus & Naimer KG64, Santon X75.25')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_sungrow_sg110cx', 'cat_solar', 'brand_sungrow', 'SG110CX', 'sungrow-sg110cx-110kw-commercial-inverter', 'Sungrow Multi-MPPT Premium C&I', 'Active', 'IEC 62109 / IEC 61727 / BIS IS 16221',
  110, 'kW', '3-Phase 400V', 1051, 660, 363,
  85, 65, '{"maxDcInputKw":165,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":250,"mpptVoltageRangeV":"200 - 1000","mpptCount":9,"stringsPerMppt":2,"maxInputCurrentPerMpptA":26,"maxShortCircuitCurrentA":40,"ratedAcPowerKw":110,"maxApparentPowerKva":121,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":174.5,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.7,"euroEfficiencyPercent":98.4,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type I+II SPD","acSurgeProtection":"Type I+II SPD","afciArcFaultProtection":"Integrated Smart AFCI","antiIslandingProtection":"Yes (IEC 62116 compliant)","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP66 / C5 Anti-Corrosion","operatingTempRangeC":"-30 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED + Bluetooth App / RS485 / Ethernet","nightPowerLossW":"< 3"}', '/uploads/generators/sungrow-power/sungrow-sg110cx-110kw-commercial-inverter.svg', 'https://media.machinespecs.in/brochures/sungrow-sg110cx-110kw-commercial-inverter.pdf'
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
VALUES ('con_mod_sungrow_sg110cx_dual_ip68_smart_fan_module', 'mod_sungrow_sg110cx', 'Dual IP68 Smart Fan Module', 'SUN-FAN-CX110', 'EBM-Papst 4114N/2H8P, Delta THB1548AE')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg110cx_dc_fuse_1100v_30a_gpv__pack_of_18_', 'mod_sungrow_sg110cx', 'DC Fuse 1100V 30A gPV (Pack of 18)', 'SUN-FUSE-110K', 'Bussmann PV-30A10F, Littelfuse SPF030')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg110cx_dc_spd_type_i_ii_replacement_plug', 'mod_sungrow_sg110cx', 'DC SPD Type I+II Replacement Plug', 'SUN-SPD-110CX', 'Dehn DG M YPV SCI 1000 FM')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg110cx_ac_terminal_lug_set_120_150mm_', 'mod_sungrow_sg110cx', 'AC Terminal Lug Set 120-150mm²', 'SUN-LUG-AC110', 'Klauke 7SG150, Dowells CUS-150')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_sungrow_sg350hx', 'cat_solar', 'brand_sungrow', 'SG350HX', 'sungrow-sg350hx-320kw-utility-inverter', 'Sungrow 1500V Utility String Series', 'Active', 'IEC 62109 / IEC 61727 / CEA Grid Code India',
  320, 'kW', '3-Phase 800V', 1136, 870, 361,
  116, 68, '{"maxDcInputKw":480,"maxDcVoltageV":1500,"nominalDcVoltageV":1080,"startVoltageV":550,"mpptVoltageRangeV":"500 - 1500","mpptCount":16,"stringsPerMppt":2,"maxInputCurrentPerMpptA":30,"maxShortCircuitCurrentA":50,"ratedAcPowerKw":320,"maxApparentPowerKva":352,"ratedGridVoltageV":"3/PE, 800V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":254.1,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":99,"euroEfficiencyPercent":98.8,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type I+II SPD","acSurgeProtection":"Type I+II SPD","afciArcFaultProtection":"Integrated Smart AFCI (Utility grade)","antiIslandingProtection":"Yes (IEC 62116 compliant)","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP66 / C5 Anti-Corrosion","operatingTempRangeC":"-30 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED + Bluetooth / PLC / RS485 / Fiber Optic","nightPowerLossW":"< 5"}', '/uploads/generators/sungrow-power/sungrow-sg350hx-320kw-utility-inverter.svg', 'https://media.machinespecs.in/brochures/sungrow-sg350hx-320kw-utility-inverter.pdf'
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
VALUES ('con_mod_sungrow_sg350hx_1500v_industrial_cooling_blower_set', 'mod_sungrow_sg350hx', '1500V Industrial Cooling Blower Set', 'SUN-BLOWER-350HX', 'EBM-Papst R2E225-RA92-09, Ziehl-Abegg RH28M')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg350hx_1500v_dc_fuse_32a_gpv__10x85mm_', 'mod_sungrow_sg350hx', '1500V DC Fuse 32A gPV (10x85mm)', 'SUN-FUSE-1500V', 'Bussmann PV-32A10F-15XL, Mersen HP15M32')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg350hx_1500v_dc_spd_type_i_ii_cartridge', 'mod_sungrow_sg350hx', '1500V DC SPD Type I+II Cartridge', 'SUN-SPD-1500V', 'Dehn DG M YPV 1500 FM, Phoenix VAL-MS-PV-1500DC')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_sungrow_sg350hx_optical_fiber_communication_transceiver', 'mod_sungrow_sg350hx', 'Optical Fiber Communication Transceiver', 'SUN-OPTIC-TRX', 'Moxa SFP-1GLXLC, Cisco GLC-LH-SMD')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_growatt_min5000', 'cat_solar', 'brand_growatt', 'MIN 5000TL-X', 'growatt-min-5000tl-x-5kw-solar-inverter', 'Growatt MIN Single-Phase Series', 'Active', 'IEC 62109 / BIS IS 16221',
  5, 'kW', '1-Phase 230V', 375, 350, 160,
  10.8, 25, '{"maxDcInputKw":7,"maxDcVoltageV":550,"nominalDcVoltageV":360,"startVoltageV":100,"mpptVoltageRangeV":"80 - 500","mpptCount":2,"stringsPerMppt":1,"maxInputCurrentPerMpptA":13.5,"maxShortCircuitCurrentA":16.9,"ratedAcPowerKw":5,"maxApparentPowerKva":5,"ratedGridVoltageV":"L/N/PE, 230V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":22.7,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.4,"euroEfficiencyPercent":97.5,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type III SPD","afciArcFaultProtection":"Optional / Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Natural Convection","ingressProtection":"IP65","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"OLED + Touch Button / Wi-Fi-X / USB","nightPowerLossW":"< 1"}', '/uploads/generators/growatt-solar/growatt-min-5000tl-x-5kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/growatt-min-5000tl-x-5kw-solar-inverter.pdf'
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
VALUES ('con_mod_growatt_min5000_dc_fuse_600v_15a_gpv', 'mod_growatt_min5000', 'DC Fuse 600V 15A gPV', 'GRO-FUSE-15A', 'Bussmann PV-15A10F, Littelfuse KLKD015')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_min5000_dc_spd_type_ii_cartridge', 'mod_growatt_min5000', 'DC SPD Type II Cartridge', 'GRO-SPD-DC600', 'Dehn DG M YPV 600, Citel DS50VGPVS-600')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_min5000_growatt_shinewifi_x_usb_dongle', 'mod_growatt_min5000', 'Growatt ShineWiFi-X USB Dongle', 'SHINE-WIFI-X', 'Growatt Shine4G-X, ShineLAN-X')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_min5000_mc4_connectors_pair_4_6mm_', 'mod_growatt_min5000', 'MC4 Connectors Pair 4-6mm²', 'GRO-MC4-SET', 'Stäubli MC4, Phoenix Sunclix')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_growatt_mod10k', 'cat_solar', 'brand_growatt', 'MOD 10KTL3-X', 'growatt-mod-10ktl3-x-10kw-solar-inverter', 'Growatt MOD Commercial Series', 'Active', 'IEC 62109 / BIS IS 16221',
  10, 'kW', '3-Phase 400V', 425, 387, 178,
  14, 35, '{"maxDcInputKw":15,"maxDcVoltageV":1100,"nominalDcVoltageV":580,"startVoltageV":160,"mpptVoltageRangeV":"140 - 1000","mpptCount":2,"stringsPerMppt":1,"maxInputCurrentPerMpptA":13,"maxShortCircuitCurrentA":16,"ratedAcPowerKw":10,"maxApparentPowerKva":11,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":16.7,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.6,"euroEfficiencyPercent":98.1,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Natural Convection","ingressProtection":"IP66","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"OLED + Touch / Wi-Fi-X / 4G-X / RS485","nightPowerLossW":"< 1"}', '/uploads/generators/growatt-solar/growatt-mod-10ktl3-x-10kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/growatt-mod-10ktl3-x-10kw-solar-inverter.pdf'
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
VALUES ('con_mod_growatt_mod10k_dc_fuse_1000v_20a_gpv', 'mod_growatt_mod10k', 'DC Fuse 1000V 20A gPV', 'GRO-FUSE-20A', 'Bussmann PV-20A10F, Littelfuse SPF020')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_mod10k_dc_surge_protection_type_ii', 'mod_growatt_mod10k', 'DC Surge Protection Type II', 'GRO-SPD-DC1000', 'Phoenix Contact VAL-MS 1000DC, Dehn DG M YPV 1000')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_mod10k_ac_surge_protection_type_ii', 'mod_growatt_mod10k', 'AC Surge Protection Type II', 'GRO-SPD-AC275', 'Dehnguard DG M TNS 275')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_mod10k_growatt_shine4g_x_communication_dongle', 'mod_growatt_mod10k', 'Growatt Shine4G-X Communication Dongle', 'SHINE-4G-X', 'Growatt ShineWiFi-X')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_growatt_mid20k', 'cat_solar', 'brand_growatt', 'MID 20KTL3-X', 'growatt-mid-20ktl3-x-20kw-solar-inverter', 'Growatt MID Commercial Series', 'Active', 'IEC 62109 / BIS IS 16221',
  20, 'kW', '3-Phase 400V', 580, 435, 230,
  20.5, 40, '{"maxDcInputKw":30,"maxDcVoltageV":1100,"nominalDcVoltageV":580,"startVoltageV":200,"mpptVoltageRangeV":"160 - 1000","mpptCount":2,"stringsPerMppt":2,"maxInputCurrentPerMpptA":26,"maxShortCircuitCurrentA":32,"ratedAcPowerKw":20,"maxApparentPowerKva":22,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":33.3,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.7,"euroEfficiencyPercent":98.2,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP66","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"OLED + Touch Button / Wi-Fi / 4G / RS485","nightPowerLossW":"< 1"}', '/uploads/generators/growatt-solar/growatt-mid-20ktl3-x-20kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/growatt-mid-20ktl3-x-20kw-solar-inverter.pdf'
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
VALUES ('con_mod_growatt_mid20k_internal_cooling_fan_dc_24v', 'mod_growatt_mid20k', 'Internal Cooling Fan DC 24V', 'GRO-FAN-20K', 'Delta AFB0924VH, Sunon EEC0252B1')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_mid20k_dc_fuse_1000v_25a_gpv', 'mod_growatt_mid20k', 'DC Fuse 1000V 25A gPV', 'GRO-FUSE-25A', 'Bussmann PV-25A10F, Littelfuse SPF025')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_mid20k_dc_surge_protection_type_ii_plug', 'mod_growatt_mid20k', 'DC Surge Protection Type II Plug', 'GRO-SPD-DC1000', 'Dehn DG M YPV 1000, Phoenix VAL-MS 1000DC')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_mid20k_rotary_dc_disconnect_switch_32a', 'mod_growatt_mid20k', 'Rotary DC Disconnect Switch 32A', 'GRO-ISOL-32A', 'Santon X-Type, IMO SI32-PEL64R-4')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_growatt_mid30k', 'cat_solar', 'brand_growatt', 'MID 30KTL3-X', 'growatt-mid-30ktl3-x-30kw-solar-inverter', 'Growatt MID Commercial Series', 'Active', 'IEC 62109 / BIS IS 16221',
  30, 'kW', '3-Phase 400V', 580, 435, 230,
  29.5, 45, '{"maxDcInputKw":45,"maxDcVoltageV":1100,"nominalDcVoltageV":580,"startVoltageV":200,"mpptVoltageRangeV":"160 - 1000","mpptCount":3,"stringsPerMppt":2,"maxInputCurrentPerMpptA":26,"maxShortCircuitCurrentA":32,"ratedAcPowerKw":30,"maxApparentPowerKva":33.3,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":50.5,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.8,"euroEfficiencyPercent":98.5,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP66","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"OLED + Touch Button / Wi-Fi / 4G / RS485","nightPowerLossW":"< 1"}', '/uploads/generators/growatt-solar/growatt-mid-30ktl3-x-30kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/growatt-mid-30ktl3-x-30kw-solar-inverter.pdf'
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
VALUES ('con_mod_growatt_mid30k_internal_cooling_fan_dc_24v__pack_of_2_', 'mod_growatt_mid30k', 'Internal Cooling Fan DC 24V (Pack of 2)', 'GRO-FAN-30K', 'Delta AFB0924VH, EBM-Papst 4114NHH')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_mid30k_dc_fuse_1000v_30a_gpv', 'mod_growatt_mid30k', 'DC Fuse 1000V 30A gPV', 'GRO-FUSE-30A', 'Bussmann PV-30A10F, Littelfuse SPF030')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_mid30k_dc_spd_type_ii_surge_arrester', 'mod_growatt_mid30k', 'DC SPD Type II Surge Arrester', 'GRO-SPD-DC1000', 'Dehn DG M YPV 1000, Phoenix VAL-MS 1000DC')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_mid30k_mc4_evo2_solar_connector_pairs', 'mod_growatt_mid30k', 'MC4-Evo2 Solar Connector Pairs', 'GRO-MC4-SET6', 'Stäubli MC4-Evo 2')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_growatt_mac50k', 'cat_solar', 'brand_growatt', 'MAC 50KTL3-X LV', 'growatt-mac-50ktl3-x-lv-50kw-commercial-inverter', 'Growatt MAC Commercial Series', 'Active', 'IEC 62109 / IEC 61727 / BIS IS 16221',
  50, 'kW', '3-Phase 400V', 680, 500, 290,
  52, 55, '{"maxDcInputKw":75,"maxDcVoltageV":1100,"nominalDcVoltageV":580,"startVoltageV":250,"mpptVoltageRangeV":"200 - 1000","mpptCount":3,"stringsPerMppt":3,"maxInputCurrentPerMpptA":39,"maxShortCircuitCurrentA":48,"ratedAcPowerKw":50,"maxApparentPowerKva":55.5,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":80.5,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.8,"euroEfficiencyPercent":98.5,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP65","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"OLED + Touch / USB / Wi-Fi / 4G / RS485","nightPowerLossW":"< 2"}', '/uploads/generators/growatt-solar/growatt-mac-50ktl3-x-lv-50kw-commercial-inverter.svg', 'https://media.machinespecs.in/brochures/growatt-mac-50ktl3-x-lv-50kw-commercial-inverter.pdf'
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
VALUES ('con_mod_growatt_mac50k_external_cooling_fan_assembly_ip68', 'mod_growatt_mac50k', 'External Cooling Fan Assembly IP68', 'GRO-FAN-MAC50', 'EBM-Papst 4314NN, Sunon MEC0381V1')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_mac50k_dc_fuse_1000v_30a_gpv__pack_of_9_', 'mod_growatt_mac50k', 'DC Fuse 1000V 30A gPV (Pack of 9)', 'GRO-FUSE-30A', 'Bussmann PV-30A10F, Mersen HP10M30')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_mac50k_dc_surge_protection_type_ii_plug', 'mod_growatt_mac50k', 'DC Surge Protection Type II Plug', 'GRO-SPD-DC1000', 'Dehn DG M YPV 1000')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_mac50k_growatt_shinemaster_multi_inverter_datalogger', 'mod_growatt_mac50k', 'Growatt Shinemaster Multi-Inverter Datalogger', 'SHINEMASTER-4G', 'Growatt Shinemaster')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_growatt_max80k', 'cat_solar', 'brand_growatt', 'MAX 80KTL3-X LV', 'growatt-max-80ktl3-x-lv-80kw-commercial-inverter', 'Growatt MAX Heavy Commercial Series', 'Active', 'IEC 62109 / IEC 61727 / BIS IS 16221',
  80, 'kW', '3-Phase 400V', 970, 640, 345,
  84, 60, '{"maxDcInputKw":120,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":250,"mpptVoltageRangeV":"200 - 1000","mpptCount":6,"stringsPerMppt":2,"maxInputCurrentPerMpptA":32,"maxShortCircuitCurrentA":40,"ratedAcPowerKw":80,"maxApparentPowerKva":88.8,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":128.8,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.8,"euroEfficiencyPercent":98.5,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP66","operatingTempRangeC":"-30 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"OLED + Touch / RS485 / USB / Wi-Fi / GPRS","nightPowerLossW":"< 2"}', '/uploads/generators/growatt-solar/growatt-max-80ktl3-x-lv-80kw-commercial-inverter.svg', 'https://media.machinespecs.in/brochures/growatt-max-80ktl3-x-lv-80kw-commercial-inverter.pdf'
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
VALUES ('con_mod_growatt_max80k_dual_ip68_heavy_cooling_fan_assembly', 'mod_growatt_max80k', 'Dual IP68 Heavy Cooling Fan Assembly', 'GRO-FAN-MAX80', 'EBM-Papst 4114N/2H8P, Delta THB1548AE')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_max80k_dc_fuse_1100v_30a_gpv__pack_of_12_', 'mod_growatt_max80k', 'DC Fuse 1100V 30A gPV (Pack of 12)', 'GRO-FUSE-30A', 'Bussmann PV-30A10F, Littelfuse SPF030')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_max80k_dc_spd_type_ii_replacement_module', 'mod_growatt_max80k', 'DC SPD Type II Replacement Module', 'GRO-SPD-MAX', 'Dehn DG M YPV SCI 1000 FM')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_max80k_ac_terminal_compression_lugs_120mm_', 'mod_growatt_max80k', 'AC Terminal Compression Lugs 120mm²', 'GRO-LUG-AC120', 'Klauke 7SG120, Dowells CUS-120')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_growatt_max125k', 'cat_solar', 'brand_growatt', 'MAX 125KTL3-X LV', 'growatt-max-125ktl3-x-lv-125kw-commercial-inverter', 'Growatt MAX Heavy Commercial Series', 'Active', 'IEC 62109 / IEC 61727 / BIS IS 16221',
  125, 'kW', '3-Phase 400V', 970, 640, 345,
  85, 65, '{"maxDcInputKw":187.5,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":250,"mpptVoltageRangeV":"200 - 1000","mpptCount":10,"stringsPerMppt":2,"maxInputCurrentPerMpptA":32,"maxShortCircuitCurrentA":40,"ratedAcPowerKw":125,"maxApparentPowerKva":138.8,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":201.2,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.7,"euroEfficiencyPercent":98.4,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated Smart AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP66","operatingTempRangeC":"-30 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"OLED + Touch / RS485 / USB / Wi-Fi / GPRS","nightPowerLossW":"< 3"}', '/uploads/generators/growatt-solar/growatt-max-125ktl3-x-lv-125kw-commercial-inverter.svg', 'https://media.machinespecs.in/brochures/growatt-max-125ktl3-x-lv-125kw-commercial-inverter.pdf'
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
VALUES ('con_mod_growatt_max125k_dual_ip68_heavy_cooling_fan_assembly', 'mod_growatt_max125k', 'Dual IP68 Heavy Cooling Fan Assembly', 'GRO-FAN-MAX125', 'EBM-Papst 4114N/2H8P, Delta THB1548AE')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_max125k_dc_fuse_1100v_30a_gpv__pack_of_20_', 'mod_growatt_max125k', 'DC Fuse 1100V 30A gPV (Pack of 20)', 'GRO-FUSE-30A', 'Bussmann PV-30A10F, Littelfuse SPF030')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_max125k_dc_spd_type_ii_replacement_module', 'mod_growatt_max125k', 'DC SPD Type II Replacement Module', 'GRO-SPD-MAX', 'Dehn DG M YPV SCI 1000 FM')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_growatt_max125k_ac_terminal_compression_lugs_185mm_', 'mod_growatt_max125k', 'AC Terminal Compression Lugs 185mm²', 'GRO-LUG-AC185', 'Klauke 7SG185, Dowells CUS-185')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_huawei_sun2000_5ktl', 'cat_solar', 'brand_huawei_solar', 'SUN2000-5KTL-M1', 'huawei-sun2000-5ktl-m1-5kw-solar-inverter', 'Huawei SUN2000 Smart String Series', 'Active', 'IEC 62109 / BIS IS 16221',
  5, 'kW', '3-Phase 400V', 525, 470, 166,
  17, 29, '{"maxDcInputKw":7.5,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":200,"mpptVoltageRangeV":"140 - 980","mpptCount":2,"stringsPerMppt":1,"maxInputCurrentPerMpptA":13.5,"maxShortCircuitCurrentA":19.5,"ratedAcPowerKw":5,"maxApparentPowerKva":5.5,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":8.5,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.4,"euroEfficiencyPercent":97.5,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"AI-Powered AFCI (0.5s rapid shutdown)","antiIslandingProtection":"Yes (IEC 62116 compliant)","topology":"Transformerless","coolingMethod":"Natural Convection","ingressProtection":"IP65","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED Indicators + WLAN / Fast Ethernet / 4G (Smart Dongle)","nightPowerLossW":"< 5.5"}', '/uploads/generators/huawei-fusionsolar/huawei-sun2000-5ktl-m1-5kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/huawei-sun2000-5ktl-m1-5kw-solar-inverter.pdf'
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
VALUES ('con_mod_huawei_sun2000_5ktl_huawei_smart_dongle_wlan_fe', 'mod_huawei_sun2000_5ktl', 'Huawei Smart Dongle-WLAN-FE', 'SDongleA-05', 'Huawei Smart Dongle-4G')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_5ktl_dc_fuse_1000v_15a_gpv', 'mod_huawei_sun2000_5ktl', 'DC Fuse 1000V 15A gPV', 'HUA-FUSE-15A', 'Bussmann PV-15A10F, Littelfuse SPF015')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_5ktl_dc_surge_protection_type_ii_module', 'mod_huawei_sun2000_5ktl', 'DC Surge Protection Type II Module', 'HUA-SPD-DC1000', 'Dehn DG M YPV 1000, Phoenix VAL-MS 1000DC')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_5ktl_st_ubli_mc4_solar_connectors_pair', 'mod_huawei_sun2000_5ktl', 'Stäubli MC4 Solar Connectors Pair', 'HUA-MC4-PAIR', 'Stäubli MC4-Evo 2')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_huawei_sun2000_10ktl', 'cat_solar', 'brand_huawei_solar', 'SUN2000-10KTL-M1', 'huawei-sun2000-10ktl-m1-10kw-solar-inverter', 'Huawei SUN2000 Smart String Series', 'Active', 'IEC 62109 / BIS IS 16221',
  10, 'kW', '3-Phase 400V', 525, 470, 166,
  17, 29, '{"maxDcInputKw":15,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":200,"mpptVoltageRangeV":"140 - 980","mpptCount":2,"stringsPerMppt":1,"maxInputCurrentPerMpptA":13.5,"maxShortCircuitCurrentA":19.5,"ratedAcPowerKw":10,"maxApparentPowerKva":11,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":16.9,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.6,"euroEfficiencyPercent":98.1,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"AI-Powered AFCI (0.5s rapid shutdown)","antiIslandingProtection":"Yes (IEC 62116 compliant)","topology":"Transformerless","coolingMethod":"Natural Convection","ingressProtection":"IP65","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED Indicators + WLAN / Fast Ethernet / 4G (Smart Dongle)","nightPowerLossW":"< 5.5"}', '/uploads/generators/huawei-fusionsolar/huawei-sun2000-10ktl-m1-10kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/huawei-sun2000-10ktl-m1-10kw-solar-inverter.pdf'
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
VALUES ('con_mod_huawei_sun2000_10ktl_huawei_smart_dongle_4g', 'mod_huawei_sun2000_10ktl', 'Huawei Smart Dongle-4G', 'SDongleA-03-EU', 'Huawei Smart Dongle-WLAN-FE')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_10ktl_dc_fuse_1000v_20a_gpv', 'mod_huawei_sun2000_10ktl', 'DC Fuse 1000V 20A gPV', 'HUA-FUSE-20A', 'Bussmann PV-20A10F, Littelfuse SPF020')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_10ktl_dc_surge_protection_type_ii_module', 'mod_huawei_sun2000_10ktl', 'DC Surge Protection Type II Module', 'HUA-SPD-DC1000', 'Dehn DG M YPV 1000, Phoenix VAL-MS 1000DC')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_10ktl_st_ubli_mc4_solar_connectors_pair', 'mod_huawei_sun2000_10ktl', 'Stäubli MC4 Solar Connectors Pair', 'HUA-MC4-PAIR', 'Stäubli MC4-Evo 2')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_huawei_sun2000_20ktl', 'cat_solar', 'brand_huawei_solar', 'SUN2000-20KTL-M2', 'huawei-sun2000-20ktl-m2-20kw-solar-inverter', 'Huawei SUN2000 Smart String Series', 'Active', 'IEC 62109 / BIS IS 16221',
  20, 'kW', '3-Phase 400V', 525, 470, 262,
  25, 33, '{"maxDcInputKw":30,"maxDcVoltageV":1080,"nominalDcVoltageV":600,"startVoltageV":200,"mpptVoltageRangeV":"160 - 950","mpptCount":2,"stringsPerMppt":2,"maxInputCurrentPerMpptA":22,"maxShortCircuitCurrentA":30,"ratedAcPowerKw":20,"maxApparentPowerKva":22,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":33.5,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.65,"euroEfficiencyPercent":98.3,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"AI-Powered AFCI (Smart I-V Curve Diagnosis)","antiIslandingProtection":"Yes (IEC 62116 compliant)","topology":"Transformerless","coolingMethod":"Natural Convection","ingressProtection":"IP65","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED + WLAN / RS485 / Smart Dongle","nightPowerLossW":"< 5.5"}', '/uploads/generators/huawei-fusionsolar/huawei-sun2000-20ktl-m2-20kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/huawei-sun2000-20ktl-m2-20kw-solar-inverter.pdf'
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
VALUES ('con_mod_huawei_sun2000_20ktl_huawei_smart_dongle_4g', 'mod_huawei_sun2000_20ktl', 'Huawei Smart Dongle-4G', 'SDongleA-03-EU', 'Huawei Smart Dongle-WLAN-FE')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_20ktl_dc_fuse_1000v_25a_gpv', 'mod_huawei_sun2000_20ktl', 'DC Fuse 1000V 25A gPV', 'HUA-FUSE-25A', 'Bussmann PV-25A10F, Littelfuse SPF025')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_20ktl_dc_surge_protection_type_ii_module', 'mod_huawei_sun2000_20ktl', 'DC Surge Protection Type II Module', 'HUA-SPD-DC1000', 'Dehn DG M YPV 1000')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_20ktl_amphenol_helios_h4_connectors', 'mod_huawei_sun2000_20ktl', 'Amphenol Helios H4 Connectors', 'HUA-H4-PAIR', 'Stäubli MC4-Evo 2')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_huawei_sun2000_30ktl', 'cat_solar', 'brand_huawei_solar', 'SUN2000-30KTL-M3', 'huawei-sun2000-30ktl-m3-30kw-commercial-inverter', 'Huawei Commercial M3 Series', 'Active', 'IEC 62109 / IEC 61727 / BIS IS 16221',
  30, 'kW', '3-Phase 400V', 640, 530, 270,
  43, 46, '{"maxDcInputKw":45,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":200,"mpptVoltageRangeV":"200 - 1000","mpptCount":4,"stringsPerMppt":2,"maxInputCurrentPerMpptA":26,"maxShortCircuitCurrentA":40,"ratedAcPowerKw":30,"maxApparentPowerKva":33,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":47.9,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.7,"euroEfficiencyPercent":98.4,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"AI-Powered AFCI (Smart I-V Curve 4.0)","antiIslandingProtection":"Yes (IEC 62116 compliant)","topology":"Transformerless","coolingMethod":"Natural Convection","ingressProtection":"IP66","operatingTempRangeC":"-30 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED + WLAN / RS485 / 4G Smart Dongle / MBUS","nightPowerLossW":"< 5.5"}', '/uploads/generators/huawei-fusionsolar/huawei-sun2000-30ktl-m3-30kw-commercial-inverter.svg', 'https://media.machinespecs.in/brochures/huawei-sun2000-30ktl-m3-30kw-commercial-inverter.pdf'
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
VALUES ('con_mod_huawei_sun2000_30ktl_huawei_smart_dongle_4g___mbus_gateway', 'mod_huawei_sun2000_30ktl', 'Huawei Smart Dongle-4G / MBUS Gateway', 'SDongleA-03-EU', 'Huawei SmartLogger 3000A')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_30ktl_dc_fuse_1100v_30a_gpv__pack_of_8_', 'mod_huawei_sun2000_30ktl', 'DC Fuse 1100V 30A gPV (Pack of 8)', 'HUA-FUSE-30A', 'Bussmann PV-30A10F, Littelfuse SPF030')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_30ktl_dc_surge_protection_type_ii_module', 'mod_huawei_sun2000_30ktl', 'DC Surge Protection Type II Module', 'HUA-SPD-DC1100', 'Dehn DG M YPV 1200 FM')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_30ktl_mc4_evo2_solar_connector_pairs', 'mod_huawei_sun2000_30ktl', 'MC4-Evo2 Solar Connector Pairs', 'HUA-MC4-EVO2', 'Stäubli MC4-Evo 2')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_huawei_sun2000_50ktl', 'cat_solar', 'brand_huawei_solar', 'SUN2000-50KTL-M3', 'huawei-sun2000-50ktl-m3-50kw-commercial-inverter', 'Huawei Commercial M3 Series', 'Active', 'IEC 62109 / IEC 61727 / BIS IS 16221',
  50, 'kW', '3-Phase 400V', 640, 530, 270,
  49, 46, '{"maxDcInputKw":75,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":200,"mpptVoltageRangeV":"200 - 1000","mpptCount":4,"stringsPerMppt":2,"maxInputCurrentPerMpptA":30,"maxShortCircuitCurrentA":40,"ratedAcPowerKw":50,"maxApparentPowerKva":55,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":79.7,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.5,"euroEfficiencyPercent":98,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"AI-Powered AFCI (Smart I-V Curve 4.0)","antiIslandingProtection":"Yes (IEC 62116 compliant)","topology":"Transformerless","coolingMethod":"Natural Convection","ingressProtection":"IP66","operatingTempRangeC":"-30 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED + WLAN / RS485 / 4G Smart Dongle / MBUS","nightPowerLossW":"< 5.5"}', '/uploads/generators/huawei-fusionsolar/huawei-sun2000-50ktl-m3-50kw-commercial-inverter.svg', 'https://media.machinespecs.in/brochures/huawei-sun2000-50ktl-m3-50kw-commercial-inverter.pdf'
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
VALUES ('con_mod_huawei_sun2000_50ktl_huawei_smartlogger_3000a_commercial_data_hub', 'mod_huawei_sun2000_50ktl', 'Huawei SmartLogger 3000A Commercial Data Hub', 'SmartLogger3000A', 'Huawei Smart Dongle-4G')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_50ktl_dc_fuse_1100v_30a_gpv__pack_of_8_', 'mod_huawei_sun2000_50ktl', 'DC Fuse 1100V 30A gPV (Pack of 8)', 'HUA-FUSE-30A', 'Bussmann PV-30A10F, Littelfuse SPF030')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_50ktl_dc_spd_type_ii_module_plug', 'mod_huawei_sun2000_50ktl', 'DC SPD Type II Module Plug', 'HUA-SPD-DC1100', 'Dehn DG M YPV 1200 FM')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_50ktl_heavy_duty_ac_compression_terminals_70mm_', 'mod_huawei_sun2000_50ktl', 'Heavy-Duty AC Compression Terminals 70mm²', 'HUA-LUG-AC70', 'Klauke 7SG70, Dowells CUS-70')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_huawei_sun2000_100ktl', 'cat_solar', 'brand_huawei_solar', 'SUN2000-100KTL-M2', 'huawei-sun2000-100ktl-m2-100kw-smart-string-inverter', 'Huawei Smart String C&I Series', 'Active', 'IEC 62109 / IEC 61727 / BIS IS 16221',
  100, 'kW', '3-Phase 400V', 1035, 700, 365,
  90, 60, '{"maxDcInputKw":150,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":200,"mpptVoltageRangeV":"200 - 1000","mpptCount":10,"stringsPerMppt":2,"maxInputCurrentPerMpptA":26,"maxShortCircuitCurrentA":40,"ratedAcPowerKw":100,"maxApparentPowerKva":110,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":160.4,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.8,"euroEfficiencyPercent":98.6,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"AI-Powered AFCI (Smart I-V Curve 4.0)","antiIslandingProtection":"Yes (IEC 62116 compliant)","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP66","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED + WLAN / RS485 / SmartLogger / MBUS","nightPowerLossW":"< 3.5"}', '/uploads/generators/huawei-fusionsolar/huawei-sun2000-100ktl-m2-100kw-smart-string-inverter.svg', 'https://media.machinespecs.in/brochures/huawei-sun2000-100ktl-m2-100kw-smart-string-inverter.pdf'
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
VALUES ('con_mod_huawei_sun2000_100ktl_dual_ip68_smart_fan_module', 'mod_huawei_sun2000_100ktl', 'Dual IP68 Smart Fan Module', 'HUA-FAN-100K', 'EBM-Papst 4114N/2H8P, Delta THB1548AE')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_100ktl_dc_fuse_1100v_30a_gpv__pack_of_20_', 'mod_huawei_sun2000_100ktl', 'DC Fuse 1100V 30A gPV (Pack of 20)', 'HUA-FUSE-30A', 'Bussmann PV-30A10F, Littelfuse SPF030')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_100ktl_dc_spd_type_ii_replacement_module', 'mod_huawei_sun2000_100ktl', 'DC SPD Type II Replacement Module', 'HUA-SPD-100K', 'Dehn DG M YPV SCI 1000 FM')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_100ktl_ac_terminal_compression_lugs_150mm_', 'mod_huawei_sun2000_100ktl', 'AC Terminal Compression Lugs 150mm²', 'HUA-LUG-AC150', 'Klauke 7SG150, Dowells CUS-150')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_huawei_sun2000_330ktl', 'cat_solar', 'brand_huawei_solar', 'SUN2000-330KTL-H1', 'huawei-sun2000-330ktl-h1-330kw-utility-inverter', 'Huawei 1500V Utility Smart String Series', 'Active', 'IEC 62109 / IEC 61727 / CEA Grid Code India',
  330, 'kW', '3-Phase 800V', 1048, 732, 395,
  112, 68, '{"maxDcInputKw":495,"maxDcVoltageV":1500,"nominalDcVoltageV":1080,"startVoltageV":550,"mpptVoltageRangeV":"500 - 1500","mpptCount":6,"stringsPerMppt":4,"maxInputCurrentPerMpptA":65,"maxShortCircuitCurrentA":115,"ratedAcPowerKw":330,"maxApparentPowerKva":330,"ratedGridVoltageV":"3/PE, 800V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":238.2,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":99,"euroEfficiencyPercent":98.8,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type I+II SPD","acSurgeProtection":"Type I+II SPD","afciArcFaultProtection":"AI-Powered AFCI (Smart String-Level Disconnect SS-LD)","antiIslandingProtection":"Yes (IEC 62116 compliant)","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP66 / C5 Anti-Corrosion","operatingTempRangeC":"-30 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED + WLAN / RS485 / MBUS (PLC) / SmartLogger","nightPowerLossW":"< 5.0"}', '/uploads/generators/huawei-fusionsolar/huawei-sun2000-330ktl-h1-330kw-utility-inverter.svg', 'https://media.machinespecs.in/brochures/huawei-sun2000-330ktl-h1-330kw-utility-inverter.pdf'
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
VALUES ('con_mod_huawei_sun2000_330ktl_1500v_smart_cooling_blower_assembly', 'mod_huawei_sun2000_330ktl', '1500V Smart Cooling Blower Assembly', 'HUA-BLOWER-330K', 'EBM-Papst R2E225-RA92-09, Ziehl-Abegg RH28M')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_330ktl_1500v_dc_fuse_32a_gpv__10x85mm_', 'mod_huawei_sun2000_330ktl', '1500V DC Fuse 32A gPV (10x85mm)', 'HUA-FUSE-1500V', 'Bussmann PV-32A10F-15XL, Mersen HP15M32')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_330ktl_1500v_dc_spd_type_i_ii_cartridge', 'mod_huawei_sun2000_330ktl', '1500V DC SPD Type I+II Cartridge', 'HUA-SPD-1500V', 'Dehn DG M YPV 1500 FM, Phoenix VAL-MS-PV-1500DC')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_huawei_sun2000_330ktl_mbus_high_voltage_plc_filter_module', 'mod_huawei_sun2000_330ktl', 'MBUS High-Voltage PLC Filter Module', 'HUA-MBUS-FILTER', 'Huawei MBUS Transceiver')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_solis_1p5k', 'cat_solar', 'brand_solis', 'Solis-1P5K-4G', 'solis-1p5k-4g-5kw-solar-inverter', 'Solis 4G Single-Phase Series', 'Active', 'IEC 62109 / BIS IS 16221',
  5, 'kW', '1-Phase 230V', 310, 543, 160,
  11.5, 25, '{"maxDcInputKw":7,"maxDcVoltageV":600,"nominalDcVoltageV":330,"startVoltageV":120,"mpptVoltageRangeV":"90 - 520","mpptCount":2,"stringsPerMppt":1,"maxInputCurrentPerMpptA":11,"maxShortCircuitCurrentA":17.2,"ratedAcPowerKw":5,"maxApparentPowerKva":5,"ratedGridVoltageV":"1/N/PE, 220/230V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":22.7,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.1,"euroEfficiencyPercent":97.3,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Natural Convection","ingressProtection":"IP65","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LCD Display + RS485 / Wi-Fi / GPRS","nightPowerLossW":"< 1"}', '/uploads/generators/solis-inverters/solis-1p5k-4g-5kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/solis-1p5k-4g-5kw-solar-inverter.pdf'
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
VALUES ('con_mod_solis_1p5k_solis_dls_w_wifi_datalogger_dongle', 'mod_solis_1p5k', 'Solis DLS-W WiFi Datalogger Dongle', 'SOL-DLS-W', 'Solis DLS-G GPRS Dongle')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_1p5k_dc_fuse_600v_15a_gpv', 'mod_solis_1p5k', 'DC Fuse 600V 15A gPV', 'SOL-FUSE-15A', 'Bussmann PV-15A10F, Littelfuse KLKD015')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_1p5k_dc_surge_protection_type_ii_module', 'mod_solis_1p5k', 'DC Surge Protection Type II Module', 'SOL-SPD-DC600', 'Dehn DG M YPV 600')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_1p5k_mc4_connectors_pair', 'mod_solis_1p5k', 'MC4 Connectors Pair', 'SOL-MC4-PAIR', 'Stäubli MC4')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_solis_3p10k', 'cat_solar', 'brand_solis', 'Solis-3P10K-4G', 'solis-3p10k-4g-10kw-solar-inverter', 'Solis 4G 3-Phase Series', 'Active', 'IEC 62109 / BIS IS 16221',
  10, 'kW', '3-Phase 400V', 310, 563, 219,
  18, 30, '{"maxDcInputKw":15,"maxDcVoltageV":1000,"nominalDcVoltageV":600,"startVoltageV":180,"mpptVoltageRangeV":"160 - 850","mpptCount":2,"stringsPerMppt":1,"maxInputCurrentPerMpptA":11,"maxShortCircuitCurrentA":17.2,"ratedAcPowerKw":10,"maxApparentPowerKva":11,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":15.2,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.7,"euroEfficiencyPercent":98.1,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Natural Convection","ingressProtection":"IP65","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"7-Inch LCD Display + RS485 / Wi-Fi / GPRS","nightPowerLossW":"< 1"}', '/uploads/generators/solis-inverters/solis-3p10k-4g-10kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/solis-3p10k-4g-10kw-solar-inverter.pdf'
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
VALUES ('con_mod_solis_3p10k_solis_dls_w_wifi_datalogger_dongle', 'mod_solis_3p10k', 'Solis DLS-W WiFi Datalogger Dongle', 'SOL-DLS-W', 'Solis DLS-4G Dongle')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_3p10k_dc_fuse_1000v_20a_gpv', 'mod_solis_3p10k', 'DC Fuse 1000V 20A gPV', 'SOL-FUSE-20A', 'Bussmann PV-20A10F, Littelfuse SPF020')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_3p10k_dc_surge_protection_type_ii_module', 'mod_solis_3p10k', 'DC Surge Protection Type II Module', 'SOL-SPD-DC1000', 'Phoenix VAL-MS 1000DC, Dehn DG M YPV 1000')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_3p10k_mc4_connectors_pair', 'mod_solis_3p10k', 'MC4 Connectors Pair', 'SOL-MC4-PAIR', 'Stäubli MC4-Evo 2')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_solis_3p20k', 'cat_solar', 'brand_solis', 'Solis-3P20K-5G', 'solis-3p20k-5g-20kw-solar-inverter', 'Solis 5G Commercial Series', 'Active', 'IEC 62109 / BIS IS 16221',
  20, 'kW', '3-Phase 400V', 310, 563, 219,
  20, 35, '{"maxDcInputKw":30,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":180,"mpptVoltageRangeV":"160 - 1000","mpptCount":2,"stringsPerMppt":2,"maxInputCurrentPerMpptA":26,"maxShortCircuitCurrentA":40,"ratedAcPowerKw":20,"maxApparentPowerKva":22,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":30.4,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.7,"euroEfficiencyPercent":98.1,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Natural Convection / Intelligent Redundant Fan","ingressProtection":"IP65","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LCD Display + RS485 / Wi-Fi / GPRS","nightPowerLossW":"< 1"}', '/uploads/generators/solis-inverters/solis-3p20k-5g-20kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/solis-3p20k-5g-20kw-solar-inverter.pdf'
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
VALUES ('con_mod_solis_3p20k_solis_dls_w_wifi_datalogger_dongle', 'mod_solis_3p20k', 'Solis DLS-W WiFi Datalogger Dongle', 'SOL-DLS-W', 'Solis DLS-4G Dongle')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_3p20k_dc_fuse_1000v_25a_gpv', 'mod_solis_3p20k', 'DC Fuse 1000V 25A gPV', 'SOL-FUSE-25A', 'Bussmann PV-25A10F, Littelfuse SPF025')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_3p20k_dc_surge_protection_type_ii_module', 'mod_solis_3p20k', 'DC Surge Protection Type II Module', 'SOL-SPD-DC1000', 'Dehn DG M YPV 1000')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_3p20k_rotary_dc_isolator_switch_32a', 'mod_solis_3p20k', 'Rotary DC Isolator Switch 32A', 'SOL-ISOL-32A', 'Santon X-Type, IMO SI32-PEL64R-4')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_solis_3p30k', 'cat_solar', 'brand_solis', 'Solis-3P30K-5G', 'solis-3p30k-5g-30kw-solar-inverter', 'Solis 5G Commercial Series', 'Active', 'IEC 62109 / BIS IS 16221',
  30, 'kW', '3-Phase 400V', 647, 629, 252,
  37, 45, '{"maxDcInputKw":45,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":180,"mpptVoltageRangeV":"160 - 1000","mpptCount":3,"stringsPerMppt":2,"maxInputCurrentPerMpptA":26,"maxShortCircuitCurrentA":40,"ratedAcPowerKw":30,"maxApparentPowerKva":33,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":50.2,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.8,"euroEfficiencyPercent":98.3,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP66","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LCD Display + RS485 / Wi-Fi / GPRS","nightPowerLossW":"< 1"}', '/uploads/generators/solis-inverters/solis-3p30k-5g-30kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/solis-3p30k-5g-30kw-solar-inverter.pdf'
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
VALUES ('con_mod_solis_3p30k_brushless_dc_axial_cooling_fan', 'mod_solis_3p30k', 'Brushless DC Axial Cooling Fan', 'SOL-FAN-30K', 'EBM-Papst 4114NHH, Delta AFB1212SHE')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_3p30k_dc_fuse_1000v_30a_gpv__pack_of_6_', 'mod_solis_3p30k', 'DC Fuse 1000V 30A gPV (Pack of 6)', 'SOL-FUSE-30A', 'Bussmann PV-30A10F, Littelfuse SPF030')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_3p30k_dc_surge_protection_type_ii_module', 'mod_solis_3p30k', 'DC Surge Protection Type II Module', 'SOL-SPD-DC1000', 'Dehn DG M YPV 1000')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_3p30k_mc4_connectors_pair', 'mod_solis_3p30k', 'MC4 Connectors Pair', 'SOL-MC4-PAIR', 'Stäubli MC4-Evo 2')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_solis_50k_lv', 'cat_solar', 'brand_solis', 'Solis-50K-LV-5G', 'solis-50k-lv-5g-50kw-commercial-inverter', 'Solis 5G Multi-MPPT Series', 'Active', 'IEC 62109 / IEC 61727 / BIS IS 16221',
  50, 'kW', '3-Phase 400V', 1065, 567, 345,
  54.5, 55, '{"maxDcInputKw":75,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":180,"mpptVoltageRangeV":"180 - 1000","mpptCount":5,"stringsPerMppt":2,"maxInputCurrentPerMpptA":26,"maxShortCircuitCurrentA":40,"ratedAcPowerKw":50,"maxApparentPowerKva":55,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":83.6,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.7,"euroEfficiencyPercent":98.3,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP66","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LCD Display + RS485 / Wi-Fi / GPRS","nightPowerLossW":"< 2"}', '/uploads/generators/solis-inverters/solis-50k-lv-5g-50kw-commercial-inverter.svg', 'https://media.machinespecs.in/brochures/solis-50k-lv-5g-50kw-commercial-inverter.pdf'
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
VALUES ('con_mod_solis_50k_lv_smart_forced_air_cooling_fan_assembly', 'mod_solis_50k_lv', 'Smart Forced Air Cooling Fan Assembly', 'SOL-FAN-50K', 'EBM-Papst 4314NN, Sunon MEC0381V1')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_50k_lv_dc_fuse_1000v_30a_gpv__pack_of_10_', 'mod_solis_50k_lv', 'DC Fuse 1000V 30A gPV (Pack of 10)', 'SOL-FUSE-30A', 'Bussmann PV-30A10F, Littelfuse SPF030')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_50k_lv_dc_spd_type_ii_replacement_module', 'mod_solis_50k_lv', 'DC SPD Type II Replacement Module', 'SOL-SPD-DC1000', 'Dehn DG M YPV 1000')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_50k_lv_ac_terminal_compression_lugs_70mm_', 'mod_solis_50k_lv', 'AC Terminal Compression Lugs 70mm²', 'SOL-LUG-AC70', 'Klauke 7SG70, Dowells CUS-70')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_solis_80k', 'cat_solar', 'brand_solis', 'Solis-80K-5G', 'solis-80k-5g-80kw-commercial-inverter', 'Solis 5G Multi-MPPT Series', 'Active', 'IEC 62109 / IEC 61727 / BIS IS 16221',
  80, 'kW', '3-Phase 400V', 1065, 567, 345,
  84, 60, '{"maxDcInputKw":120,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":180,"mpptVoltageRangeV":"180 - 1000","mpptCount":8,"stringsPerMppt":2,"maxInputCurrentPerMpptA":26,"maxShortCircuitCurrentA":40,"ratedAcPowerKw":80,"maxApparentPowerKva":88,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":133.7,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.7,"euroEfficiencyPercent":98.3,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP66","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LCD Display + RS485 / Wi-Fi / GPRS","nightPowerLossW":"< 2"}', '/uploads/generators/solis-inverters/solis-80k-5g-80kw-commercial-inverter.svg', 'https://media.machinespecs.in/brochures/solis-80k-5g-80kw-commercial-inverter.pdf'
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
VALUES ('con_mod_solis_80k_dual_ip68_smart_fan_assembly', 'mod_solis_80k', 'Dual IP68 Smart Fan Assembly', 'SOL-FAN-80K', 'EBM-Papst 4114N/2H8P, Delta THB1548AE')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_80k_dc_fuse_1100v_30a_gpv__pack_of_16_', 'mod_solis_80k', 'DC Fuse 1100V 30A gPV (Pack of 16)', 'SOL-FUSE-30A', 'Bussmann PV-30A10F, Littelfuse SPF030')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_80k_dc_spd_type_ii_replacement_module', 'mod_solis_80k', 'DC SPD Type II Replacement Module', 'SOL-SPD-DC1000', 'Dehn DG M YPV SCI 1000 FM')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_80k_ac_terminal_compression_lugs_120mm_', 'mod_solis_80k', 'AC Terminal Compression Lugs 120mm²', 'SOL-LUG-AC120', 'Klauke 7SG120, Dowells CUS-120')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_solis_110k', 'cat_solar', 'brand_solis', 'Solis-110K-5G', 'solis-110k-5g-110kw-commercial-inverter', 'Solis 5G Multi-MPPT Series', 'Active', 'IEC 62109 / IEC 61727 / BIS IS 16221',
  110, 'kW', '3-Phase 400V', 1181, 635, 368,
  91, 65, '{"maxDcInputKw":165,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":180,"mpptVoltageRangeV":"180 - 1000","mpptCount":10,"stringsPerMppt":2,"maxInputCurrentPerMpptA":26,"maxShortCircuitCurrentA":40,"ratedAcPowerKw":110,"maxApparentPowerKva":121,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":183.8,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.7,"euroEfficiencyPercent":98.4,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP66","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LCD Display + RS485 / Wi-Fi / GPRS","nightPowerLossW":"< 3"}', '/uploads/generators/solis-inverters/solis-110k-5g-110kw-commercial-inverter.svg', 'https://media.machinespecs.in/brochures/solis-110k-5g-110kw-commercial-inverter.pdf'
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
VALUES ('con_mod_solis_110k_dual_ip68_smart_fan_assembly', 'mod_solis_110k', 'Dual IP68 Smart Fan Assembly', 'SOL-FAN-110K', 'EBM-Papst 4114N/2H8P, Delta THB1548AE')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_110k_dc_fuse_1100v_30a_gpv__pack_of_20_', 'mod_solis_110k', 'DC Fuse 1100V 30A gPV (Pack of 20)', 'SOL-FUSE-30A', 'Bussmann PV-30A10F, Littelfuse SPF030')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_110k_dc_spd_type_ii_replacement_module', 'mod_solis_110k', 'DC SPD Type II Replacement Module', 'SOL-SPD-DC1000', 'Dehn DG M YPV SCI 1000 FM')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_solis_110k_ac_terminal_compression_lugs_150mm_', 'mod_solis_110k', 'AC Terminal Compression Lugs 150mm²', 'SOL-LUG-AC150', 'Klauke 7SG150, Dowells CUS-150')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_goodwe_gw5000', 'cat_solar', 'brand_goodwe', 'GW5000-DNS-30', 'goodwe-gw5000-dns-30-5kw-solar-inverter', 'GoodWe DNS G3 Series', 'Active', 'IEC 62109 / BIS IS 16221',
  5, 'kW', '1-Phase 230V', 354, 333, 149,
  13, 25, '{"maxDcInputKw":7.5,"maxDcVoltageV":600,"nominalDcVoltageV":360,"startVoltageV":80,"mpptVoltageRangeV":"60 - 550","mpptCount":2,"stringsPerMppt":1,"maxInputCurrentPerMpptA":14,"maxShortCircuitCurrentA":17.5,"ratedAcPowerKw":5,"maxApparentPowerKva":5,"ratedGridVoltageV":"L/N/PE, 230V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":22.8,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.4,"euroEfficiencyPercent":97.5,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Natural Convection","ingressProtection":"IP65","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED + LCD / Wi-Fi / LAN / RS485","nightPowerLossW":"< 1"}', '/uploads/generators/goodwe-solar/goodwe-gw5000-dns-30-5kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/goodwe-gw5000-dns-30-5kw-solar-inverter.pdf'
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
VALUES ('con_mod_goodwe_gw5000_goodwe_wi_fi___lan_kit_dongle', 'mod_goodwe_gw5000', 'GoodWe Wi-Fi / LAN Kit Dongle', 'GW-WIFI-LAN', 'GoodWe 4G Module')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw5000_dc_fuse_600v_15a_gpv', 'mod_goodwe_gw5000', 'DC Fuse 600V 15A gPV', 'GW-FUSE-15A', 'Bussmann PV-15A10F, Littelfuse KLKD015')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw5000_dc_surge_protection_type_ii_module', 'mod_goodwe_gw5000', 'DC Surge Protection Type II Module', 'GW-SPD-DC600', 'Dehn DG M YPV 600')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw5000_mc4_connectors_pair', 'mod_goodwe_gw5000', 'MC4 Connectors Pair', 'GW-MC4-PAIR', 'Stäubli MC4')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_goodwe_gw10k', 'cat_solar', 'brand_goodwe', 'GW10K-SDT-20', 'goodwe-gw10k-sdt-20-10kw-solar-inverter', 'GoodWe SDT G2 Series', 'Active', 'IEC 62109 / BIS IS 16221',
  10, 'kW', '3-Phase 400V', 354, 433, 155,
  15, 30, '{"maxDcInputKw":15,"maxDcVoltageV":1100,"nominalDcVoltageV":620,"startVoltageV":160,"mpptVoltageRangeV":"150 - 1000","mpptCount":2,"stringsPerMppt":1,"maxInputCurrentPerMpptA":15,"maxShortCircuitCurrentA":18.7,"ratedAcPowerKw":10,"maxApparentPowerKva":11,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":16.7,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.6,"euroEfficiencyPercent":98.1,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Natural Convection","ingressProtection":"IP65","operatingTempRangeC":"-30 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED + LCD / Wi-Fi / LAN / RS485","nightPowerLossW":"< 1"}', '/uploads/generators/goodwe-solar/goodwe-gw10k-sdt-20-10kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/goodwe-gw10k-sdt-20-10kw-solar-inverter.pdf'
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
VALUES ('con_mod_goodwe_gw10k_goodwe_wi_fi___lan_kit_dongle', 'mod_goodwe_gw10k', 'GoodWe Wi-Fi / LAN Kit Dongle', 'GW-WIFI-LAN', 'GoodWe 4G Module')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw10k_dc_fuse_1000v_20a_gpv', 'mod_goodwe_gw10k', 'DC Fuse 1000V 20A gPV', 'GW-FUSE-20A', 'Bussmann PV-20A10F, Littelfuse SPF020')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw10k_dc_surge_protection_type_ii_module', 'mod_goodwe_gw10k', 'DC Surge Protection Type II Module', 'GW-SPD-DC1000', 'Dehn DG M YPV 1000')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw10k_mc4_connectors_pair', 'mod_goodwe_gw10k', 'MC4 Connectors Pair', 'GW-MC4-PAIR', 'Stäubli MC4-Evo 2')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_goodwe_gw20k', 'cat_solar', 'brand_goodwe', 'GW20K-SDT-20', 'goodwe-gw20k-sdt-20-20kw-solar-inverter', 'GoodWe SDT G2 Series', 'Active', 'IEC 62109 / BIS IS 16221',
  20, 'kW', '3-Phase 400V', 354, 433, 155,
  18, 35, '{"maxDcInputKw":30,"maxDcVoltageV":1100,"nominalDcVoltageV":620,"startVoltageV":180,"mpptVoltageRangeV":"150 - 1000","mpptCount":2,"stringsPerMppt":2,"maxInputCurrentPerMpptA":30,"maxShortCircuitCurrentA":37.5,"ratedAcPowerKw":20,"maxApparentPowerKva":22,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":31.9,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.6,"euroEfficiencyPercent":98.1,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP65","operatingTempRangeC":"-30 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED + LCD / Wi-Fi / LAN / RS485","nightPowerLossW":"< 1"}', '/uploads/generators/goodwe-solar/goodwe-gw20k-sdt-20-20kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/goodwe-gw20k-sdt-20-20kw-solar-inverter.pdf'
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
VALUES ('con_mod_goodwe_gw20k_internal_cooling_fan_dc_24v', 'mod_goodwe_gw20k', 'Internal Cooling Fan DC 24V', 'GW-FAN-20K', 'EBM-Papst 4114NHH, Delta AFB1212SHE')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw20k_dc_fuse_1000v_25a_gpv', 'mod_goodwe_gw20k', 'DC Fuse 1000V 25A gPV', 'GW-FUSE-25A', 'Bussmann PV-25A10F, Littelfuse SPF025')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw20k_dc_surge_protection_type_ii_module', 'mod_goodwe_gw20k', 'DC Surge Protection Type II Module', 'GW-SPD-DC1000', 'Dehn DG M YPV 1000')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw20k_rotary_dc_isolator_switch_32a', 'mod_goodwe_gw20k', 'Rotary DC Isolator Switch 32A', 'GW-ISOL-32A', 'Santon X-Type, IMO SI32-PEL64R-4')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_goodwe_gw30k', 'cat_solar', 'brand_goodwe', 'GW30K-MT', 'goodwe-gw30k-mt-30kw-commercial-inverter', 'GoodWe SMT Commercial Series', 'Active', 'IEC 62109 / BIS IS 16221',
  30, 'kW', '3-Phase 400V', 520, 470, 233,
  40, 45, '{"maxDcInputKw":45,"maxDcVoltageV":1100,"nominalDcVoltageV":620,"startVoltageV":200,"mpptVoltageRangeV":"200 - 950","mpptCount":3,"stringsPerMppt":2,"maxInputCurrentPerMpptA":25,"maxShortCircuitCurrentA":31.3,"ratedAcPowerKw":30,"maxApparentPowerKva":33,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":47.9,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.8,"euroEfficiencyPercent":98.3,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP65","operatingTempRangeC":"-30 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED + LCD / RS485 / Wi-Fi / 4G","nightPowerLossW":"< 1"}', '/uploads/generators/goodwe-solar/goodwe-gw30k-mt-30kw-commercial-inverter.svg', 'https://media.machinespecs.in/brochures/goodwe-gw30k-mt-30kw-commercial-inverter.pdf'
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
VALUES ('con_mod_goodwe_gw30k_brushless_dc_axial_cooling_fan_assembly', 'mod_goodwe_gw30k', 'Brushless DC Axial Cooling Fan Assembly', 'GW-FAN-30K', 'EBM-Papst 4114NHH, Delta AFB1212SHE')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw30k_dc_fuse_1000v_30a_gpv__pack_of_6_', 'mod_goodwe_gw30k', 'DC Fuse 1000V 30A gPV (Pack of 6)', 'GW-FUSE-30A', 'Bussmann PV-30A10F, Littelfuse SPF030')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw30k_dc_surge_protection_type_ii_module', 'mod_goodwe_gw30k', 'DC Surge Protection Type II Module', 'GW-SPD-DC1000', 'Dehn DG M YPV 1000')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw30k_mc4_connectors_pair', 'mod_goodwe_gw30k', 'MC4 Connectors Pair', 'GW-MC4-PAIR', 'Stäubli MC4-Evo 2')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_goodwe_gw50k', 'cat_solar', 'brand_goodwe', 'GW50KN-MT', 'goodwe-gw50kn-mt-50kw-commercial-inverter', 'GoodWe SMT Commercial Series', 'Active', 'IEC 62109 / IEC 61727 / BIS IS 16221',
  50, 'kW', '3-Phase 400V', 586, 520, 255,
  40, 55, '{"maxDcInputKw":75,"maxDcVoltageV":1100,"nominalDcVoltageV":620,"startVoltageV":200,"mpptVoltageRangeV":"200 - 950","mpptCount":4,"stringsPerMppt":2,"maxInputCurrentPerMpptA":30,"maxShortCircuitCurrentA":37.5,"ratedAcPowerKw":50,"maxApparentPowerKva":55,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":80,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.8,"euroEfficiencyPercent":98.4,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP65","operatingTempRangeC":"-30 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED + LCD / RS485 / Wi-Fi / 4G","nightPowerLossW":"< 1"}', '/uploads/generators/goodwe-solar/goodwe-gw50kn-mt-50kw-commercial-inverter.svg', 'https://media.machinespecs.in/brochures/goodwe-gw50kn-mt-50kw-commercial-inverter.pdf'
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
VALUES ('con_mod_goodwe_gw50k_smart_forced_air_cooling_fan_assembly', 'mod_goodwe_gw50k', 'Smart Forced Air Cooling Fan Assembly', 'GW-FAN-50K', 'EBM-Papst 4314NN, Sunon MEC0381V1')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw50k_dc_fuse_1000v_30a_gpv__pack_of_8_', 'mod_goodwe_gw50k', 'DC Fuse 1000V 30A gPV (Pack of 8)', 'GW-FUSE-30A', 'Bussmann PV-30A10F, Littelfuse SPF030')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw50k_dc_spd_type_ii_replacement_module', 'mod_goodwe_gw50k', 'DC SPD Type II Replacement Module', 'GW-SPD-DC1000', 'Dehn DG M YPV 1000')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw50k_ac_terminal_compression_lugs_70mm_', 'mod_goodwe_gw50k', 'AC Terminal Compression Lugs 70mm²', 'GW-LUG-AC70', 'Klauke 7SG70, Dowells CUS-70')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_goodwe_gw100k', 'cat_solar', 'brand_goodwe', 'GW100K-HT', 'goodwe-gw100k-ht-100kw-commercial-inverter', 'GoodWe HT Series', 'Active', 'IEC 62109 / IEC 61727 / BIS IS 16221',
  100, 'kW', '3-Phase 400V', 1005, 670, 345,
  89, 65, '{"maxDcInputKw":150,"maxDcVoltageV":1100,"nominalDcVoltageV":620,"startVoltageV":200,"mpptVoltageRangeV":"180 - 1000","mpptCount":10,"stringsPerMppt":2,"maxInputCurrentPerMpptA":30,"maxShortCircuitCurrentA":37.5,"ratedAcPowerKw":100,"maxApparentPowerKva":110,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":158.8,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.6,"euroEfficiencyPercent":98.3,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP66 / C5 Anti-Corrosion","operatingTempRangeC":"-30 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LED + Bluetooth / RS485 / Wi-Fi / 4G / PLC","nightPowerLossW":"< 2"}', '/uploads/generators/goodwe-solar/goodwe-gw100k-ht-100kw-commercial-inverter.svg', 'https://media.machinespecs.in/brochures/goodwe-gw100k-ht-100kw-commercial-inverter.pdf'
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
VALUES ('con_mod_goodwe_gw100k_dual_ip68_smart_fan_assembly', 'mod_goodwe_gw100k', 'Dual IP68 Smart Fan Assembly', 'GW-FAN-100K', 'EBM-Papst 4114N/2H8P, Delta THB1548AE')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw100k_dc_fuse_1100v_30a_gpv__pack_of_20_', 'mod_goodwe_gw100k', 'DC Fuse 1100V 30A gPV (Pack of 20)', 'GW-FUSE-30A', 'Bussmann PV-30A10F, Littelfuse SPF030')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw100k_dc_spd_type_ii_replacement_module', 'mod_goodwe_gw100k', 'DC SPD Type II Replacement Module', 'GW-SPD-100K', 'Dehn DG M YPV SCI 1000 FM')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_goodwe_gw100k_ac_terminal_compression_lugs_150mm_', 'mod_goodwe_gw100k', 'AC Terminal Compression Lugs 150mm²', 'GW-LUG-AC150', 'Klauke 7SG150, Dowells CUS-150')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_havells_gti5000', 'cat_solar', 'brand_havells_solar', 'Enviro GTi 5000', 'havells-enviro-gti-5000-5kw-solar-inverter', 'Havells Enviro Grid-Tied Series', 'Active', 'BIS IS 16221 / BIS IS 16169 / IEC 62109',
  5, 'kW', '1-Phase 230V', 330, 410, 145,
  11, 25, '{"maxDcInputKw":7,"maxDcVoltageV":600,"nominalDcVoltageV":360,"startVoltageV":120,"mpptVoltageRangeV":"90 - 550","mpptCount":2,"stringsPerMppt":1,"maxInputCurrentPerMpptA":13,"maxShortCircuitCurrentA":16,"ratedAcPowerKw":5,"maxApparentPowerKva":5,"ratedGridVoltageV":"L/N/PE, 230V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":22.8,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.2,"euroEfficiencyPercent":97.4,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes (BIS IS 16169 compliant)","topology":"Transformerless","coolingMethod":"Natural Convection","ingressProtection":"IP65","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LCD Display + Wi-Fi / RS485 / Havells Sync App","nightPowerLossW":"< 1"}', '/uploads/generators/havells-solar/havells-enviro-gti-5000-5kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/havells-enviro-gti-5000-5kw-solar-inverter.pdf'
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
VALUES ('con_mod_havells_gti5000_havells_enviro_wifi_module_dongle', 'mod_havells_gti5000', 'Havells Enviro WiFi Module Dongle', 'HAV-WIFI-DONGLE', 'Havells GPRS Dongle')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_havells_gti5000_dc_fuse_600v_15a_gpv', 'mod_havells_gti5000', 'DC Fuse 600V 15A gPV', 'HAV-FUSE-15A', 'Bussmann PV-15A10F, Littelfuse KLKD015')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_havells_gti5000_dc_surge_protection_type_ii_module', 'mod_havells_gti5000', 'DC Surge Protection Type II Module', 'HAV-SPD-DC600', 'Dehn DG M YPV 600')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_havells_gti5000_mc4_connectors_pair', 'mod_havells_gti5000', 'MC4 Connectors Pair', 'HAV-MC4-PAIR', 'Stäubli MC4')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_havells_gti10000', 'cat_solar', 'brand_havells_solar', 'Enviro GTi 10000 TX', 'havells-enviro-gti-10000-tx-10kw-solar-inverter', 'Havells Enviro 3-Phase Series', 'Active', 'BIS IS 16221 / BIS IS 16169 / IEC 62109',
  10, 'kW', '3-Phase 400V', 350, 480, 180,
  18, 30, '{"maxDcInputKw":15,"maxDcVoltageV":1000,"nominalDcVoltageV":600,"startVoltageV":160,"mpptVoltageRangeV":"160 - 850","mpptCount":2,"stringsPerMppt":1,"maxInputCurrentPerMpptA":13,"maxShortCircuitCurrentA":16,"ratedAcPowerKw":10,"maxApparentPowerKva":11,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":16.7,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.6,"euroEfficiencyPercent":98.1,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes (BIS IS 16169 compliant)","topology":"Transformerless","coolingMethod":"Natural Convection","ingressProtection":"IP65","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LCD Display + Wi-Fi / RS485 / Havells Sync App","nightPowerLossW":"< 1"}', '/uploads/generators/havells-solar/havells-enviro-gti-10000-tx-10kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/havells-enviro-gti-10000-tx-10kw-solar-inverter.pdf'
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
VALUES ('con_mod_havells_gti10000_havells_enviro_wifi_module_dongle', 'mod_havells_gti10000', 'Havells Enviro WiFi Module Dongle', 'HAV-WIFI-DONGLE', 'Havells GPRS Dongle')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_havells_gti10000_dc_fuse_1000v_20a_gpv', 'mod_havells_gti10000', 'DC Fuse 1000V 20A gPV', 'HAV-FUSE-20A', 'Bussmann PV-20A10F, Littelfuse SPF020')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_havells_gti10000_dc_surge_protection_type_ii_module', 'mod_havells_gti10000', 'DC Surge Protection Type II Module', 'HAV-SPD-DC1000', 'Phoenix VAL-MS 1000DC, Dehn DG M YPV 1000')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_havells_gti10000_mc4_connectors_pair', 'mod_havells_gti10000', 'MC4 Connectors Pair', 'HAV-MC4-PAIR', 'Stäubli MC4-Evo 2')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_havells_gti20000', 'cat_solar', 'brand_havells_solar', 'Enviro GTi 20000 TX', 'havells-enviro-gti-20000-tx-20kw-solar-inverter', 'Havells Enviro 3-Phase Series', 'Active', 'BIS IS 16221 / BIS IS 16169 / IEC 62109',
  20, 'kW', '3-Phase 400V', 350, 480, 180,
  20.5, 35, '{"maxDcInputKw":30,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":180,"mpptVoltageRangeV":"160 - 1000","mpptCount":2,"stringsPerMppt":2,"maxInputCurrentPerMpptA":26,"maxShortCircuitCurrentA":32,"ratedAcPowerKw":20,"maxApparentPowerKva":22,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":33.3,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.6,"euroEfficiencyPercent":98.2,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes (BIS IS 16169 compliant)","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP65","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LCD Display + Wi-Fi / RS485 / Havells Sync App","nightPowerLossW":"< 1"}', '/uploads/generators/havells-solar/havells-enviro-gti-20000-tx-20kw-solar-inverter.svg', 'https://media.machinespecs.in/brochures/havells-enviro-gti-20000-tx-20kw-solar-inverter.pdf'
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
VALUES ('con_mod_havells_gti20000_internal_cooling_fan_dc_24v', 'mod_havells_gti20000', 'Internal Cooling Fan DC 24V', 'HAV-FAN-20K', 'Delta AFB0924VH, Sunon EEC0252B1')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_havells_gti20000_dc_fuse_1000v_25a_gpv', 'mod_havells_gti20000', 'DC Fuse 1000V 25A gPV', 'HAV-FUSE-25A', 'Bussmann PV-25A10F, Littelfuse SPF025')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_havells_gti20000_dc_surge_protection_type_ii_module', 'mod_havells_gti20000', 'DC Surge Protection Type II Module', 'HAV-SPD-DC1000', 'Dehn DG M YPV 1000')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_havells_gti20000_rotary_dc_isolator_switch_32a', 'mod_havells_gti20000', 'Rotary DC Isolator Switch 32A', 'HAV-ISOL-32A', 'Santon X-Type, IMO SI32-PEL64R-4')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_havells_gti50000', 'cat_solar', 'brand_havells_solar', 'Enviro GTi 50000 TX', 'havells-enviro-gti-50000-tx-50kw-commercial-inverter', 'Havells Enviro Commercial Series', 'Active', 'BIS IS 16221 / BIS IS 16169 / IEC 62109',
  50, 'kW', '3-Phase 400V', 650, 520, 260,
  48, 55, '{"maxDcInputKw":75,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":200,"mpptVoltageRangeV":"200 - 1000","mpptCount":4,"stringsPerMppt":2,"maxInputCurrentPerMpptA":30,"maxShortCircuitCurrentA":40,"ratedAcPowerKw":50,"maxApparentPowerKva":55,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":83.6,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.8,"euroEfficiencyPercent":98.4,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes (BIS IS 16169 compliant)","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP66","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LCD Display + Wi-Fi / RS485 / Havells Sync App","nightPowerLossW":"< 2"}', '/uploads/generators/havells-solar/havells-enviro-gti-50000-tx-50kw-commercial-inverter.svg', 'https://media.machinespecs.in/brochures/havells-enviro-gti-50000-tx-50kw-commercial-inverter.pdf'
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
VALUES ('con_mod_havells_gti50000_smart_forced_air_cooling_fan_assembly', 'mod_havells_gti50000', 'Smart Forced Air Cooling Fan Assembly', 'HAV-FAN-50K', 'EBM-Papst 4314NN, Sunon MEC0381V1')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_havells_gti50000_dc_fuse_1000v_30a_gpv__pack_of_8_', 'mod_havells_gti50000', 'DC Fuse 1000V 30A gPV (Pack of 8)', 'HAV-FUSE-30A', 'Bussmann PV-30A10F, Littelfuse SPF030')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_havells_gti50000_dc_spd_type_ii_replacement_module', 'mod_havells_gti50000', 'DC SPD Type II Replacement Module', 'HAV-SPD-DC1000', 'Dehn DG M YPV 1000')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_havells_gti50000_ac_terminal_compression_lugs_70mm_', 'mod_havells_gti50000', 'AC Terminal Compression Lugs 70mm²', 'HAV-LUG-AC70', 'Klauke 7SG70, Dowells CUS-70')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

INSERT INTO equipment_models (
  id, category_id, brand_id, model_code, slug, series_name, production_status, compliance_standard,
  primary_rating_value, primary_rating_unit, phase_or_power_type, length_mm, width_mm, height_mm,
  dry_weight_kg, noise_level_dba, specs_json, image_url, brochure_r2_url
) VALUES (
  'mod_havells_gti100000', 'cat_solar', 'brand_havells_solar', 'Enviro GTi 100000 TX', 'havells-enviro-gti-100000-tx-100kw-commercial-inverter', 'Havells Enviro Commercial Series', 'Active', 'BIS IS 16221 / BIS IS 16169 / IEC 62109',
  100, 'kW', '3-Phase 400V', 1050, 680, 350,
  88, 65, '{"maxDcInputKw":150,"maxDcVoltageV":1100,"nominalDcVoltageV":600,"startVoltageV":200,"mpptVoltageRangeV":"200 - 1000","mpptCount":10,"stringsPerMppt":2,"maxInputCurrentPerMpptA":30,"maxShortCircuitCurrentA":40,"ratedAcPowerKw":100,"maxApparentPowerKva":110,"ratedGridVoltageV":"3/N/PE, 230/400V","ratedGridFrequencyHz":"50 / 60","maxOutputCurrentA":167.2,"powerFactorRange":"0.8 leading - 0.8 lagging","thdiPercent":"< 3%","maxEfficiencyPercent":98.8,"euroEfficiencyPercent":98.5,"mpptEfficiencyPercent":99.9,"dcReversePolarityProtection":"Integrated","acShortCircuitProtection":"Integrated","dcSurgeProtection":"Type II SPD","acSurgeProtection":"Type II SPD","afciArcFaultProtection":"Integrated AFCI","antiIslandingProtection":"Yes (BIS IS 16169 compliant)","topology":"Transformerless","coolingMethod":"Smart Forced Air Cooling","ingressProtection":"IP66","operatingTempRangeC":"-25 to +60","maxAltitudeMeters":4000,"displayAndCommunication":"LCD Display + Wi-Fi / RS485 / Havells Sync App","nightPowerLossW":"< 3"}', '/uploads/generators/havells-solar/havells-enviro-gti-100000-tx-100kw-commercial-inverter.svg', 'https://media.machinespecs.in/brochures/havells-enviro-gti-100000-tx-100kw-commercial-inverter.pdf'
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
VALUES ('con_mod_havells_gti100000_dual_ip68_smart_fan_assembly', 'mod_havells_gti100000', 'Dual IP68 Smart Fan Assembly', 'HAV-FAN-100K', 'EBM-Papst 4114N/2H8P, Delta THB1548AE')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_havells_gti100000_dc_fuse_1100v_30a_gpv__pack_of_20_', 'mod_havells_gti100000', 'DC Fuse 1100V 30A gPV (Pack of 20)', 'HAV-FUSE-30A', 'Bussmann PV-30A10F, Littelfuse SPF030')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_havells_gti100000_dc_spd_type_ii_replacement_module', 'mod_havells_gti100000', 'DC SPD Type II Replacement Module', 'HAV-SPD-100K', 'Dehn DG M YPV SCI 1000 FM')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;
INSERT INTO consumables (id, equipment_model_id, part_type, oem_part_number, aftermarket_equivalents)
VALUES ('con_mod_havells_gti100000_ac_terminal_compression_lugs_150mm_', 'mod_havells_gti100000', 'AC Terminal Compression Lugs 150mm²', 'HAV-LUG-AC150', 'Klauke 7SG150, Dowells CUS-150')
ON CONFLICT(id) DO UPDATE SET
  part_type = excluded.part_type,
  oem_part_number = excluded.oem_part_number,
  aftermarket_equivalents = excluded.aftermarket_equivalents;

