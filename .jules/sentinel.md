## 2024-05-18 - Prevent Accidental Deletion of Financial Records
**Vulnerability:** The `expenses` and `audit_log` tables used `ON DELETE CASCADE` on their `businessId` foreign keys, risking casual or accidental deletion of critical financial and auditing records if a business record was dropped.
**Learning:** Financial records (e.g., invoices, payments, expenses, audit_log) must not use `ON DELETE CASCADE` relationships to prevent casual deletion, as preserving audit trails and financial history is legally and securely vital.
**Prevention:** Always use `ON DELETE restrict` (or omit the directive to default to restrict) for critical financial records to ensure they cannot be inadvertently deleted.
