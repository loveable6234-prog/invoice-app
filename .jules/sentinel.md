## 2024-06-22 - [Fix casual deletion of financial records]
**Vulnerability:** Financial records like `expenses` and `auditLog` used `ON DELETE CASCADE` on their foreign keys to `businesses`.
**Learning:** This is a critical security vulnerability because deleting a business could cascade and unintentionally delete critical financial audit trails and expense records, leading to data loss and compliance issues.
**Prevention:** Financial records must always use `ON DELETE RESTRICT` (or similar mechanisms) to ensure explicit deletion handling and prevent casual or accidental data loss when parent records are removed.
