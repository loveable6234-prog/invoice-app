## 2024-06-07 - Ensure audit trails cannot be cascade deleted
**Vulnerability:** Audit logs, expenses and other financial records were configured with `ON DELETE CASCADE` foreign key references.
**Learning:** Using `CASCADE` on audit/financial records introduces a serious vulnerability where deletion of a parent entity could silently wipe out essential audit trails and financial history.
**Prevention:** Always use `ON DELETE RESTRICT` for sensitive financial and audit tables to prevent accidental or malicious destruction of history.
