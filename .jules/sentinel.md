## 2024-05-16 - Enforce secure defaults on authorization fields
**Vulnerability:** The `role` column in the `business_members` table lacked a `.notNull()` constraint and a default value. This meant that members could be added without a role, leading to insecure authorization default behavior and potentially unintended access privileges.
**Learning:** Authorization and role fields in Drizzle ORM schemas must be strictly defined to enforce secure defaults and the principle of least privilege.
**Prevention:** Ensure that all authorization and role fields are explicitly defined with `.notNull()` and a safe `.default()` value (e.g. `'viewer'`).
