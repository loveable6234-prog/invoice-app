## 2024-05-26 - Enforce default viewer role for business members
**Vulnerability:** Missing default role for new business members.
**Learning:** Drizzle ORM schemas should enforce authorization defaults using `.notNull().default('viewer')` to ensure least privilege and prevent members from joining with undefined permissions.
**Prevention:** Always set secure defaults and not-null constraints on authorization and role columns during schema design.
