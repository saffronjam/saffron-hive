-- name: UpsertTuyaDevice :exec
INSERT INTO tuya_devices (device_id, local_key, protocol_version, lan_ip, product_id)
VALUES (?, ?, ?, ?, ?)
ON CONFLICT(device_id) DO UPDATE SET
    local_key  = excluded.local_key,
    product_id = excluded.product_id;

-- name: ListTuyaDevices :many
SELECT device_id, local_key, protocol_version, lan_ip, product_id
FROM tuya_devices;

-- name: UpdateTuyaAddress :exec
UPDATE tuya_devices
SET lan_ip = sqlc.arg(lan_ip), protocol_version = sqlc.arg(protocol_version)
WHERE device_id = sqlc.arg(device_id)
  AND (lan_ip <> sqlc.arg(lan_ip) OR protocol_version <> sqlc.arg(protocol_version));
