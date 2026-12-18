-- Point all product images and brochures to Cloudflare R2 (https://media.machinespecs.in/...)

UPDATE equipment_models
SET image_url = 'https://media.machinespecs.in/' || SUBSTR(image_url, 10)
WHERE image_url LIKE '/uploads/%';

UPDATE equipment_models
SET brochure_r2_url = 'https://media.machinespecs.in/brochures/' || SUBSTR(brochure_r2_url, LENGTH('https://machinespecs.in/brochures/') + 1)
WHERE brochure_r2_url LIKE 'https://machinespecs.in/brochures/%';

UPDATE equipment_models
SET brochure_r2_url = 'https://media.machinespecs.in/' || SUBSTR(brochure_r2_url, 10)
WHERE brochure_r2_url LIKE '/uploads/%';
