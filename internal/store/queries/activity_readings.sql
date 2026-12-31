-- name: ActivityReadings :many
WITH readings AS (
    SELECT id,device_id,recorded_at,numeric_value,
        CASE CAST(sqlc.arg('comparison') AS TEXT)
            WHEN 'GT' THEN numeric_value > CAST(sqlc.arg('threshold') AS REAL)
            WHEN 'LT' THEN numeric_value < CAST(sqlc.arg('threshold') AS REAL)
            WHEN 'GTE' THEN numeric_value >= CAST(sqlc.arg('threshold') AS REAL)
            WHEN 'LTE' THEN numeric_value <= CAST(sqlc.arg('threshold') AS REAL)
            WHEN 'EQ' THEN numeric_value = CAST(sqlc.arg('threshold') AS REAL)
            WHEN 'NE' THEN numeric_value != CAST(sqlc.arg('threshold') AS REAL)
            ELSE 1
        END AS matched
    FROM device_state_samples
    WHERE device_id IN (SELECT value FROM json_each(CAST(sqlc.arg('devices') AS TEXT)))
    AND field=sqlc.arg('field') AND numeric_value IS NOT NULL
    AND recorded_at >= CAST(sqlc.arg('start_at') AS TEXT) AND recorded_at < CAST(sqlc.arg('end_at') AS TEXT)
), totals AS (
    SELECT CAST(count(*) AS INTEGER) AS samples, CAST(count(DISTINCT device_id) AS INTEGER) AS sources,
        CAST(count(*) FILTER(WHERE matched) AS INTEGER) AS matches,
        CAST(coalesce(min(numeric_value) FILTER(WHERE matched),0) AS REAL) AS minimum,
        CAST(coalesce(max(numeric_value) FILTER(WHERE matched),0) AS REAL) AS maximum
    FROM readings
), page AS (
    SELECT * FROM readings WHERE matched AND id < sqlc.arg('before_id') ORDER BY id DESC LIMIT sqlc.arg('page_size')
)
SELECT totals.*, CAST(coalesce(page.id,0) AS INTEGER) AS sample_id,
       CAST(coalesce(page.device_id,'') AS TEXT) AS source_id,
       CAST(coalesce(page.recorded_at,'') AS TEXT) AS at_time,
       CAST(coalesce(page.numeric_value,0) AS REAL) AS reading
FROM totals LEFT JOIN page ON 1 ORDER BY page.id DESC;

-- name: ActivityStateGaps :many
-- A repeated value after reconnect may only appear in the raw reports.
WITH gaps AS (
    SELECT a.device_id, a.event_ms, (
        SELECT b.id FROM activity_events b
        WHERE b.device_id=a.device_id AND b.type='device.state_changed'
          AND b.event_ms>=a.event_ms AND b.event_ms<sqlc.arg('end_ms') AND b.id>a.id
          AND json_valid(b.payload_json)
          AND json_extract(b.payload_json, '$.state.' || CAST(sqlc.arg('field') AS TEXT)) IS NOT NULL
        ORDER BY b.event_ms,b.id LIMIT 1
    ) AS sample_id
    FROM activity_events a
    WHERE a.type='device.availability_changed' AND a.payload_json='false'
      AND a.device_id IN (SELECT value FROM json_each(CAST(sqlc.arg('devices') AS TEXT)))
      AND a.event_ms<sqlc.arg('end_ms')
)
SELECT CAST(g.device_id AS TEXT) AS source_id, g.event_ms AS offline_ms,
       CAST(coalesce(s.event_ms,0) AS INTEGER) AS resumed_ms,
       CAST(coalesce(json_extract(s.payload_json, '$.state.' || CAST(sqlc.arg('field') AS TEXT)),'') AS TEXT) AS state_value
FROM gaps g LEFT JOIN activity_events s ON s.id=g.sample_id
WHERE s.event_ms IS NULL OR s.event_ms>=sqlc.arg('start_ms');

-- name: ActivityRecordedFields :many
-- Probe the device/field index once per pair, independent of sample volume.
SELECT d.id AS device_id, CAST(f.value AS TEXT) AS field_name
FROM devices d CROSS JOIN json_each(CAST(sqlc.arg('fields') AS TEXT)) f
WHERE EXISTS (
    SELECT 1 FROM device_state_samples s
    WHERE s.device_id=d.id AND s.field=f.value
);
