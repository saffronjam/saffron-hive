ALTER TABLE activity_events ADD COLUMN detail INTEGER NOT NULL DEFAULT 0;
ALTER TABLE activity_events ADD COLUMN effect_id TEXT;
ALTER TABLE activity_events ADD COLUMN effect_name TEXT;
ALTER TABLE activity_events ADD COLUMN run_id TEXT;
ALTER TABLE activity_events ADD COLUMN event_ms INTEGER NOT NULL DEFAULT 0;

-- The timestamp includes the provider's offset and can contain a clock suffix.
WITH parts AS (
    SELECT id, substr(timestamp, 1, 19) AS wall,
           CASE WHEN substr(timestamp,20,1) = '.' THEN substr(substr(timestamp,21) || '000',1,3) ELSE '000' END AS ms,
           CASE WHEN timestamp GLOB '* [+-][0-9][0-9][0-9][0-9]*' THEN substr(timestamp,20+instr(substr(timestamp,20),' '),5) ELSE '+0000' END AS offset_text
    FROM activity_events
)
UPDATE activity_events SET event_ms = (
    SELECT CAST(strftime('%s',wall || substr(offset_text,1,3) || ':' || substr(offset_text,4,2)) AS INTEGER)*1000 + CAST(ms AS INTEGER)
    FROM parts WHERE parts.id = activity_events.id
);
-- Compare discrete fields independently of the size and contents of a colour frame.
WITH samples AS (
    SELECT id,device_id,
        CASE WHEN json_extract(payload_json,'$.state.zones') IS NOT NULL OR json_extract(payload_json,'$.origin.kind')='effect'
             THEN json_remove(payload_json,'$.origin','$.state.zones','$.state.color','$.state.brightness','$.state.colorTemp','$.state.transition')
             ELSE json_remove(payload_json,'$.origin','$.state.transition')
        END AS snapshot
    FROM activity_events WHERE type='device.state_changed' AND json_valid(payload_json)
), compared AS (
    SELECT id,snapshot,lag(snapshot) OVER (PARTITION BY device_id ORDER BY id) AS prior FROM samples
)
UPDATE activity_events SET detail=1 WHERE id IN (
    SELECT id FROM compared WHERE snapshot=prior
);
CREATE INDEX idx_activity_feed ON activity_events(id DESC) WHERE detail=0;
CREATE INDEX idx_activity_period ON activity_events(event_ms);
CREATE INDEX idx_activity_run ON activity_events(run_id,type) WHERE run_id IS NOT NULL;
CREATE INDEX idx_activity_effect ON activity_events(effect_id) WHERE effect_id IS NOT NULL;
CREATE INDEX idx_activity_observation ON activity_events(device_id,type,event_ms);
