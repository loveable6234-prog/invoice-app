## 2024-06-09 - Casual Deletion Risk in Financial/Audit Records
**Vulnerability:** Core domain tables for financial records (`expenses`) and security logs (`audit_log`) were configured with `ON DELETE CASCADE` foreign keys to the parent `businesses` table.
**Learning:** Using cascading deletes on critical data tables creates a severe risk of accidental, irrecoverable data loss. Financial compliance and security auditing require immutable records that should ideally use soft deletes or strict foreign key constraints.
**Prevention:** Always use `onDelete: 'restrict'` or `onDelete: 'set null'` (depending on domain logic) for tables containing financial, billing, or audit data. Prevent cascading deletes on these tables.
