---
summary: 'Keep imported lore readable but immutable until explicitly unlocked.'
tags: [persistence]
scope: []
active: true
---

# Protected imported lorebook entries

## Context and Problem Statement

Imported lore is authored source material, but the story's lore-management agent also writes to the
same story lorebook collection. Preventing writes only in the UI is insufficient: agent sessions,
branch copy-on-write, rollback, and direct database statements can otherwise change or remove
source entries.

## Considered Options

- Keep imported entries editable and rely on the user or agent to avoid changing source material.
- Move all imported lore into a new independent lorebook schema and rewrite retrieval and branch
  resolution around it.
- Keep the existing story lorebook model, mark imported source entries as protected, and keep
  evolving story developments in editable entries.

## Decision Outcome

Chosen option: "Keep the existing story lorebook model and protect imported entries", because it
preserves the current retrieval and branch model without a risky storage rewrite.

### Consequences

- Good, because protected entries remain in the normal retrieval pool and can be read by the lore
  agent, while the agent can only create or edit unprotected development entries.
- Good, because SQLite enforces protection even when a caller bypasses the UI or story store.
- Good, because the protection flag follows branch copy-on-write and is retained by the existing
  row mapping.
- Bad, because the current story model has one lorebook collection, so the toggle protects all
  imported entries in that story/branch together rather than naming multiple import batches
  independently.
- Bad, because unlocking is an explicit operation; edits and deletions of protected entries require
  unlocking first.

## More Information

- The lore-management agent receives protected entries as read-only context. It may read them, but
  update, delete and merge tools refuse any protected index. Duplicate detection still sees their
  names so the agent does not recreate source entries.
- Entry Retrieval does not filter protected entries. The flag controls writes, not visibility.
- The UI toggle changes only the protection flag. Database triggers reject content updates and
  deletes while protection is on; the protection flag itself can be changed to unlock the entry.
- New AI-authored and user-authored entries remain editable and form the story's development
  material alongside the immutable imported source.
- The database trigger also protects branch tombstones and rollback paths. Unlocking a source
  entry is required before changing its content or deleting it. Explicit deletion of an entire
  branch or story is allowed by unlocking its rows in the same transaction before removing them.
