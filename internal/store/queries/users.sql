-- name: CreateUser :exec
INSERT INTO users (id, username, name, password_hash, must_change_password)
VALUES (?, ?, ?, ?, ?);

-- name: GetUserByID :one
SELECT revision, id, username, name, password_hash, avatar_path, theme, time_format, temperature_unit, haptics_enabled, language, must_change_password, token_version, created_at
FROM users
WHERE id = ?;

-- name: GetUserByUsername :one
SELECT revision, id, username, name, password_hash, avatar_path, theme, time_format, temperature_unit, haptics_enabled, language, must_change_password, token_version, created_at
FROM users
WHERE username = ?;

-- name: ListUsers :many
SELECT revision, id, username, name, password_hash, avatar_path, theme, time_format, temperature_unit, haptics_enabled, language, must_change_password, token_version, created_at
FROM users
ORDER BY created_at ASC;

-- name: CountUsers :one
SELECT COUNT(*) FROM users;

-- name: UpdateUserProfile :execrows
-- Partial update of mutable profile fields. Nil narg values leave their column
-- untouched. avatar_path can be set to a value here but cannot be cleared to
-- NULL; use ClearUserAvatar for that (COALESCE cannot distinguish "leave alone"
-- from "set to NULL"). theme is constrained by a CHECK in the migration.
UPDATE users SET
 revision=revision+1,
    name             = COALESCE(sqlc.narg('name'),             name),
    theme            = COALESCE(sqlc.narg('theme'),            theme),
    time_format      = COALESCE(sqlc.narg('time_format'),      time_format),
    temperature_unit = COALESCE(sqlc.narg('temperature_unit'), temperature_unit),
    haptics_enabled   = COALESCE(sqlc.narg('haptics_enabled'),   haptics_enabled),
    language          = COALESCE(sqlc.narg('language'),          language)
WHERE id = sqlc.arg('id') AND revision=sqlc.arg('expected_revision');

-- name: ClearUserAvatar :exec
UPDATE users SET avatar_path = NULL, revision=revision+1 WHERE id = ?;

-- name: UpdateUserPasswordHash :exec
UPDATE users SET password_hash = ? WHERE id = ?;

-- name: CompleteFirstPasswordChange :execrows
-- Sets a fresh password hash and clears the must_change_password flag in one
-- statement. The WHERE clause guards against use outside the forced-change
-- flow: only rows where the flag is currently set will be updated.
UPDATE users
SET password_hash = sqlc.arg('password_hash'),
    must_change_password = false, token_version = token_version + 1
WHERE id = sqlc.arg('id') AND must_change_password = true;

-- name: ResetUserPassword :execrows
UPDATE users SET password_hash = sqlc.arg(password_hash), must_change_password = true,
    token_version = token_version + 1
WHERE id = sqlc.arg(id);

-- name: DeleteUser :exec
DELETE FROM users WHERE id = ?;

-- name: BatchDeleteUsers :execrows
DELETE FROM users
WHERE id IN (SELECT value FROM json_each(CAST(sqlc.arg('ids_json') AS TEXT)));

-- name: GetUserAvatarPath :one
SELECT avatar_path FROM users WHERE id = ?;

-- name: GetUserAvatarPathsByIDs :many
SELECT id, avatar_path FROM users
WHERE id IN (SELECT value FROM json_each(CAST(sqlc.arg('ids_json') AS TEXT)));

-- name: BumpUserTokenVersion :exec
-- Invalidates every JWT previously issued for this user by incrementing the
-- token_version column. The auth middleware refuses tokens whose embedded
-- version no longer matches the row, so existing sessions are revoked the
-- next time they hit the API. Bumped automatically on password change /
-- reset, and exposed via forceLogoutAllSessions for explicit revocation.
UPDATE users SET token_version = token_version + 1 WHERE id = ?;

-- name: SetUserAvatar :exec
UPDATE users SET avatar_path=?, revision=revision+1 WHERE id=?;
