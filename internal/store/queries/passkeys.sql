-- name: ListPasskeys :many
SELECT * FROM passkeys WHERE user_id = ? ORDER BY created_at DESC, id;

-- name: CreatePasskey :one
INSERT INTO passkeys (id, user_id, rp_id, credential_id, credential, name)
SELECT sqlc.arg(id), users.id, sqlc.arg(rp_id), sqlc.arg(credential_id), sqlc.arg(credential), sqlc.narg(name)
FROM users WHERE users.id = sqlc.arg(user_id) AND token_version = sqlc.arg(token_version)
    AND NOT must_change_password
ON CONFLICT (credential_id) DO NOTHING
RETURNING *;

-- name: RecordPasskeyUse :execrows
UPDATE passkeys SET credential = sqlc.arg(credential), last_used_at = CURRENT_TIMESTAMP
WHERE user_id = sqlc.arg(user_id) AND credential_id = sqlc.arg(credential_id)
    AND credential = sqlc.arg(previous_credential)
    AND EXISTS (SELECT 1 FROM users WHERE users.id = passkeys.user_id
        AND token_version = sqlc.arg(token_version) AND NOT must_change_password);

-- name: RenamePasskey :one
UPDATE passkeys SET name = sqlc.narg(name), revision = revision + 1
WHERE id = sqlc.arg(id) AND user_id = sqlc.arg(user_id) AND passkeys.revision = sqlc.arg(revision)
RETURNING *;

-- name: DeletePasskey :execrows
DELETE FROM passkeys WHERE passkeys.id = sqlc.arg(id) AND user_id = sqlc.arg(user_id)
    AND passkeys.revision = sqlc.arg(revision)
    AND EXISTS (SELECT 1 FROM users WHERE users.id = passkeys.user_id
        AND token_version = sqlc.arg(token_version) AND NOT must_change_password);

-- name: RevokeUserPasskeys :exec
DELETE FROM passkeys WHERE user_id = ?;
