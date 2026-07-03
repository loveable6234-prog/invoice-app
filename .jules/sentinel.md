## 2024-03-24 - ON DELETE CASCADE on Financial and Audit Records
**Vulnerability:** Financial records (`expenses`) and audit logs (`auditLog`) were using `ON DELETE CASCADE` relationships to `businesses`.
**Learning:** This is a data loss and non-repudiation risk. Deleting a parent business would silently and unrecoverably delete all associated financial transactions and audit logs, violating accounting principles and security audit requirements.
**Prevention:** Always use `onDelete: 'restrict'` for financial records (invoices, payments, expenses) and audit logs to prevent casual deletion and maintain historical integrity.
