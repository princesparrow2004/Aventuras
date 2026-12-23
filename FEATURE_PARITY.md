# SillyTavern Feature Parity Roadmap

This is the working checklist for evaluating and improving Aventuras against the parts of
SillyTavern that matter to our workflow.

The goal is **capability parity where useful**, not a blind copy of SillyTavern. Aventuras'
existing strengths and platform-specific design should be preserved.

## How to use this checklist

Each item moves through these stages:

- [ ] **Investigate** — inspect the current Aventuras implementation and the corresponding
  SillyTavern behaviour.
- [ ] **Specify** — agree on the expected behaviour and any UX/platform differences.
- [ ] **Implement** — make the change without removing unrelated working functionality.
- [ ] **Test** — add or update automated regression tests.
- [ ] **Verify** — run the relevant checks and verify the feature in the app, including mobile
  behaviour where applicable.

An item is not complete just because code exists. Mark the stages only when evidence supports
them. Link relevant issues, PRs, tests, or design notes beside the item. Split large items into
smaller checkboxes rather than marking a broad category complete.

## Test requirements

Every individual feature below must have its own test plan and regression coverage. A passing
repository-wide test command is necessary but is not evidence that a feature itself is covered.
Keep tests beside the production area they exercise and link the relevant test files in the feature
investigation log or pull request.

For each feature, choose the applicable layers and record why a layer does not apply:

- **Unit/regression:** normal behaviour, invalid input, boundary conditions, failure paths, and the
  specific bug or behaviour the feature is intended to prevent.
- **Integration/contract:** interactions between services, stores, persistence, providers, and
  import/export boundaries; verify data shape and ordering where those are contracts.
- **Persistence/recovery:** reload/reopen, migrations, branch isolation, rollback, backup/restore,
  and preservation of existing user data whenever the feature reads or changes persisted state.
- **UI/E2E:** the actual user workflow, visible state, disabled/error/loading states, and keyboard
  or touch interaction for user-facing features. Exercise desktop and Android/mobile layouts where
  applicable; unit tests alone do not verify Svelte rendering.
- **Compatibility/round-trip:** representative legacy and external-format fixtures, unknown or
  unsupported fields, and import → use/edit → export → re-import where relevant.
- **Failure/regression:** interrupted requests, partial or malformed responses, duplicate actions,
  stale story/branch context, concurrent work, and retries wherever those failure modes apply.

Do not add tests that merely mirror implementation details. Assert observable behaviour and data
invariants. Prefer deterministic mocks/fixtures for required CI; keep live-network checks opt-in.
Run targeted tests while iterating, then `npm run check`, `npm test`, and `npm run lint` before
calling a feature complete. Run `npm run test:scripts` if scripts change and the relevant build or
platform workflow when native/mobile code changes. Record exact commands and outcomes; never mark
Test or Verify complete on intention alone.

## Feature inventory

Everything below starts **unassessed**. These are investigation candidates, not claims that
Aventuras lacks the feature. Add, remove, split, or reprioritize items as we compare both apps.

### 1. Characters and personas

- [ ] Character card formats and metadata compatibility
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Character creation, editing, duplication, and deletion
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Character greetings and alternate greetings
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Character examples, descriptions, personality, and scenario fields
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] User personas and persona switching
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Character portraits, avatars, and associated assets
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Character import/export and round-trip compatibility
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Multiple characters, group chats, and character participation controls
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.

### 2. Chat and message controls

- [ ] Edit sent messages and regenerate from an edited point
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Multiple generation swipes/alternatives per message
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Continue the last assistant response
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Regenerate assistant responses
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Delete messages and truncate chat history
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Branch chats and switch between branches
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Reroll/regenerate while preserving alternate responses
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Message-level metadata and timestamps
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] User/assistant message formatting and rendering
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Chat search and navigation
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Message-level copy, quote, and selection actions
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Per-chat settings and generation overrides
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.

### 3. Prompt construction and presets

- [ ] Prompt manager with explicit prompt ordering
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] System, character, scenario, and chat-history prompt controls
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Prompt templates and editable prompt text
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Presets and per-provider generation settings
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Context/template inspection before sending a request
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] In-chat prompt overrides and temporary instructions
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Stop sequences and generation limits
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Token counting and context-budget visibility
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Prompt composition/debug view
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Reusable prompt packs and import/export
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.

