## 2024-06-28 - [Financial/Audit Record Deletion Risk]
**Vulnerability:** The `expenses` and `audit_log` tables in the database schema used `ON DELETE CASCADE` for their foreign key relationship to `businesses`.
**Learning:** Financial and audit records must not use cascading deletes, as this allows critical historical data to be casually and irreversibly deleted if a related business record is removed.
**Prevention:** Always use `ON DELETE RESTRICT` for foreign keys on financial (e.g., invoices, payments, expenses) and audit log tables to enforce data integrity and prevent accidental data loss.
