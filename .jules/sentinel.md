## 2026-06-12 - Prevent Casual Deletion of Financial and Audit Records
**Vulnerability:** Financial (`expenses`) and audit (`audit_log`) records used `ON DELETE CASCADE` for their `businessId` foreign keys, risking casual loss of sensitive historical data if a business entity was deleted.
**Learning:** For SaaS applications, financial and audit logs must maintain data integrity. Deleting a business shouldn't silently cascade and permanently erase its historical billing, expense, or audit data without specific safeguards or compliance checks.
**Prevention:** Use `onDelete: 'restrict'` or soft deletes (`deleted_at`) for critical financial and audit domain tables instead of `onDelete: 'cascade'`.
