## 2024-05-18 - Enforce Secure Defaults for Authorization
**Vulnerability:** Missing secure defaults on authorization fields like `role` in the `business_members` table, which was nullable.
**Learning:** Nullable authorization fields can lead to unexpected behaviors or bypasses where users might assume elevated privileges by default if not explicitly handled or validated.
**Prevention:** Always enforce `.notNull()` with a safe `.default()` value (e.g., 'viewer') for critical role and permission fields in the database schema to ensure the principle of least privilege.
