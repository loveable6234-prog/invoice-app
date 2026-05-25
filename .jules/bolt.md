## 2026-05-25 - Redundant indexes with unique constraints
**Learning:** I learned from memory that Drizzle ORM `.unique()` constraints or `uniqueIndex()` calls automatically create a database index, and explicitly creating a separate `index()` on these same or leftmost columns is redundant.
**Action:** Remove redundant indexes from `apps/api/src/db/schema.ts` where a unique constraint already covers those columns.
