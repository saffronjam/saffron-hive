DROP TRIGGER devices_configuration_revision;
DROP TRIGGER audit_effects_created;
DROP TRIGGER audit_effects_updated;
DROP TRIGGER audit_effects_deleted;
DROP TRIGGER audit_devices_created;
DROP TRIGGER audit_devices_updated;
DROP TRIGGER audit_devices_deleted;
DROP VIEW audit_snapshots;

UPDATE devices SET disabled = true WHERE deleted;
ALTER TABLE devices DROP COLUMN deleted;
ALTER TABLE devices ADD COLUMN detached BOOLEAN NOT NULL DEFAULT false;
UPDATE devices SET detached = true, disabled = true, available = false
WHERE (source='zigbee2mqtt' AND NOT EXISTS (SELECT 1 FROM zigbee2mqtt_config))
OR (source='tuya' AND NOT EXISTS (SELECT 1 FROM tuya_config))
OR (source='dreame' AND NOT EXISTS (SELECT 1 FROM dreame_config));

CREATE TABLE provider_inventory (
 provider TEXT NOT NULL, external_id TEXT NOT NULL, device_id TEXT UNIQUE REFERENCES devices(id) ON DELETE SET NULL,
 friendly_name TEXT NOT NULL, type TEXT NOT NULL, model TEXT NOT NULL DEFAULT '', capabilities TEXT NOT NULL,
 PRIMARY KEY (provider,external_id)
);
INSERT INTO provider_inventory (provider, external_id, device_id, friendly_name, type, capabilities)
SELECT source,id,id,friendly_name,type,capabilities FROM devices;
CREATE TABLE provider_preferences (
 provider TEXT PRIMARY KEY, auto_add BOOLEAN NOT NULL DEFAULT true, revision INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE lifx_config (
 id INTEGER PRIMARY KEY CHECK(id=1), revision INTEGER NOT NULL, enabled BOOLEAN NOT NULL, addresses TEXT NOT NULL
);
ALTER TABLE effects ADD COLUMN pattern TEXT;
ALTER TABLE effects ADD COLUMN effect_kind TEXT NOT NULL DEFAULT 'timeline' CHECK(effect_kind IN ('timeline','native','pattern'));
UPDATE effects SET effect_kind=kind;
ALTER TABLE effects DROP COLUMN kind;
ALTER TABLE effects RENAME COLUMN effect_kind TO kind;
ALTER TABLE scenes ADD COLUMN pattern_id TEXT REFERENCES effects(id) ON DELETE RESTRICT;
ALTER TABLE scenes ADD COLUMN incomplete BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE scene_light_overrides ADD COLUMN zones TEXT;
ALTER TABLE active_scene_members ADD COLUMN expected_zones TEXT;
ALTER TABLE floorplan_placements ADD COLUMN path TEXT;
CREATE TRIGGER devices_configuration_revision AFTER UPDATE OF detached, disabled ON devices WHEN OLD.detached IS NOT NEW.detached OR OLD.disabled IS NOT NEW.disabled BEGIN UPDATE devices SET revision=revision+1 WHERE id=NEW.id; END;
CREATE TRIGGER audit_effects_created AFTER INSERT ON effects BEGIN
 INSERT INTO audit_events(operation_id,entity_type,entity_id,entity_name,action,before_json,after_json)
 VALUES((SELECT operation_id FROM audit_write_context WHERE id=1),'effects',CAST(NEW.id AS TEXT),COALESCE(NEW.name, CAST(NEW.id AS TEXT)),'created',audit_json('null'),audit_json(json_object('id',NEW.id,'name',NEW.name,'icon',NEW.icon,'kind',NEW.kind,'nativeName',NEW.native_name,'loop',NEW.loop,'createdBy',NEW.created_by,'durationMs',NEW.duration_ms,'pattern',NEW.pattern)));
END;
CREATE TRIGGER audit_effects_updated AFTER UPDATE ON effects WHEN OLD.id IS NOT NEW.id OR OLD.name IS NOT NEW.name OR OLD.icon IS NOT NEW.icon OR OLD.kind IS NOT NEW.kind OR OLD.native_name IS NOT NEW.native_name OR OLD.loop IS NOT NEW.loop OR OLD.created_by IS NOT NEW.created_by OR OLD.duration_ms IS NOT NEW.duration_ms OR OLD.pattern IS NOT NEW.pattern BEGIN
 INSERT INTO audit_events(operation_id,entity_type,entity_id,entity_name,action,before_json,after_json)
 VALUES((SELECT operation_id FROM audit_write_context WHERE id=1),'effects',CAST(NEW.id AS TEXT),COALESCE(NEW.name, CAST(NEW.id AS TEXT)),'updated',audit_json(json_object('id',OLD.id,'name',OLD.name,'icon',OLD.icon,'kind',OLD.kind,'nativeName',OLD.native_name,'loop',OLD.loop,'createdBy',OLD.created_by,'durationMs',OLD.duration_ms,'pattern',OLD.pattern)),audit_json(json_object('id',NEW.id,'name',NEW.name,'icon',NEW.icon,'kind',NEW.kind,'nativeName',NEW.native_name,'loop',NEW.loop,'createdBy',NEW.created_by,'durationMs',NEW.duration_ms,'pattern',NEW.pattern)));
END;
CREATE TRIGGER audit_effects_deleted AFTER DELETE ON effects BEGIN
 INSERT INTO audit_events(operation_id,entity_type,entity_id,entity_name,action,before_json,after_json)
 VALUES((SELECT operation_id FROM audit_write_context WHERE id=1),'effects',CAST(OLD.id AS TEXT),COALESCE(OLD.name, CAST(OLD.id AS TEXT)),'deleted',audit_json(json_object('id',OLD.id,'name',OLD.name,'icon',OLD.icon,'kind',OLD.kind,'nativeName',OLD.native_name,'loop',OLD.loop,'createdBy',OLD.created_by,'durationMs',OLD.duration_ms,'pattern',OLD.pattern)),audit_json('null'));
END;
CREATE TRIGGER audit_devices_created AFTER INSERT ON devices BEGIN
 INSERT INTO audit_events(operation_id,entity_type,entity_id,entity_name,action,before_json,after_json)
 VALUES((SELECT operation_id FROM audit_write_context WHERE id=1),'devices',CAST(NEW.id AS TEXT),COALESCE(NEW.name, NEW.friendly_name, CAST(NEW.id AS TEXT)),'created',audit_json('null'),audit_json(json_object('id',NEW.id,'name',NEW.name,'friendlyName',NEW.friendly_name,'source',NEW.source,'type',NEW.type,'capabilities',NEW.capabilities,'icon',NEW.icon,'removed',NEW.removed,'disabled',NEW.disabled,'displayColor',NEW.display_color,'displayBrightness',NEW.display_brightness,'controlledLoadRole',NEW.controlled_load_role,'contactRole',NEW.contact_role,'detached',NEW.detached)));
END;
CREATE TRIGGER audit_devices_updated AFTER UPDATE ON devices WHEN OLD.id IS NOT NEW.id OR OLD.name IS NOT NEW.name OR OLD.friendly_name IS NOT NEW.friendly_name OR OLD.source IS NOT NEW.source OR OLD.type IS NOT NEW.type OR OLD.capabilities IS NOT NEW.capabilities OR OLD.icon IS NOT NEW.icon OR OLD.removed IS NOT NEW.removed OR OLD.disabled IS NOT NEW.disabled OR OLD.display_color IS NOT NEW.display_color OR OLD.display_brightness IS NOT NEW.display_brightness OR OLD.controlled_load_role IS NOT NEW.controlled_load_role OR OLD.contact_role IS NOT NEW.contact_role OR OLD.detached IS NOT NEW.detached BEGIN
 INSERT INTO audit_events(operation_id,entity_type,entity_id,entity_name,action,before_json,after_json)
 VALUES((SELECT operation_id FROM audit_write_context WHERE id=1),'devices',CAST(NEW.id AS TEXT),COALESCE(NEW.name, NEW.friendly_name, CAST(NEW.id AS TEXT)),'updated',audit_json(json_object('id',OLD.id,'name',OLD.name,'friendlyName',OLD.friendly_name,'source',OLD.source,'type',OLD.type,'capabilities',OLD.capabilities,'icon',OLD.icon,'removed',OLD.removed,'disabled',OLD.disabled,'displayColor',OLD.display_color,'displayBrightness',OLD.display_brightness,'controlledLoadRole',OLD.controlled_load_role,'contactRole',OLD.contact_role,'detached',OLD.detached)),audit_json(json_object('id',NEW.id,'name',NEW.name,'friendlyName',NEW.friendly_name,'source',NEW.source,'type',NEW.type,'capabilities',NEW.capabilities,'icon',NEW.icon,'removed',NEW.removed,'disabled',NEW.disabled,'displayColor',NEW.display_color,'displayBrightness',NEW.display_brightness,'controlledLoadRole',NEW.controlled_load_role,'contactRole',NEW.contact_role,'detached',NEW.detached)));
END;
CREATE TRIGGER audit_devices_deleted AFTER DELETE ON devices BEGIN
 INSERT INTO audit_events(operation_id,entity_type,entity_id,entity_name,action,before_json,after_json)
 VALUES((SELECT operation_id FROM audit_write_context WHERE id=1),'devices',CAST(OLD.id AS TEXT),COALESCE(OLD.name, OLD.friendly_name, CAST(OLD.id AS TEXT)),'deleted',audit_json(json_object('id',OLD.id,'name',OLD.name,'friendlyName',OLD.friendly_name,'source',OLD.source,'type',OLD.type,'capabilities',OLD.capabilities,'icon',OLD.icon,'removed',OLD.removed,'disabled',OLD.disabled,'displayColor',OLD.display_color,'displayBrightness',OLD.display_brightness,'controlledLoadRole',OLD.controlled_load_role,'contactRole',OLD.contact_role,'detached',OLD.detached)),audit_json('null'));
END;
CREATE VIEW audit_snapshots AS
SELECT 'automations' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'name',name,'enabled',enabled,'icon',icon,'createdBy',created_by,'definitions',definitions) AS snapshot FROM automations
UNION ALL
SELECT 'scenes' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'name',name,'icon',icon,'createdBy',created_by) AS snapshot FROM scenes
UNION ALL
SELECT 'effects' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'name',name,'icon',icon,'kind',kind,'nativeName',native_name,'loop',loop,'createdBy',created_by,'durationMs',duration_ms,'pattern',pattern) AS snapshot FROM effects
UNION ALL
SELECT 'rooms' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'name',name,'icon',icon,'createdBy',created_by) AS snapshot FROM rooms
UNION ALL
SELECT 'groups' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'friendlyName',friendly_name,'icon',icon,'createdBy',created_by,'provider',provider,'providerGroupId',provider_group_id,'removed',removed,'name',name) AS snapshot FROM groups
UNION ALL
SELECT 'devices' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'name',name,'friendlyName',friendly_name,'source',source,'type',type,'capabilities',capabilities,'icon',icon,'removed',removed,'disabled',disabled,'displayColor',display_color,'displayBrightness',display_brightness,'controlledLoadRole',controlled_load_role,'contactRole',contact_role,'detached',detached) AS snapshot FROM devices
UNION ALL
SELECT 'users' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'username',username,'name',name,'passwordHash',CASE WHEN password_hash IS NULL OR password_hash='' THEN 'unset' ELSE 'configured' END,'avatarPath',avatar_path,'theme',theme,'mustChangePassword',must_change_password,'timeFormat',time_format,'temperatureUnit',temperature_unit,'tokenVersion',token_version,'hapticsEnabled',haptics_enabled,'language',language) AS snapshot FROM users
UNION ALL
SELECT 'guests' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'name',name,'normalizedName',normalized_name,'expiresAt',expires_at,'language',language) AS snapshot FROM guests
UNION ALL
SELECT 'settings' AS entity_type, CAST(key AS TEXT) AS entity_id, json_object('key',key,'value',CASE WHEN key='jwt.secret' THEN '[redacted]' ELSE value END) AS snapshot FROM settings
UNION ALL
SELECT 'webhook_endpoints' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'name',name,'enabled',enabled,'secretHash',secret_hash,'rateLimitCount',rate_limit_count,'rateLimitWindowMs',rate_limit_window_ms,'createdBy',created_by) AS snapshot FROM webhook_endpoints
UNION ALL
SELECT 'floorplans' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'name',name) AS snapshot FROM floorplans
UNION ALL
SELECT 'zigbee2mqtt_config' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'broker',broker,'brokerIp',broker_ip,'username',username,'password',CASE WHEN password IS NULL OR password='' THEN 'unset' ELSE 'configured' END,'transport',transport,'enabled',enabled,'scanScheduleEnabled',scan_schedule_enabled,'scanHour',scan_hour,'scanMinute',scan_minute,'frontendUrl',frontend_url,'interactiveCommandsPerSecond',interactive_commands_per_second,'continuousCommandsPerSecond',continuous_commands_per_second) AS snapshot FROM zigbee2mqtt_config
UNION ALL
SELECT 'tuya_config' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'accessId',access_id,'accessSecret',CASE WHEN access_secret IS NULL OR access_secret='' THEN 'unset' ELSE 'configured' END,'region',region,'enabled',enabled) AS snapshot FROM tuya_config
UNION ALL
SELECT 'claude_config' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'token',CASE WHEN token IS NULL OR token='' THEN 'unset' ELSE 'configured' END,'enabled',enabled,'model',model) AS snapshot FROM claude_config;

