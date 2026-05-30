## 2024-05-30 - Fix authorization bypass risk by enforcing secure defaults on roles
**Vulnerability:** The `role` column in the `businessMembers` table was nullable without a secure default.
**Learning:** If a role is not explicitly set, authorization logic might default to a non-restrictive path or fail open, causing potential privilege escalation or authorization bypass.
**Prevention:** Enforce secure defaults and the principle of least privilege in schemas by ensuring authorization and role fields are strictly `.notNull()` with a safe `.default()` value (e.g., 'viewer').
