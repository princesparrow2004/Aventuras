# Memory, lorebook and world state

Aventuras uses several complementary continuity systems. They solve different problems; none should be treated as a substitute for the others.

![Continuity systems](assets/continuity-stack.svg)

## Chapter memory

As a story grows, chapter summarization compresses older story content into summaries. The memory view lists chapters, their summaries and related source entries. It supports manual chapter creation and summary regeneration.

Open **Memory** from the workspace navigation.

### Memory settings

The current implementation exposes these controls:

- **Token Threshold:** automatic summarization is triggered when token count exceeds the configured threshold. The current slider range is 4,000–32,000 tokens, with 8K, 16K, 24K and 32K presets. Previously saved values above the current slider ceiling may remain until the control is changed.
- **Summary Detail:** Concise, Auto, or Precise. This controls how much detail a generated chapter summary should retain.
- **Buffer Messages:** recent messages protected from inclusion in a chapter summary. A larger buffer keeps more recent content outside the summary and tends to produce smaller chapters.

Manual chapter creation and resummarization are available from the Memory view. Resummarization replaces the chapter's summary metadata, so review the result before relying on it.

## Lorebook

The lorebook is structured knowledge attached to a story. Entry types include Character, Location, Item, Faction, Concept, and Event.

A lorebook entry can contain a name, description, hidden information, aliases, injection keywords, a priority, and state appropriate to its type.

### Injection modes

| Mode | Meaning |
|---|---|
| Always Active | Include the entry in every response context |
| Automatic | Select by matching keywords and/or AI relevance |
| Disabled | Do not inject the entry into AI context |

Use **Always Active** sparingly: too many always-active entries consume context on every turn. Automatic injection is useful for facts that matter only when a related topic or scene appears.

### Hidden information and aliases

Aliases help the app recognize alternate names for the same entity. Keywords are used for activation. Hidden information is a separate field from the public description; only put information there if it is appropriate for the AI to know under the story's intended rules. Do not assume that a hidden field is secret from the model: if it is included in a prompt, the model can use it.

### AI lore management

Aventuras includes an AI-assisted lore-management workflow that can review story content and propose/update lorebook information. The lorebook UI displays when this process is active and can show progress, change counts, and errors with a retry action. Avoid manually editing the same entries while the AI management process is running.

Entries can be excluded from AI lore management using the relevant entry option. This is different from disabling context injection: one controls whether the management agent may alter the entry; the other controls whether the entry is supplied to narration.

### Imported protected entries

In the current fork, imported lorebook entries can be protected from editing and AI lore-management writes while remaining available for retrieval/context. This is intended to preserve source material. Keep editable development notes in separate entries rather than trying to modify a protected source entry. Protection is not the same as disabling an entry.

## World state panels

The world sidebar includes Characters, Locations, Inventory, Quests, Time, and Branches. These panels help track who is present, where the scene is, what is carried, which story beats are active, in-world time, and alternate timelines.

The precise fields differ by entity type and story mode. Treat world state as a structured record of what has happened, not as a replacement for prose. If a major event is rewritten or removed, inspect the affected state and lore.

## Story time

Story time is separate from the device clock. It represents when events occur inside the fictional world. Aventuras supports time anchors and reconciliation when the timeline drifts. See the dedicated [Story time guide](../guides/story-time.md) for examples and terminology.

## Good continuity habits

1. Add stable facts to the lorebook rather than relying on a single old message.
2. Keep entry names and aliases consistent.
3. Use automatic injection for scene-specific facts.
4. Reserve Always Active for essential rules or facts.
5. Review summaries after large rewrites.
6. Check character/location/inventory state after major events.
7. Create a checkpoint before substantial continuity maintenance.
