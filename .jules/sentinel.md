## 2024-05-08 - [Enforce Secure Default for Roles]
**Vulnerability:** Business member roles were nullable without a default value in the database schema.
**Learning:** Nullable authorization roles can lead to unintended privileges if the application expects a specific role or incorrectly evaluates null, potentially causing authorization bypasses.
**Prevention:** Always use `.notNull()` and a secure default (e.g. `.default('viewer')`) for fields that dictate authorization or permissions to ensure the principle of least privilege.
