## 2026-05-20 - Enforce secure default for authorization roles
**Vulnerability:** The `role` column in the `businessMembers` table was nullable, potentially leading to unauthorized access if a default role was not explicitly assigned.
**Learning:** Drizzle ORM requires manual addition of an `UPDATE` statement to backfill existing `NULL` values before applying a `SET NOT NULL` constraint to avoid deployment failures on existing databases.
**Prevention:** Always enforce secure defaults (`.default()`) and the principle of least privilege (`.notNull()`) for authorization and role fields in database schemas. When adding `.notNull()` to an existing column, manually add the necessary backfill in the generated SQL migration file.
