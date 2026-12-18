-- Store Google AdSense Publisher ID in monetization_config
UPDATE system_state
SET
  value_json = json_set(COALESCE(value_json, '{}'), '$.adsenseClientId', 'ca-pub-9788876805497531'),
  updated_at = datetime('now')
WHERE key = 'monetization_config';
