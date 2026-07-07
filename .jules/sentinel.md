## 2026-07-07 - [Enforce Strict Hard-Delete Protections on Financial/Audit Records]
**Vulnerability:** Financial records (expenses) and audit logs used `ON DELETE CASCADE` for their foreign key relationships to businesses, risking accidental or casual data deletion of critical records.
**Learning:** Relying solely on application-level soft deletes (e.g., `deleted_at`) is insufficient; the database schema must strictly enforce protections.
**Prevention:** Financial and audit records must use `ON DELETE RESTRICT` (never CASCADE) for foreign key relationships (like `businessId`) to prevent cascading hard deletions at the schema level.
