# Aventuras User Manual

> An illustrated guide to creating stories, configuring AI, managing continuity, and keeping your work safe.

**Audience:** new and experienced users · **Platforms:** desktop and Android (some controls differ).

Aventuras is an AI-assisted interactive-fiction and collaborative-writing application. It combines story generation with chapter memory, a structured lorebook, world-state tracking, reusable assets, image generation, and local backups.

## Start here

| I want to… | Read |
|---|---|
| Set up the app and create my first story | [Getting started](getting-started.md) |
| Understand the story screen and controls | [Writing and playing](writing-and-playing.md) |
| Connect a model or tune generation | [AI setup and prompts](ai-and-prompts.md) |
| Understand summaries, lorebooks and world state | [Memory and lorebook](memory-and-lorebook.md) |
| Reuse content and move stories between apps | [Library, Vault and exchange](library-vault-and-exchange.md) |
| Configure images, speech, appearance and sync | [Media, interface and sync](media-interface-and-sync.md) |
| Solve common problems and protect data | [Troubleshooting and data safety](troubleshooting.md) |

## How the app fits together

![Aventuras workflow](assets/aventuras-workflow.svg)

The story is the centre. Your selected AI profile generates narration; the context builder can add recent messages, chapter summaries, retrieved lore, and tracked world information. The result is saved locally, and the memory/lore systems help keep longer stories coherent.

## Visual map

![Aventuras navigation map](assets/navigation-map.svg)

## Important concepts

- **Story:** one independent writing/adventure project with its own settings, entries, chapters, and lorebook.
- **Entry:** a saved piece of story content, such as narration or a player action.
- **Chapter:** a summarized segment of story history used to preserve continuity as a story grows.
- **Lorebook entry:** structured knowledge about a character, place, item, faction, concept, or event.
- **World state:** the changing state of the adventure, including who is present, where the scene is, inventory, quests, and time.
- **API profile:** a named connection to an AI provider, including its endpoint, credential, and available models.
- **Agent profile:** a model/configuration assigned to a particular background task rather than the main narration.
- **Vault:** reusable content that can be shared across stories.

## Safety and data

Aventuras stores story data locally in SQLite. That does not mean a story is automatically backed up to another device. Make regular backups, especially before migrations, imports, or major edits. Never share API keys or backup files publicly.

## Documentation status

This is a user guide, not a promise that every feature is identical on every platform or release. Experimental/Labs features and provider-specific capabilities may vary. The app's Settings and in-app help remain the authority for the options present in your installed build.
