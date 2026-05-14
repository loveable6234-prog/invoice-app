## 2024-05-14 - [Principle of Least Privilege in Database Roles]
**Vulnerability:** Business member roles did not have a safe default or not-null constraint, risking unintended elevated permissions.
**Learning:** Database schema should enforce least-privilege defaults and required properties natively.
**Prevention:** Always set strict default and notNull constraints for authorization columns.
