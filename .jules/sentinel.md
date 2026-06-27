## 2024-05-18 - Financial and Audit Data Destruction Vulnerability
**Vulnerability:** The `businessId` foreign keys on the `expenses` and `auditLog` tables used `ON DELETE CASCADE`. If a business was deleted (either accidentally or maliciously), all associated audit logs and expense records were permanently destroyed, breaking compliance and erasing historical evidence.
**Learning:** Financial records and audit trails must never use cascading deletions. Doing so creates a critical risk of destroying legally or operationally required data and eliminating the audit trail of the deletion action itself.
**Prevention:** Always use `onDelete: 'restrict'` (or `set null` if appropriate) for foreign keys on financial, historical, or audit-related tables.
