
## 2024-05-28 - Secure Defaults for Role Assignments
**Vulnerability:** The `role` column in the `business_members` table lacked a default value and allowed `NULL`, risking situations where an unassigned user might inherit unintended permissions or cause authorization checks to fail insecurely.
**Learning:** Authorization and role fields in the database schema must strictly enforce the principle of least privilege using `.notNull()` with a safe `.default()` value, such as `'viewer'`.
**Prevention:** Always define explicit, restrictive defaults for authorization-related enums and enforce `NOT NULL` constraints at the database level using Drizzle ORM.
