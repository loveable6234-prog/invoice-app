## 2024-05-18 - Missing Null Constraint on Role
**Vulnerability:** The `role` column in the `businessMembers` table in Drizzle ORM schema did not enforce `.notNull()` and lacked a default value, potentially allowing a null role and bypassing authorization checks.
**Learning:** Drizzle columns meant to define authorization access can accidentally be left nullable if not explicitly configured with `.notNull()`.
**Prevention:** Enforce secure defaults and the principle of least privilege in Drizzle ORM schemas by ensuring authorization and role fields are strictly `.notNull()` with a safe `.default()` value (e.g., `'viewer'`).
