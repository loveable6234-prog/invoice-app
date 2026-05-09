## 2024-05-24 - [Secure Defaults in Drizzle ORM Schemas]
**Vulnerability:** Business member role in schema allowed nulls and lacked a secure default.
**Learning:** Drizzle ORM schemas must enforce authorization and role fields with strictly `.notNull()` and a safe `.default()` value to ensure the principle of least privilege.
**Prevention:** Always set secure defaults and not-null constraints on authorization and role-related fields in database schemas.
