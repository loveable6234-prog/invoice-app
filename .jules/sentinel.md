## 2024-06-25 - ON DELETE RESTRICT for critical records
**Vulnerability:** Found `ON DELETE CASCADE` on `expenses` and `auditLog` tables linked to `businessId`. If a business record is deleted, it would implicitly delete these records.
**Learning:** Financial and audit logs must never use cascading deletions. They are meant to be immutable logs for historical tracking and compliance.
**Prevention:** Use `onDelete: 'restrict'` for references on financial data and audit logs to enforce manual intervention and preserve history.