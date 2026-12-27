CREATE TABLE audit_pending_outcomes (
    operation_id TEXT PRIMARY KEY NOT NULL REFERENCES audit_operations(id) ON DELETE CASCADE,
    status TEXT NOT NULL,
    finished_at TEXT NOT NULL
);
