## 2024-05-15 - Unsafe ON DELETE CASCADE for Financial/Audit Records
**Vulnerability:** The `expenses` and `audit_log` tables used `ON DELETE CASCADE` on their `businessId` foreign key referencing the `businesses` table.
**Learning:** This design would cause critical financial transaction records and immutable audit log data to be permanently erased when a business record is deleted, violating both data retention compliance standards and forensic auditability requirements. Financial data must outlive the account.
**Prevention:** Financial tables and audit logs must use `ON DELETE RESTRICT` for foreign keys associated with core organizational entities to strictly prevent accidental or automated data erasure.
