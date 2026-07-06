## 2024-07-06 - Prevent Accidental Deletion of Financial and Audit Records
**Vulnerability:** Financial (`expenses`) and audit (`auditLog`) records were configured to automatically cascade delete (`ON DELETE CASCADE`) when a referenced `businessId` was deleted.
**Learning:** Automatically deleting sensitive, immutable business records during operations risks permanent data loss or audit trail erasure. Even if a business is removed, critical historical, financial, or auditing logs must be preserved or handled deliberately.
**Prevention:** Financial and audit logs must ALWAYS enforce `ON DELETE RESTRICT` (or similar constraints) rather than `ON DELETE CASCADE` to prevent casual or accidental deletion of vital records.
