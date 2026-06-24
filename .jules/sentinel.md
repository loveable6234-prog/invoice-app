## 2024-06-24 - Prevent Casual Deletion of Financial and Audit Records
**Vulnerability:** The `invoice_lines`, `expenses`, and `audit_log` tables had foreign keys defined with `onDelete: 'cascade'`. If a parent record (like a business or invoice) were accidentally deleted, these critical financial and security records would also be permanently and silently deleted.
**Learning:** `ON DELETE CASCADE` should never be used on financial records (invoices, payments, expenses) or security audit logs, as it violates data retention and compliance requirements.
**Prevention:** Always use `onDelete: 'restrict'` for tables that store financial data or audit trails, forcing explicit deletion processes or preventing deletion entirely.
