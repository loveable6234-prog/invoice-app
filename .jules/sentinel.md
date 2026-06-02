## 2024-05-20 - Enforce secure defaults and the principle of least privilege in Drizzle ORM schemas
**Vulnerability:** Authorization/role fields lacking not-null constraints or safe default values.
**Learning:** `businessMembers.role` in `apps/api/src/db/schema.ts` allows null values or implicit grants of higher privileges if not explicitly specified.
**Prevention:** Enforce secure defaults and the principle of least privilege in Drizzle ORM schemas by ensuring authorization and role fields are strictly `.notNull()` with a safe `.default()` value, such as `.default('viewer').notNull()`. When backfilling via migration, manually run an UPDATE statement before the ALTER COLUMN SET NOT NULL.