ALTER TABLE devices ADD COLUMN playback TEXT;
ALTER TABLE groups ADD COLUMN multicast_blocked BOOLEAN NOT NULL DEFAULT false;
DROP TRIGGER devices_floorplan_revision;
CREATE TRIGGER remove_device_data BEFORE DELETE ON devices BEGIN
 UPDATE floorplans SET revision=revision+1, updated_at=CURRENT_TIMESTAMP WHERE id IN (
  SELECT floorplan_id FROM floorplan_placements WHERE member_type='device' AND member_id=OLD.id
  UNION SELECT floorplan_id FROM floorplan_door_bindings WHERE device_id=OLD.id);
 DELETE FROM floorplan_placements WHERE member_type='device' AND member_id=OLD.id;
 UPDATE groups SET multicast_blocked=provider_group_id IS NOT NULL WHERE id IN (SELECT group_id FROM group_members WHERE member_type='device' AND member_id=OLD.id);
 DELETE FROM room_members WHERE member_type='device' AND member_id=OLD.id;
 DELETE FROM group_members WHERE member_type='device' AND member_id=OLD.id;
 DELETE FROM active_effects WHERE target_type='device' AND target_id=OLD.id;
 DELETE FROM scene_light_overrides WHERE device_id=OLD.id;
 DELETE FROM scene_supporting_states WHERE device_id=OLD.id;
 DELETE FROM device_state_samples WHERE device_id=OLD.id;
 DELETE FROM activity_events WHERE device_id=OLD.id;
 DELETE FROM tuya_devices WHERE device_id=OLD.id;
 DELETE FROM maintenance_acknowledgements WHERE task_key IN ('battery:'||OLD.id,'posture:'||OLD.id,'firmware:'||OLD.id);
