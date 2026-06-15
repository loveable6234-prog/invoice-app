## 2024-06-15 - [Financial Data Retention]
**Vulnerability:** The `expenses` and `audit_log` tables were configured with `ON DELETE CASCADE` on their `businessId` foreign keys, risking accidental deletion of critical financial and audit records if a related entity was deleted.
**Learning:** Financial records and audit logs should never be casually deleted to maintain compliance and traceability.
**Prevention:** Always use `onDelete: 'restrict'` for core financial records and audit tables, except for strictly necessary cascading cleanup.
