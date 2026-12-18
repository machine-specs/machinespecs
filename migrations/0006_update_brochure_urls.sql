-- Update all brochure URLs from unreachable media.machinespecs.in to primary domain https://machinespecs.in/brochures/

UPDATE equipment_models
SET brochure_r2_url = 'https://machinespecs.in/brochures/' || slug || '.pdf'
WHERE brochure_r2_url LIKE 'https://media.machinespecs.in/brochures/%';