END;
CREATE TRIGGER audit_lifx_config_created AFTER INSERT ON lifx_config BEGIN
 INSERT INTO audit_events(operation_id,entity_type,entity_id,entity_name,action,before_json,after_json)
 VALUES((SELECT operation_id FROM audit_write_context WHERE id=1),'lifx_config',NEW.id,'lifx_config','created',audit_json('null'),audit_json(json_object('id',NEW.id,'addresses',NEW.addresses,'enabled',NEW.enabled)));
END;
CREATE TRIGGER audit_lifx_config_updated AFTER UPDATE ON lifx_config BEGIN
 INSERT INTO audit_events(operation_id,entity_type,entity_id,entity_name,action,before_json,after_json)
 VALUES((SELECT operation_id FROM audit_write_context WHERE id=1),'lifx_config',NEW.id,'lifx_config','updated',audit_json(json_object('id',OLD.id,'addresses',OLD.addresses,'enabled',OLD.enabled)),audit_json(json_object('id',NEW.id,'addresses',NEW.addresses,'enabled',NEW.enabled)));
END;
CREATE TRIGGER audit_lifx_config_deleted AFTER DELETE ON lifx_config BEGIN
 INSERT INTO audit_events(operation_id,entity_type,entity_id,entity_name,action,before_json,after_json)
 VALUES((SELECT operation_id FROM audit_write_context WHERE id=1),'lifx_config',OLD.id,'lifx_config','deleted',audit_json(json_object('id',OLD.id,'addresses',OLD.addresses,'enabled',OLD.enabled)),audit_json('null'));
