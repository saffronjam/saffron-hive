CREATE TABLE secret_key_check (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    value TEXT NOT NULL
);
INSERT INTO secret_key_check VALUES (1, hive_seal('key-check', 'saffron-hive'));

UPDATE settings SET value = hive_seal('jwt.secret', value) WHERE key = 'jwt.secret';
UPDATE zigbee2mqtt_config SET password = hive_seal('HIVE_MQTT_PASSWORD', password);
UPDATE tuya_config SET access_secret = hive_seal('HIVE_TUYA_ACCESS_SECRET', access_secret);
UPDATE dreame_config SET password = hive_seal('HIVE_DREAME_PASSWORD', password);
UPDATE claude_config SET token = hive_seal('HIVE_CLAUDE_TOKEN', token);
UPDATE tuya_devices SET local_key = hive_seal('tuya.local_key:' || device_id, local_key);

CREATE TRIGGER check_settings_insert BEFORE INSERT ON settings WHEN NEW.key = 'jwt.secret'
BEGIN
    SELECT hive_check_secret('jwt.secret', NEW.value);
END;

CREATE TRIGGER check_settings_update BEFORE UPDATE OF value, key ON settings WHEN NEW.key = 'jwt.secret'
BEGIN
    SELECT hive_check_secret('jwt.secret', NEW.value);
END;

CREATE TRIGGER check_zigbee2mqtt_config_insert BEFORE INSERT ON zigbee2mqtt_config
BEGIN
    SELECT hive_check_secret('HIVE_MQTT_PASSWORD', NEW.password);
END;

CREATE TRIGGER check_zigbee2mqtt_config_update BEFORE UPDATE OF password ON zigbee2mqtt_config
BEGIN
    SELECT hive_check_secret('HIVE_MQTT_PASSWORD', NEW.password);
END;

CREATE TRIGGER check_tuya_config_insert BEFORE INSERT ON tuya_config
BEGIN
    SELECT hive_check_secret('HIVE_TUYA_ACCESS_SECRET', NEW.access_secret);
END;

CREATE TRIGGER check_tuya_config_update BEFORE UPDATE OF access_secret ON tuya_config
BEGIN
    SELECT hive_check_secret('HIVE_TUYA_ACCESS_SECRET', NEW.access_secret);
END;

CREATE TRIGGER check_dreame_config_insert BEFORE INSERT ON dreame_config
BEGIN
    SELECT hive_check_secret('HIVE_DREAME_PASSWORD', NEW.password);
END;

CREATE TRIGGER check_dreame_config_update BEFORE UPDATE OF password ON dreame_config
BEGIN
    SELECT hive_check_secret('HIVE_DREAME_PASSWORD', NEW.password);
END;

CREATE TRIGGER check_claude_config_insert BEFORE INSERT ON claude_config
BEGIN
    SELECT hive_check_secret('HIVE_CLAUDE_TOKEN', NEW.token);
END;

CREATE TRIGGER check_claude_config_update BEFORE UPDATE OF token ON claude_config
BEGIN
    SELECT hive_check_secret('HIVE_CLAUDE_TOKEN', NEW.token);
END;

CREATE TRIGGER check_tuya_devices_insert BEFORE INSERT ON tuya_devices
BEGIN
    SELECT hive_check_secret('tuya.local_key:' || NEW.device_id, NEW.local_key);
END;

CREATE TRIGGER check_tuya_devices_update BEFORE UPDATE OF local_key, device_id ON tuya_devices
BEGIN
    SELECT hive_check_secret('tuya.local_key:' || NEW.device_id, NEW.local_key);
END;
