## 2024-05-10 - Enforce Secure Defaults on Authorization Fields
**Vulnerability:** The `role` field in the `businessMembers` table was nullable, which could lead to missing or undefined authorization contexts, violating the principle of least privilege.
**Learning:** Drizzle ORM schemas must enforce strict non-null constraints with safe defaults on authorization and role fields. When adding `.notNull()` to an existing column, manually editing the generated SQL migration file to add a backfilling `UPDATE` statement is required to prevent database deployment failures due to existing `NULL` values.
**Prevention:** Always verify schema definitions for authorization fields ensuring they use `.notNull()` and an appropriate `.default()` value, and account for legacy data when altering columns.
