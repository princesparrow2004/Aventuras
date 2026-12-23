# Writing and playing stories

## The story view

The Story view is the main reading and interaction surface. Entries are displayed in chronological order, with the newest content normally kept in view. Large stories use a bounded rendering window so the interface does not have to render every old entry at once; scrolling toward older content loads more.

![Story interaction flow](assets/story-loop.svg)

## Adventure mode

Adventure mode is designed around a player taking actions in a persistent world.

1. Read the current narration.
2. Review the available suggested actions when present.
3. Choose a suggestion or type your own action in the action input.
4. Submit it and wait for the model to respond.
5. Review the resulting narration and any world-state changes.

Suggested choices are conveniences, not restrictions: use your own action when you want to do something different. The model's response may update character presence, location, inventory, quests, or story time.

## Creative Writing mode

Creative Writing is intended for freeform collaboration. Write a passage, direction, or continuation and let the model respond in the configured narrative voice. Story settings include point of view, tense, genre, tone, protagonist details, and writing-style guidance. The exact fields available depend on the story mode and current release.

## Entry actions

Story entries provide contextual controls. Depending on entry type and state, these include editing, copying, deleting, regenerating, retrying a failed generation, creating a checkpoint, and inspecting generation/activity information. Some controls appear in an overflow menu or information popover.

- **Edit:** revise an existing entry. Review later story content if the change affects continuity.
- **Regenerate:** request a replacement response. Confirm the target and options in the dialog.
- **Delete:** removes the selected entry; check the confirmation carefully.
- **Copy:** copies the entry text to the clipboard.
- **Checkpoint:** create a named recovery point before a risky change.
- **Time controls:** where available, inspect or adjust an entry's story-time anchor.
- **TTS:** use the speech controls when text-to-speech is configured.

The exact set of actions depends on whether the entry is a player action, narration, system entry, or another type.

## Chapters and checkpoints

A chapter banner marks a chapter boundary. Chapters are useful for navigation and memory, not just visual formatting. A checkpoint is a recoverable point in the story. Create one before substantial rewrites, branch experiments, or other changes you may want to undo.

## Branches

Branches let you explore an alternate direction without treating it as the same continuation. Use the Branches tab in the world sidebar to inspect and switch branches, and use the branch creation flow when you want to fork the story.

Think of a branch as a separate timeline. Before switching, make sure you understand which branch is active; branch-scoped state and lore changes should not be assumed to apply to every branch.

![Branching concept](assets/branching.svg)

## Story navigation tips

- Use the scroll-to-top/bottom controls rather than repeatedly swiping through a very long transcript.
- On mobile, edge swipes can open the side panels; swiping within a panel can change its tabs.
- If a panel is covering the story, use its Story/back navigation to return.
- Avoid editing old events casually: summaries and world state may need review after major rewrites.
- Use checkpoints before large edits or branch operations.

## Images and generated content

If image generation is configured, story text may include inline illustrations and the app can also use character portraits or scene backgrounds. Image requests are separate work from text narration and depend on a configured image profile. See [Media, interface and sync](media-interface-and-sync.md).
