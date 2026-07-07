## 2024-07-07 - Drizzle Kit Partial Index Bug
**Learning:** Drizzle Kit v0.21.x silently omits the `WHERE` clause when generating migrations and snapshots for partial indexes. This happens even when the constraint is defined correctly in `schema.ts`.
**Action:** When adding partial indexes with `WHERE` clauses, always manually verify and patch both the generated `.sql` migration file and the corresponding `meta/*_snapshot.json` file to include the missing clause.
