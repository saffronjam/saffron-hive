CREATE TEMP TABLE require_empty_secrets (count INTEGER CHECK (count = 0));
INSERT INTO require_empty_secrets SELECT
    EXISTS (SELECT 1 FROM settings WHERE key='jwt.secret') OR
    EXISTS (SELECT 1 FROM zigbee2mqtt_config WHERE password!='') OR
    EXISTS (SELECT 1 FROM tuya_config WHERE access_secret!='') OR
    EXISTS (SELECT 1 FROM dreame_config WHERE password!='') OR
    EXISTS (SELECT 1 FROM claude_config WHERE token!='') OR
    EXISTS (SELECT 1 FROM tuya_devices WHERE local_key!='');
DROP TABLE require_empty_secrets;
DROP TABLE secret_key_check;
DROP TRIGGER check_settings_insert;
DROP TRIGGER check_settings_update;
DROP TRIGGER check_zigbee2mqtt_config_insert;
DROP TRIGGER check_zigbee2mqtt_config_update;
DROP TRIGGER check_tuya_config_insert;
DROP TRIGGER check_tuya_config_update;
DROP TRIGGER check_dreame_config_insert;
DROP TRIGGER check_dreame_config_update;
DROP TRIGGER check_claude_config_insert;
DROP TRIGGER check_claude_config_update;
DROP TRIGGER check_tuya_devices_insert;
DROP TRIGGER check_tuya_devices_update;
