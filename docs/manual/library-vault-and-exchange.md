# Story Library, Vault, import and export

## Story Library

The Story Library is the starting point for managing saved stories. From here you can open a story, create a new one with the setup wizard, import an existing story, edit story details, or delete a story after confirmation.

A story can also be used as a template for a new story. This is useful when you want to reuse its setup without continuing the original timeline.

## Importing SillyTavern chats

Aventuras includes a dedicated SillyTavern chat import flow. Start it from the Story Library and follow the import wizard. Review any prompt-pack mapping choice presented during import before confirming.

Import behaviour depends on the supplied file and supported format. Keep the original file untouched until you have opened the imported story and checked its messages, metadata, and prompt setup.

## Aventuras story exchange (.avt)

The app supports its own .avt story export/import format. Use the app's export action to create an archive and its import action to restore one. Large archives may take time; do not close the app while an import/export operation is running.

Recommended round-trip check:
1. Export a copy of the story.
2. Keep the original story unchanged.
3. Import the exported file as a separate story if the workflow offers that choice.
4. Open the imported story and inspect its title, entries, chapters, lorebook, and images.
5. Compare important content before deleting or replacing anything.

## The Vault

The Vault is a cross-story library for reusable content. The repository includes Vault areas for characters, lorebooks, and scenarios, along with tags and a tool-calling assistant that can propose edits with a diff preview.

Use the Vault when a character, lorebook, or scenario should be reusable in more than one story. A story's own lorebook remains story-scoped; saving content to the Vault creates a reusable library copy.

When importing Vault content into a story, review the selected entries and any mapping/merge choices. Avoid blindly merging entries with similar names: two characters may share a name but represent different entities.

## Prompt packs

Prompt packs are separate from story content. They define the templates used to construct AI requests. The app includes built-in packs and supports custom prompt packs; see [Prompt packs as folders](../guides/prompt-packs-as-folders.md).

## Backup and restore

Aventuras stores its working data locally in SQLite and provides backup/restore functionality. Use a backup before:
- importing a large story,
- restoring an older archive,
- changing prompt packs extensively,
- performing major lorebook cleanup,
- experimenting with branches or timeline rewrites.

A backup is only useful if it is stored somewhere separate from the device. Copy it to secure storage you control. Never post a backup publicly: it may contain private writing and credentials/settings.

## What to verify after an import

- Story title and basic details
- Entry order and message content
- Chapter summaries and chapter boundaries
- Lorebook entries, aliases, and injection modes
- Character/location/inventory state
- Images and portraits, where included
- Prompt-pack binding and custom prompt fields
- Current branch and story time

If an import looks incomplete, stop and preserve the source archive. Do not repeatedly import over the same story until you understand the issue.
