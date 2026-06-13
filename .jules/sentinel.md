## 2024-05-18 - Prevented Casual Deletion of Financial and Audit Records
**Vulnerability:** The `expenses` and `audit_log` tables had cascading deletes (`onDelete: 'cascade'`) configured for their reference to the `businesses` table. This is a critical data loss risk as deleting a business could unintentionally wipe out financial transaction histories and security logs, which might be required for compliance and auditing.
**Learning:** Financial records and security logs should never be casually deleted via foreign key cascades. Doing so violates standard accounting principles and destroys audit trails.
**Prevention:** Always use `onDelete: 'restrict'` or soft deletes (`deleted_at` column) for critical entities like invoices, expenses, payments, and audit logs.
