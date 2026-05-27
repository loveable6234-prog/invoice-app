## 2024-05-27 - Remove Redundant Drizzle Indexes
**Learning:** Drizzle ORM automatically creates database indexes for `.unique()` constraints and the leftmost column of composite unique constraints. Explicitly declaring an `index()` on these same columns is redundant, degrades write performance, and wastes storage.
**Action:** Always check existing unique constraints before adding new explicit indexes on the same columns.
