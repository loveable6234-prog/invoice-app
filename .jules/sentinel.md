## 2024-06-10 - [Financial Records Cascading Deletions]
**Vulnerability:** Financial records (e.g. invoices, estimates, expenses, invoiceLines, estimateLines, invoiceEvents) are using `onDelete: 'cascade'` for business relations and invoice relations.
**Learning:** Financial records should be retained for auditing and legal reasons. Cascading deletions can cause permanent data loss of sensitive financial history. Memory clearly states: "Financial records (e.g., invoices, payments, expenses, audit_log) must not use `ON DELETE CASCADE` relationships to prevent casual deletion."
**Prevention:** Change all cascading deletions on critical financial domain tables to `restrict` or soft deletes where appropriate.