END;
CREATE TRIGGER audit_provider_preferences_created AFTER INSERT ON provider_preferences BEGIN
 INSERT INTO audit_events(operation_id,entity_type,entity_id,entity_name,action,before_json,after_json)
 VALUES((SELECT operation_id FROM audit_write_context WHERE id=1),'provider_preferences',NEW.provider,'provider_preferences','created',audit_json('null'),audit_json(json_object('provider',NEW.provider,'autoAdd',NEW.auto_add)));
END;
CREATE TRIGGER audit_provider_preferences_updated AFTER UPDATE ON provider_preferences BEGIN
 INSERT INTO audit_events(operation_id,entity_type,entity_id,entity_name,action,before_json,after_json)
 VALUES((SELECT operation_id FROM audit_write_context WHERE id=1),'provider_preferences',NEW.provider,'provider_preferences','updated',audit_json(json_object('provider',OLD.provider,'autoAdd',OLD.auto_add)),audit_json(json_object('provider',NEW.provider,'autoAdd',NEW.auto_add)));
END;
CREATE TRIGGER audit_provider_preferences_deleted AFTER DELETE ON provider_preferences BEGIN
 INSERT INTO audit_events(operation_id,entity_type,entity_id,entity_name,action,before_json,after_json)
 VALUES((SELECT operation_id FROM audit_write_context WHERE id=1),'provider_preferences',OLD.provider,'provider_preferences','deleted',audit_json(json_object('provider',OLD.provider,'autoAdd',OLD.auto_add)),audit_json('null'));
END;
