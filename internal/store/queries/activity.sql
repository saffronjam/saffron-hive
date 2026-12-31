-- name: InsertActivityEvent :execlastid
INSERT INTO activity_events (
    type, timestamp, payload_json,
    device_id, device_name, device_type, room_id, room_name,
    scene_id, scene_name, automation_id, automation_name,
    webhook_id, webhook_name, detail, effect_id, effect_name, run_id, event_ms
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);

-- name: QueryActivityEvents :many
SELECT a.* FROM activity_events a
WHERE (CAST(sqlc.arg('advanced') AS INTEGER)=1 OR (
    a.detail=0 AND a.type NOT IN ('command.requested','command.dispatched','command.confirmed','automation.node_activated')
))
  AND (CAST(sqlc.arg('advanced') AS INTEGER)=1 OR a.type <> 'effect.started' OR NOT EXISTS (
        SELECT 1 FROM activity_events e WHERE e.run_id=a.run_id AND e.type='effect.ended'
        AND e.event_ms < sqlc.arg('until_ms')
        AND (CAST(sqlc.arg('types_json') AS TEXT)='[]' OR e.type IN (SELECT value FROM json_each(CAST(sqlc.arg('types_json') AS TEXT))))
    ))
  AND (CAST(sqlc.arg('types_json') AS TEXT)='[]' OR a.type IN (SELECT value FROM json_each(CAST(sqlc.arg('types_json') AS TEXT))))
  AND (CAST(sqlc.arg('devices_json') AS TEXT)='[]' OR a.device_id IN (SELECT value FROM json_each(CAST(sqlc.arg('devices_json') AS TEXT))))
  AND (CAST(sqlc.arg('rooms_json') AS TEXT)='[]' OR a.room_id IN (SELECT value FROM json_each(CAST(sqlc.arg('rooms_json') AS TEXT))))
  AND (CAST(sqlc.arg('scenes_json') AS TEXT)='[]' OR a.scene_id IN (SELECT value FROM json_each(CAST(sqlc.arg('scenes_json') AS TEXT))))
  AND (CAST(sqlc.arg('automations_json') AS TEXT)='[]' OR a.automation_id IN (SELECT value FROM json_each(CAST(sqlc.arg('automations_json') AS TEXT))))
  AND (CAST(sqlc.arg('webhooks_json') AS TEXT)='[]' OR a.webhook_id IN (SELECT value FROM json_each(CAST(sqlc.arg('webhooks_json') AS TEXT))))
  AND (CAST(sqlc.arg('effects_json') AS TEXT)='[]' OR a.effect_id IN (SELECT value FROM json_each(CAST(sqlc.arg('effects_json') AS TEXT))))
  AND a.event_ms >= sqlc.arg('since_ms') AND a.event_ms < sqlc.arg('until_ms')
  AND a.id < sqlc.arg('before_id') AND a.id > sqlc.arg('after_id')
  AND (CAST(sqlc.arg('search') AS TEXT)='' OR instr(lower(
       a.type || ' ' || coalesce(a.device_name,'') || ' ' || coalesce(a.room_name,'') || ' ' ||
       coalesce(a.scene_name,'') || ' ' || coalesce(a.automation_name,'') || ' ' ||
       coalesce(a.webhook_name,'') || ' ' || coalesce(a.effect_name,'') || ' ' || a.payload_json
  ), lower(sqlc.arg('search'))) > 0 OR a.type IN (SELECT value FROM json_each(CAST(sqlc.arg('labels_json') AS TEXT))))
ORDER BY a.id DESC
LIMIT CAST(sqlc.arg('lim') AS INTEGER);

