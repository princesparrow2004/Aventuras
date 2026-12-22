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

## Feature inventory

Everything below starts **unassessed**. These are investigation candidates, not claims that
Aventuras lacks the feature. Add, remove, split, or reprioritize items as we compare both apps.

### 1. Characters and personas

- [ ] Character card formats and metadata compatibility
- [ ] Character creation, editing, duplication, and deletion
- [ ] Character greetings and alternate greetings
- [ ] Character examples, descriptions, personality, and scenario fields
- [ ] User personas and persona switching
- [ ] Character portraits, avatars, and associated assets
- [ ] Character import/export and round-trip compatibility
- [ ] Multiple characters, group chats, and character participation controls

### 2. Chat and message controls

- [ ] Edit sent messages and regenerate from an edited point
- [ ] Multiple generation swipes/alternatives per message
- [ ] Continue the last assistant response
- [ ] Regenerate assistant responses
- [ ] Delete messages and truncate chat history
- [ ] Branch chats and switch between branches
- [ ] Reroll/regenerate while preserving alternate responses
- [ ] Message-level metadata and timestamps
- [ ] User/assistant message formatting and rendering
- [ ] Chat search and navigation
- [ ] Message-level copy, quote, and selection actions
- [ ] Per-chat settings and generation overrides

### 3. Prompt construction and presets

- [ ] Prompt manager with explicit prompt ordering
- [ ] System, character, scenario, and chat-history prompt controls
- [ ] Prompt templates and editable prompt text
- [ ] Presets and per-provider generation settings
- [ ] Context/template inspection before sending a request
- [ ] In-chat prompt overrides and temporary instructions
- [ ] Stop sequences and generation limits
- [ ] Token counting and context-budget visibility
- [ ] Prompt composition/debug view
- [ ] Reusable prompt packs and import/export

### 4. World Info and lorebooks

- [ ] SillyTavern World Info/lorebook import and export
- [ ] Entry activation keys, secondary keys, and matching modes
- [ ] Constant/always-active entries
- [ ] Selective and non-selective logic
- [ ] Entry position, depth, order, and insertion controls
- [ ] Scan depth and recursive scanning
- [ ] Probability, cooldown, and budget controls
- [ ] Per-entry enable/disable and category controls
- [ ] Multiple attached lorebooks and chat/character overrides
- [ ] **Protected imported lorebooks (P1):** per-lorebook read-only mode that keeps source entries available to retrieval/context injection while preventing manual edits and automated summarisation/lore-management writes; evolving story facts must be stored separately (prefer a dedicated development lorebook or equivalent isolated layer), with persistence, branch behaviour, import/export, and rollback semantics defined before implementation.
- [ ] Entry comments, aliases, and case-sensitivity options
- [ ] Compatibility tests using real-world lorebook fixtures

### 5. Generation and model controls

- [ ] Provider-specific generation parameters
- [ ] Temperature, top-p, top-k, and other supported samplers
- [ ] Frequency, presence, and repetition penalties
- [ ] Minimum probability and typical sampling controls where supported
- [ ] Streaming controls and interruption
- [ ] Reasoning/thinking controls where supported by the provider
- [ ] Provider/model selection per chat
- [ ] Connection profiles, presets, and fallback behaviour
- [ ] Custom API endpoints and compatible APIs
- [ ] Request/response inspection and useful error reporting

### 6. Context, memory, and variables

- [ ] Author's note / depth-injected notes
- [ ] World information and context insertion controls
- [ ] Chat variables and macro substitution
- [ ] Persistent, temporary, and scoped variables
- [ ] Scripted variable updates and conditional logic
- [ ] Context-size and token-budget management
- [ ] Summary and long-term memory controls
- [ ] Context inspection showing exactly what the model receives
- [ ] Rollback and recovery of chat/world-state changes

### 7. Extensions, scripting, and customization

- [ ] Extension/plugin architecture and lifecycle
- [ ] Safe scripting hooks and documented APIs
- [ ] Regex-based message and prompt transformations
- [ ] Macro system and built-in variable expansion
- [ ] Custom CSS or equivalent appearance customization
- [ ] Theme and layout customization
- [ ] User-configurable keyboard shortcuts and actions
- [ ] Extension settings, enable/disable, and compatibility handling

### 8. Images, audio, and rich content

- [ ] Inline image and media handling in conversations
- [ ] Character and user avatar handling
- [ ] Image generation provider controls
- [ ] Speech-to-text input
- [ ] Text-to-speech output and voice selection
- [ ] Audio playback controls and per-chat preferences
- [ ] Rich message formatting and embedded content

### 9. Import, export, and interoperability

- [ ] SillyTavern character card import/export
- [ ] SillyTavern chat import/export where feasible
- [ ] World Info/lorebook import/export
- [ ] Preset and prompt import/export
- [ ] Round-trip tests that detect lost or changed data
- [ ] Clear handling of unsupported fields
- [ ] Backup, restore, and migration safety
- [ ] Compatibility with Scenario Importer/Exporter formats where relevant

### 10. Everyday workflow and interface

- [ ] Quick-reply buttons or reusable response actions
- [ ] Bookmarks, tags, and chat organization
- [ ] Search/filter/sort for chats and characters
- [ ] Drag-and-drop and clipboard workflows
- [ ] Desktop and mobile interaction parity
- [ ] Configurable sidebars and panels
- [ ] Useful keyboard shortcuts and touch gestures
- [ ] Accessibility, readability, and layout density options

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
