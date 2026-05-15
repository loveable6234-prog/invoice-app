## 2024-05-15 - Enforce Secure Defaults on Role Fields
**Vulnerability:** The `role` column on the `business_members` table did not have a default value and allowed NULL values.
**Learning:** This breaks the principle of least privilege. In Drizzle ORM schemas, authorization and role fields should be strictly `.notNull()` with a safe `.default()` value. Also, adding `notNull()` to an existing schema requires an `UPDATE` in the migration file before the `SET NOT NULL` to avoid deployment failures on tables with existing rows.
**Prevention:** Always enforce secure defaults (`.default('viewer').notNull()`) on role or permission columns when defining Drizzle schemas.
