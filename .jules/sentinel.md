## 2025-06-03 - Secure Defaults for Role-Based Access Control
**Vulnerability:** The `businessMembers` table schema lacked a safe default for the `role` field and allowed it to be null.
**Learning:** Drizzle ORM schemas must enforce secure defaults and the principle of least privilege, especially for authorization and role fields, to prevent bypasses or unexpected elevated privileges via null values. A migration must safely handle existing nulls before applying a `NOT NULL` constraint.
**Prevention:** Ensure that authorization and role fields are strictly configured with `.notNull()` and a safe `.default()` value (e.g., `'viewer'`) during schema creation.
