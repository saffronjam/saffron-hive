DROP VIEW audit_snapshots;
DROP TRIGGER audit_zigbee2mqtt_config_created;
DROP TRIGGER audit_zigbee2mqtt_config_updated;
DROP TRIGGER audit_zigbee2mqtt_config_deleted;

ALTER TABLE zigbee2mqtt_config ADD COLUMN broker_ip TEXT NOT NULL DEFAULT '';
ALTER TABLE zigbee2mqtt_config ADD COLUMN transport TEXT NOT NULL DEFAULT 'TCP'
    CHECK (transport IN ('TCP', 'TLS', 'WS', 'WSS'));
UPDATE zigbee2mqtt_config SET transport = 'WSS' WHERE use_wss;
ALTER TABLE zigbee2mqtt_config DROP COLUMN use_wss;

CREATE VIEW audit_snapshots AS
SELECT 'automations' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'name',name,'enabled',enabled,'icon',icon,'createdBy',created_by,'definitions',definitions) AS snapshot FROM automations
UNION ALL
SELECT 'scenes' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'name',name,'icon',icon,'createdBy',created_by) AS snapshot FROM scenes
UNION ALL
SELECT 'effects' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'name',name,'icon',icon,'kind',kind,'nativeName',native_name,'loop',loop,'createdBy',created_by,'durationMs',duration_ms) AS snapshot FROM effects
UNION ALL
SELECT 'rooms' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'name',name,'icon',icon,'createdBy',created_by) AS snapshot FROM rooms
UNION ALL
SELECT 'groups' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'friendlyName',friendly_name,'icon',icon,'createdBy',created_by,'provider',provider,'providerGroupId',provider_group_id,'removed',removed,'name',name) AS snapshot FROM groups
UNION ALL
SELECT 'devices' AS entity_type, CAST(id AS TEXT) AS entity_id, json_object('id',id,'name',name,'friendlyName',friendly_name,'source',source,'type',type,'capabilities',capabilities,'icon',icon,'removed',removed,'disabled',disabled,'displayColor',display_color,'displayBrightness',display_brightness,'controlledLoadRole',controlled_load_role,'contactRole',contact_role,'deleted',deleted) AS snapshot FROM devices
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

CREATE TRIGGER audit_zigbee2mqtt_config_created AFTER INSERT ON zigbee2mqtt_config BEGIN
 INSERT INTO audit_events(operation_id,entity_type,entity_id,entity_name,action,before_json,after_json)
 VALUES((SELECT operation_id FROM audit_write_context WHERE id=1),'zigbee2mqtt_config',CAST(NEW.id AS TEXT),CAST(NEW.id AS TEXT),'created',audit_json('null'),audit_json(json_object('id',NEW.id,'broker',NEW.broker,'brokerIp',NEW.broker_ip,'username',NEW.username,'password',CASE WHEN NEW.password IS NULL OR NEW.password='' THEN 'unset' ELSE 'configured' END,'transport',NEW.transport,'enabled',NEW.enabled,'scanScheduleEnabled',NEW.scan_schedule_enabled,'scanHour',NEW.scan_hour,'scanMinute',NEW.scan_minute,'frontendUrl',NEW.frontend_url,'interactiveCommandsPerSecond',NEW.interactive_commands_per_second,'continuousCommandsPerSecond',NEW.continuous_commands_per_second)));
END;
CREATE TRIGGER audit_zigbee2mqtt_config_updated AFTER UPDATE ON zigbee2mqtt_config WHEN OLD.id IS NOT NEW.id OR OLD.broker IS NOT NEW.broker OR OLD.username IS NOT NEW.username OR OLD.password IS NOT NEW.password OR OLD.broker_ip IS NOT NEW.broker_ip OR OLD.transport IS NOT NEW.transport OR OLD.enabled IS NOT NEW.enabled OR OLD.scan_schedule_enabled IS NOT NEW.scan_schedule_enabled OR OLD.scan_hour IS NOT NEW.scan_hour OR OLD.scan_minute IS NOT NEW.scan_minute OR OLD.frontend_url IS NOT NEW.frontend_url OR OLD.interactive_commands_per_second IS NOT NEW.interactive_commands_per_second OR OLD.continuous_commands_per_second IS NOT NEW.continuous_commands_per_second BEGIN
 INSERT INTO audit_events(operation_id,entity_type,entity_id,entity_name,action,before_json,after_json)
 VALUES((SELECT operation_id FROM audit_write_context WHERE id=1),'zigbee2mqtt_config',CAST(NEW.id AS TEXT),CAST(NEW.id AS TEXT),'updated',audit_json(json_object('id',OLD.id,'broker',OLD.broker,'brokerIp',OLD.broker_ip,'username',OLD.username,'password',CASE WHEN OLD.password IS NULL OR OLD.password='' THEN 'unset' ELSE 'configured' END,'transport',OLD.transport,'enabled',OLD.enabled,'scanScheduleEnabled',OLD.scan_schedule_enabled,'scanHour',OLD.scan_hour,'scanMinute',OLD.scan_minute,'frontendUrl',OLD.frontend_url,'interactiveCommandsPerSecond',OLD.interactive_commands_per_second,'continuousCommandsPerSecond',OLD.continuous_commands_per_second)),audit_json(json_object('id',NEW.id,'broker',NEW.broker,'brokerIp',NEW.broker_ip,'username',NEW.username,'password',CASE WHEN OLD.password IS NOT NEW.password THEN '[changed]' ELSE CASE WHEN NEW.password IS NULL OR NEW.password='' THEN 'unset' ELSE 'configured' END END,'transport',NEW.transport,'enabled',NEW.enabled,'scanScheduleEnabled',NEW.scan_schedule_enabled,'scanHour',NEW.scan_hour,'scanMinute',NEW.scan_minute,'frontendUrl',NEW.frontend_url,'interactiveCommandsPerSecond',NEW.interactive_commands_per_second,'continuousCommandsPerSecond',NEW.continuous_commands_per_second)));
END;
CREATE TRIGGER audit_zigbee2mqtt_config_deleted AFTER DELETE ON zigbee2mqtt_config BEGIN
 INSERT INTO audit_events(operation_id,entity_type,entity_id,entity_name,action,before_json,after_json)
 VALUES((SELECT operation_id FROM audit_write_context WHERE id=1),'zigbee2mqtt_config',CAST(OLD.id AS TEXT),CAST(OLD.id AS TEXT),'deleted',audit_json(json_object('id',OLD.id,'broker',OLD.broker,'brokerIp',OLD.broker_ip,'username',OLD.username,'password',CASE WHEN OLD.password IS NULL OR OLD.password='' THEN 'unset' ELSE 'configured' END,'transport',OLD.transport,'enabled',OLD.enabled,'scanScheduleEnabled',OLD.scan_schedule_enabled,'scanHour',OLD.scan_hour,'scanMinute',OLD.scan_minute,'frontendUrl',OLD.frontend_url,'interactiveCommandsPerSecond',OLD.interactive_commands_per_second,'continuousCommandsPerSecond',OLD.continuous_commands_per_second)),audit_json('null'));
END;