-- name: ReplayActivityEvents :many
SELECT a.* FROM activity_events a
WHERE (CAST(sqlc.arg('advanced') AS INTEGER)=1 OR (
    a.detail=0 AND a.type NOT IN ('command.requested','command.dispatched','command.confirmed','automation.node_activated')
))
  AND (CAST(sqlc.arg('advanced') AS INTEGER)=1 OR a.type <> 'effect.started' OR NOT EXISTS (
        SELECT 1 FROM activity_events e WHERE e.run_id=a.run_id AND e.type='effect.ended'
        AND e.event_ms < sqlc.arg('until_ms')
        AND (CAST(sqlc.arg('types_json') AS TEXT)='[]' OR e.type IN (SELECT value FROM json_each(CAST(sqlc.arg('types_json') AS TEXT))))
    ))
  AND (CAST(sqlc.arg('types_json') AS TEXT)='[]' OR a.type IN (SELECT value FROM json_each(CAST(sqlc.arg('types_json') AS TEXT))))
  AND (CAST(sqlc.arg('devices_json') AS TEXT)='[]' OR a.device_id IN (SELECT value FROM json_each(CAST(sqlc.arg('devices_json') AS TEXT))))
  AND (CAST(sqlc.arg('rooms_json') AS TEXT)='[]' OR a.room_id IN (SELECT value FROM json_each(CAST(sqlc.arg('rooms_json') AS TEXT))))
  AND (CAST(sqlc.arg('scenes_json') AS TEXT)='[]' OR a.scene_id IN (SELECT value FROM json_each(CAST(sqlc.arg('scenes_json') AS TEXT))))
  AND (CAST(sqlc.arg('automations_json') AS TEXT)='[]' OR a.automation_id IN (SELECT value FROM json_each(CAST(sqlc.arg('automations_json') AS TEXT))))
  AND (CAST(sqlc.arg('webhooks_json') AS TEXT)='[]' OR a.webhook_id IN (SELECT value FROM json_each(CAST(sqlc.arg('webhooks_json') AS TEXT))))
  AND (CAST(sqlc.arg('effects_json') AS TEXT)='[]' OR a.effect_id IN (SELECT value FROM json_each(CAST(sqlc.arg('effects_json') AS TEXT))))
  AND a.event_ms >= sqlc.arg('since_ms') AND a.event_ms < sqlc.arg('until_ms')
  AND a.id < sqlc.arg('before_id') AND a.id > sqlc.arg('after_id')
  AND (CAST(sqlc.arg('search') AS TEXT)='' OR instr(lower(
       a.type || ' ' || coalesce(a.device_name,'') || ' ' || coalesce(a.room_name,'') || ' ' ||
       coalesce(a.scene_name,'') || ' ' || coalesce(a.automation_name,'') || ' ' ||
       coalesce(a.webhook_name,'') || ' ' || coalesce(a.effect_name,'') || ' ' || a.payload_json
  ), lower(sqlc.arg('search'))) > 0 OR a.type IN (SELECT value FROM json_each(CAST(sqlc.arg('labels_json') AS TEXT))))
ORDER BY a.id ASC
LIMIT CAST(sqlc.arg('lim') AS INTEGER);

-- name: CountActivityEvents :one
SELECT count(*) FROM activity_events a
WHERE (CAST(sqlc.arg('advanced') AS INTEGER)=1 OR (
    a.detail=0 AND a.type NOT IN ('command.requested','command.dispatched','command.confirmed','automation.node_activated')
))
  AND (CAST(sqlc.arg('advanced') AS INTEGER)=1 OR a.type <> 'effect.started' OR NOT EXISTS (
        SELECT 1 FROM activity_events e WHERE e.run_id=a.run_id AND e.type='effect.ended'
        AND e.event_ms < sqlc.arg('until_ms')
        AND (CAST(sqlc.arg('types_json') AS TEXT)='[]' OR e.type IN (SELECT value FROM json_each(CAST(sqlc.arg('types_json') AS TEXT))))
    ))
  AND (CAST(sqlc.arg('types_json') AS TEXT)='[]' OR a.type IN (SELECT value FROM json_each(CAST(sqlc.arg('types_json') AS TEXT))))
  AND (CAST(sqlc.arg('devices_json') AS TEXT)='[]' OR a.device_id IN (SELECT value FROM json_each(CAST(sqlc.arg('devices_json') AS TEXT))))
  AND (CAST(sqlc.arg('rooms_json') AS TEXT)='[]' OR a.room_id IN (SELECT value FROM json_each(CAST(sqlc.arg('rooms_json') AS TEXT))))
  AND (CAST(sqlc.arg('scenes_json') AS TEXT)='[]' OR a.scene_id IN (SELECT value FROM json_each(CAST(sqlc.arg('scenes_json') AS TEXT))))
  AND (CAST(sqlc.arg('automations_json') AS TEXT)='[]' OR a.automation_id IN (SELECT value FROM json_each(CAST(sqlc.arg('automations_json') AS TEXT))))
  AND (CAST(sqlc.arg('webhooks_json') AS TEXT)='[]' OR a.webhook_id IN (SELECT value FROM json_each(CAST(sqlc.arg('webhooks_json') AS TEXT))))
  AND (CAST(sqlc.arg('effects_json') AS TEXT)='[]' OR a.effect_id IN (SELECT value FROM json_each(CAST(sqlc.arg('effects_json') AS TEXT))))
  AND a.event_ms >= sqlc.arg('since_ms') AND a.event_ms < sqlc.arg('until_ms')
  AND a.id < sqlc.arg('before_id') AND a.id > sqlc.arg('after_id')
  AND (CAST(sqlc.arg('search') AS TEXT)='' OR instr(lower(
       a.type || ' ' || coalesce(a.device_name,'') || ' ' || coalesce(a.room_name,'') || ' ' ||
       coalesce(a.scene_name,'') || ' ' || coalesce(a.automation_name,'') || ' ' ||
       coalesce(a.webhook_name,'') || ' ' || coalesce(a.effect_name,'') || ' ' || a.payload_json
  ), lower(sqlc.arg('search'))) > 0 OR a.type IN (SELECT value FROM json_each(CAST(sqlc.arg('labels_json') AS TEXT))));

-- name: PruneActivityEventsOlderThan :execrows
DELETE FROM activity_events WHERE event_ms < ?;

-- name: ActivityBounds :one
SELECT CAST(COALESCE(MIN(id),0) AS INTEGER) AS first_id, CAST(COALESCE(MAX(id),0) AS INTEGER) AS last_id FROM activity_events;
