## 2025-05-31 - [Secure Role Defaults for Business Members]
**Vulnerability:** Missing default and missing not-null constraints on the `role` column in the `business_members` table.
**Learning:** Drizzle ORM schema fields might silently default to null if `.notNull()` and `.default(...)` are not explicitly defined, violating the principle of least privilege in multi-tenant contexts.
**Prevention:** Enforce secure defaults and the principle of least privilege in Drizzle schemas by ensuring authorization and role fields are strictly `.notNull()` with a safe `.default()` value. Backfill migrations carefully before enforcing `.notNull()` on existing production data.
