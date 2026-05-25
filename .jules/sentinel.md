## 2024-05-18 - Missing secure default and least privilege enforcement on roles
**Vulnerability:** The `role` column in the `businessMembers` table was nullable without a secure default, potentially allowing unauthorized access or undefined states.
**Learning:** Drizzle ORM schemas must enforce secure defaults and the principle of least privilege, especially for authorization and role fields.
**Prevention:** Always ensure authorization and role fields are explicitly set with `.notNull()` and a safe `.default()` value (e.g., `'viewer'`). Additionally, when adding `.notNull()` to existing tables, manually edit the generated SQL migration to backfill existing `NULL` values.
