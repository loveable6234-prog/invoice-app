## 2024-05-24 - Redundant Database Indexes
**Learning:** Explicit explicit indexes on columns fully covered by the leftmost part of a unique index are redundant and incur write-performance costs, because the unique index itself can be used for lookups on those fields.
**Action:** Avoid creating redundant `index()` definitions when the same column(s) are already the leftmost columns in a `.unique()` or `uniqueIndex()` constraint in Drizzle ORM schemas.
