## 2024-05-29 - [Fix nullable role field missing least privilege default]
**Vulnerability:** The `role` field in the `businessMembers` table allowed `NULL` values and lacked a safe default.
**Learning:** Permitting null values for authorization fields can lead to bypassed checks, undefined application behavior, and privilege escalation.
**Prevention:** Always enforce strict `.notNull()` constraints and use `.default('least_privileged_role')` (like 'viewer') for critical authorization-related database fields.
