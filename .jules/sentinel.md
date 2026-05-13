## 2026-05-13 - Enforce Secure Defaults on Role Columns
**Vulnerability:** Missing NOT NULL constraint and default value on the business_members role column, potentially allowing members to be created with a NULL role.
**Learning:** The schema lacked enforcement of the principle of least privilege for new business members.
**Prevention:** Ensure authorization and role fields are strictly `.notNull()` with a safe `.default()` value in Drizzle ORM schemas.
