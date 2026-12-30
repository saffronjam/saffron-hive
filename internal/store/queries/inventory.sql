-- name: ListInventory :many
SELECT * FROM provider_inventory WHERE provider=? ORDER BY friendly_name COLLATE NOCASE,external_id;

-- name: GetInventory :one
SELECT * FROM provider_inventory WHERE provider=? AND external_id=?;

-- name: DiscoverDevice :exec
INSERT INTO provider_inventory (provider,external_id,friendly_name,type,model,capabilities)
VALUES (?,?,?,?,?,?)
ON CONFLICT(provider,external_id) DO UPDATE SET friendly_name=excluded.friendly_name,type=excluded.type,model=excluded.model,capabilities=excluded.capabilities
WHERE friendly_name!=excluded.friendly_name OR type!=excluded.type OR model!=excluded.model OR capabilities!=excluded.capabilities;

-- name: SelectDiscovery :exec
UPDATE provider_inventory SET device_id=? WHERE provider=? AND external_id=?;

-- name: GetPreference :one
SELECT * FROM provider_preferences WHERE provider=?;

-- name: SetPreference :execrows
INSERT INTO provider_preferences (provider,auto_add,revision)
SELECT sqlc.arg('provider'),sqlc.arg('auto_add'),CAST(sqlc.arg('expected_revision') AS INTEGER)+1
WHERE CAST(sqlc.arg('expected_revision') AS INTEGER)=0 OR EXISTS (SELECT 1 FROM provider_preferences WHERE provider=sqlc.arg('provider') AND revision=sqlc.arg('expected_revision'))
ON CONFLICT(provider) DO UPDATE SET auto_add=excluded.auto_add,revision=provider_preferences.revision+1 WHERE provider_preferences.revision=excluded.revision-1;

-- name: DetachDevices :exec
UPDATE devices SET detached=true, disabled=true, available=false WHERE source=?;

-- name: GetLifxConfig :one
SELECT * FROM lifx_config WHERE id=1;

-- name: DeleteLifxConfig :exec
DELETE FROM lifx_config;

-- name: SetLifxConfig :execrows
INSERT INTO lifx_config (id,revision,enabled,addresses)
SELECT 1,CAST(sqlc.arg('expected_revision') AS INTEGER)+1,sqlc.arg('enabled'),sqlc.arg('addresses')
WHERE CAST(sqlc.arg('expected_revision') AS INTEGER)=0 OR EXISTS (SELECT 1 FROM lifx_config WHERE id=1 AND revision=sqlc.arg('expected_revision'))
ON CONFLICT(id) DO UPDATE SET enabled=excluded.enabled,addresses=excluded.addresses,revision=lifx_config.revision+1 WHERE lifx_config.revision=excluded.revision-1;

-- name: DeviceDependencies :many
SELECT 'room' AS kind,r.id,r.name FROM room_members m JOIN rooms r ON r.id=m.room_id WHERE m.member_type='device' AND m.member_id=sqlc.arg('id')
UNION SELECT 'group',g.id,COALESCE(g.name,g.friendly_name,g.id) FROM group_members m JOIN groups g ON g.id=m.group_id WHERE m.member_type='device' AND m.member_id=sqlc.arg('id')
UNION SELECT 'map',p.id,p.name FROM floorplans p WHERE p.id IN (
 SELECT floorplan_id FROM floorplan_placements WHERE member_type='device' AND member_id=sqlc.arg('id')
 UNION SELECT floorplan_id FROM floorplan_door_bindings WHERE device_id=sqlc.arg('id'))
UNION SELECT 'scene',s.id,s.name FROM scenes s WHERE s.id IN (
 SELECT scene_id FROM scene_targets WHERE (target_type='device' AND target_id=sqlc.arg('id')) OR (target_type='expression' AND EXISTS (SELECT 1 FROM json_tree(expression) WHERE atom=sqlc.arg('id')))
 UNION SELECT scene_id FROM scene_light_overrides WHERE device_id=sqlc.arg('id')
 UNION SELECT scene_id FROM scene_supporting_states WHERE device_id=sqlc.arg('id'));

-- name: RemovalAutomationNodes :many
SELECT a.id,a.name,a.definitions,n.id AS node_id,n.config FROM automations a LEFT JOIN automation_nodes n ON a.id=n.automation_id;

-- name: ClearDeviceNode :exec
UPDATE automation_nodes SET config=? WHERE automation_id=? AND id=?;

-- name: InvalidateAutomation :exec
UPDATE automations SET definitions=?, enabled=false,revision=revision+1,updated_at=CURRENT_TIMESTAMP WHERE id=?;

-- name: ClearAutomationRuntime :exec
DELETE FROM automation_node_state WHERE automation_id=?;

-- name: ClearSceneTargets :exec
DELETE FROM scene_targets WHERE target_type='device' AND target_id=?;

-- name: RecordSceneRemoval :exec
UPDATE scenes SET incomplete=incomplete OR CAST(sqlc.arg('invalid') AS INTEGER),
 revision=revision+1, updated_at=CURRENT_TIMESTAMP WHERE id=sqlc.arg('id');

-- name: RemoveSelectorTarget :exec
DELETE FROM scene_targets WHERE id=?;

-- name: GetPattern :one
SELECT pattern FROM effects WHERE id=?;

-- name: SavePattern :exec
UPDATE effects SET pattern=? WHERE id=?;

-- name: SetScenePattern :exec
UPDATE scenes SET pattern_id=?, incomplete=false WHERE id=?;

-- name: GetScenePattern :one
SELECT pattern_id,incomplete FROM scenes WHERE id=?;

-- name: PatternInUse :one
SELECT EXISTS (SELECT 1 FROM scenes WHERE pattern_id=sqlc.arg('id')
 UNION SELECT 1 FROM scene_light_overrides WHERE effect_id=sqlc.arg('id')
 UNION SELECT 1 FROM automation_nodes WHERE instr(config,sqlc.arg('id'))>0
 UNION SELECT 1 FROM automations WHERE instr(definitions,sqlc.arg('id'))>0);

-- name: ForgetTuyaKeys :exec
DELETE FROM tuya_devices;

-- name: SetMulticastBlocked :exec
UPDATE groups SET multicast_blocked=sqlc.arg('blocked') WHERE id=sqlc.arg('id') AND multicast_blocked!=sqlc.arg('blocked');

-- name: SavePlayback :exec
UPDATE devices SET playback=? WHERE id=? AND disabled=false AND detached=false;

-- name: ReadPlayback :one
SELECT playback FROM devices WHERE id=?;