### 4. World Info and lorebooks

- [ ] SillyTavern World Info/lorebook import and export
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Entry activation keys, secondary keys, and matching modes
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Constant/always-active entries
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Selective and non-selective logic
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Entry position, depth, order, and insertion controls
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Scan depth and recursive scanning
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Probability, cooldown, and budget controls
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Per-entry enable/disable and category controls
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Multiple attached lorebooks and chat/character overrides
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] **Protected imported lorebooks (P1):** a story-lorebook protection toggle that keeps imported source entries readable and retrievable while preventing manual edits and automated lore-management writes. New AI/user developments remain editable entries; the current story model has one lorebook collection, so source and development entries are logically separated by provenance/protection rather than separate tables.
  - [x] Investigate existing entry retrieval, lore-agent tools/session writes, story-store writes, SQLite persistence, and branch copy-on-write.
  - [x] Specify the read-only source / editable development behaviour and database enforcement in [the ADR](docs/decisions/2026-12-23-protected-imported-lorebook.md).
  - [x] Implement the protection toggle, persistence, retrieval compatibility, and write guards across UI, service, store, and database layers.
  - [ ] Test agent read-only behaviour, direct store/database writes, branch copy-on-write, rollback, story/branch deletion, and import/export round trips.
  - [ ] Verify desktop/mobile UI, migration on an existing database, and the complete required check suite.
  - [x] Unit/regression tests added: `src/lib/services/ai/lorebook/protection.test.ts`, `saveSession.test.ts`, `LoreManagementService.test.ts`, `src/lib/services/ai/sdk/tools/lorebook.test.ts`, and `src/lib/services/ai/retrieval/EntryRetrievalService.test.ts`.
  - [x] Persistence/migration tests added: `src/lib/services/database.protectedLorebook.test.ts` and `src-tauri/src/protected_lorebook_migration.rs`.
  - [x] Verified: `npm run check` passed with 0 errors/warnings; `npm run test:all` passed (264 test files, 1 skipped); `npm run build` passed; docs check passed; Rust formatting passed.
  - [ ] Remaining: lint is blocked by 16 pre-existing errors in unchanged `src/lib/components/story/StoryEntry.svelte`; execute the Rust migration test, finish Clippy, and run desktop/mobile UI E2E plus branch/rollback/import-export checks before marking Test/Verify complete.
- [ ] Entry comments, aliases, and case-sensitivity options
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Compatibility tests using real-world lorebook fixtures
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.

### 5. Generation and model controls

- [ ] Provider-specific generation parameters
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Temperature, top-p, top-k, and other supported samplers
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Frequency, presence, and repetition penalties
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Minimum probability and typical sampling controls where supported
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Streaming controls and interruption
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Reasoning/thinking controls where supported by the provider
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Provider/model selection per chat
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Connection profiles, presets, and fallback behaviour
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Custom API endpoints and compatible APIs
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Request/response inspection and useful error reporting
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.

### 6. Context, memory, and variables

- [ ] Author's note / depth-injected notes
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] World information and context insertion controls
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Chat variables and macro substitution
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Persistent, temporary, and scoped variables
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Scripted variable updates and conditional logic
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Context-size and token-budget management
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Summary and long-term memory controls
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Context inspection showing exactly what the model receives
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Rollback and recovery of chat/world-state changes
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.

### 7. Extensions, scripting, and customization

- [ ] Extension/plugin architecture and lifecycle
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Safe scripting hooks and documented APIs
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Regex-based message and prompt transformations
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Macro system and built-in variable expansion
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Custom CSS or equivalent appearance customization
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Theme and layout customization
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] User-configurable keyboard shortcuts and actions
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Extension settings, enable/disable, and compatibility handling
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.

### 8. Images, audio, and rich content

- [ ] Inline image and media handling in conversations
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Character and user avatar handling
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Image generation provider controls
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Speech-to-text input
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Text-to-speech output and voice selection
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Audio playback controls and per-chat preferences
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Rich message formatting and embedded content
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.

### 9. Import, export, and interoperability

