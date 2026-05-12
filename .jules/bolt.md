## 2024-05-12 - Redundant Database Indexes with Unique Constraints
**Learning:** Drizzle ORM's composite unique constraints automatically create fully-covering database indexes for their leftmost columns. Explicitly creating a separate `index()` on these same columns within the schema is redundant, wastes storage, and slows down insert/update operations.
**Action:** When defining schemas with composite `unique().on(...)` constraints, avoid creating separate `.index()` definitions for the leftmost columns of that unique constraint.
