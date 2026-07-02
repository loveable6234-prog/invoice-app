## 2024-07-02 - Prevent Casual Deletion of Financial Records
**Vulnerability:** Financial records (`expenses`, `audit_log`) used `ON DELETE CASCADE` on foreign keys (like `businessId`).
**Learning:** Cascading deletes on financial tables pose a critical security and compliance risk, as the deletion of a parent record (like a business) could silently and irreversibly destroy associated financial, audit, or historical records, violating data retention policies.
**Prevention:** Always use `ON DELETE RESTRICT` (or similar safeguards) for financial records and audit logs to prevent casual or accidental deletion. Wait for manual intervention or soft-deletes where applicable.