- [ ] SillyTavern character card import/export
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] SillyTavern chat import/export where feasible
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] World Info/lorebook import/export
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Preset and prompt import/export
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Round-trip tests that detect lost or changed data
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Clear handling of unsupported fields
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Backup, restore, and migration safety
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Compatibility with Scenario Importer/Exporter formats where relevant
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.

### 10. Everyday workflow and interface

- [ ] Quick-reply buttons or reusable response actions
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Bookmarks, tags, and chat organization
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Search/filter/sort for chats and characters
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Drag-and-drop and clipboard workflows
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Desktop and mobile interaction parity
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Configurable sidebars and panels
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Useful keyboard shortcuts and touch gestures
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.
- [ ] Accessibility, readability, and layout density options
  - [ ] Feature-specific tests: unit/regression plus applicable integration, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path coverage; link test files and record commands/results.

## Prioritization

Use these labels when adding an item:

- **P0 — Blocker:** prevents the normal storytelling workflow or risks user data.
- **P1 — Important:** a frequently used SillyTavern capability that materially improves the
  experience.
- **P2 — Useful:** valuable but not essential to the core workflow.
- **P3 — Optional:** niche, experimental, or only useful to a subset of users.

No priority is assigned until we discuss the feature and inspect Aventuras' current behaviour.

## Feature investigation log

Record decisions here so we do not repeat investigations or lose agreed behaviour.

| Date | Feature | Finding / decision | Evidence |
| --- | --- | --- | --- |
| — | Roadmap created | Inventory is unassessed; no parity claims have been made yet. | — |
| 2026-12-23 | Feature-wide test coverage | Added a feature-specific test sub-checklist under all 92 individual feature candidates. Each item now requires appropriate unit/regression, integration/contract, persistence/recovery, UI/E2E, compatibility/round-trip, and failure-path tests, with test files and command outcomes recorded. These remain unassessed until each feature is investigated; no coverage is claimed merely because a checkbox exists. | `docs/development/testing.md`; existing Vitest suites; feature test sub-checklists above |
| 2026-12-23 | Protected imported lorebooks | Implemented the protection toggle, persisted entry flag, SQLite update/delete/replace guards, manual/store/lore-agent write guards, read-only lore-agent context, and unchanged retrieval. Development facts remain editable entries in the existing story lorebook; the current model has one lorebook collection per story. Regression tests added. CI: `npm run check`, `npm run test:all` (264 passed test files, 1 skipped), `npm run build`, docs check, and Rust formatting passed. Lint remains blocked by 16 pre-existing errors in unchanged `StoryEntry.svelte`; Rust migration test/Clippy and UI E2E plus branch/rollback/import-export verification remain outstanding. | ADR `docs/decisions/2026-12-23-protected-imported-lorebook.md`; migration 050; `protection.test.ts`; `saveSession.test.ts`; `LoreManagementService.test.ts`; `lorebook.test.ts`; `EntryRetrievalService.test.ts`; `database.protectedLorebook.test.ts`; `protected_lorebook_migration.rs` |
| — | Protected imported lorebooks | Proposed: imported source lore remains readable/retrievable but immutable; evolving facts are written to a separate development layer. Initial code inspection found lore management writes through `LoreManagementService`/`saveLoreSession`, while context injection reads `Entry[]` independently. Need trace classifier/import/manual write paths and persistence before choosing storage design. | `docs/architecture/lore-management.md`; `docs/architecture/context-injection.md`; `src/lib/services/ai/lorebook/saveSession.ts`; `src/lib/services/ai/lorebook/sessionChanges.ts` |

## Project-wide implementation rules

1. Inspect Aventuras' current code and documentation before deciding a feature is missing.
2. Compare actual behaviour, not just names or screenshots.
3. Preserve existing working features and existing user data.
4. Prefer focused, maintainable changes over broad rewrites.
5. Add regression tests for bug fixes and new behaviour.
6. Consider desktop and Android/mobile behaviour for every user-facing feature.
7. Do not mark an item verified until relevant automated checks pass and the behaviour has been
   exercised in the app where practical.
8. Record important cross-cutting design decisions in the repository's ADR system.
9. Keep this checklist current as features are investigated, implemented, tested, and verified.
