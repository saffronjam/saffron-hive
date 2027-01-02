CREATE TABLE scene_excluded_devices (
    scene_id TEXT NOT NULL REFERENCES scenes(id) ON DELETE CASCADE,
    device_id TEXT NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
    PRIMARY KEY (scene_id, device_id)
);

CREATE TRIGGER audit_scene_excluded_devices_created AFTER INSERT ON scene_excluded_devices BEGIN
    INSERT INTO audit_events(operation_id, entity_type, entity_id, entity_name, action, before_json, after_json)
    VALUES ((SELECT operation_id FROM audit_write_context WHERE id=1), 'scene_excluded_devices',
        NEW.scene_id || ':' || NEW.device_id, COALESCE((SELECT name FROM scenes WHERE id=NEW.scene_id), NEW.scene_id),
        'created', audit_json('null'), audit_json(json_object('sceneId', NEW.scene_id, 'deviceId', NEW.device_id)));
END;

CREATE TRIGGER audit_scene_excluded_devices_deleted AFTER DELETE ON scene_excluded_devices BEGIN
    INSERT INTO audit_events(operation_id, entity_type, entity_id, entity_name, action, before_json, after_json)
    VALUES ((SELECT operation_id FROM audit_write_context WHERE id=1), 'scene_excluded_devices',
        OLD.scene_id || ':' || OLD.device_id, COALESCE((SELECT name FROM scenes WHERE id=OLD.scene_id), OLD.scene_id),
        'deleted', audit_json(json_object('sceneId', OLD.scene_id, 'deviceId', OLD.device_id)), audit_json('null'));
END;
