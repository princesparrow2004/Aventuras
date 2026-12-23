# Troubleshooting and data safety

## Generation fails immediately

1. Open Settings → API.
2. Confirm a profile exists and the intended profile/model is selected.
3. Check the provider credential and account access.
4. Confirm the base URL and provider type.
5. Fetch models again or verify a custom model identifier.
6. Try a short test story request.

Do not include API keys in bug reports or screenshots.

## Generation times out

Aventuras has a global request timeout under Settings → Generation. Slow models and long outputs may need more time, but increasing the timeout cannot fix an unreachable endpoint or invalid model. Try a smaller request first.

## The wrong model seems to answer

Check the default API profile, the main narrative configuration, and any Agent Profiles. Background tasks may use a different profile from the main narrator.

## The story seems to forget something

Check the relevant continuity layer:

- **Recent messages:** is the information still in the recent conversation?
- **Chapter memory:** has the chapter been summarized, and does its summary retain the fact?
- **Lorebook:** is there an entry for the fact, and is its injection mode correct?
- **World state:** is the character/location/item/quest state up to date?
- **Prompt pack:** does the active prompt include the relevant memory/context variables?

A lorebook entry set to Disabled will not be injected. An Automatic entry may not activate unless its keywords/relevance match. Always Active entries consume context on every response.

## A lorebook entry cannot be changed

In this fork, imported lorebook entries may be protected to preserve their source content. Protected entries remain available for retrieval/context but are not editable by ordinary editing or AI lore-management writes. Create a separate editable entry for new developments instead of modifying the protected source.

If AI lore management is currently running, wait for it to finish before editing related entries. If it fails, use the retry control after confirming the relevant story/branch is open.

## An image fails while text generation works

Image generation uses its own profile and provider settings. Check the image profile, provider endpoint, model, credentials, role assignment, and provider capabilities. For ComfyUI, confirm that the configured workflow and input fields match the server workflow.

## Import does not look right

Preserve the original file. Check format support, prompt-pack mapping, and whether the import finished successfully. Open the imported story and compare message order, chapter boundaries, lorebook data, images, and story settings. Do not delete the source or overwrite the original until verified.

## Sync cannot find another device

Check local-network access and permissions, ensure devices are on the same reachable network, and check firewall or Wi-Fi client-isolation settings. Keep pairing codes private.

## Protecting your writing

- Create regular backups and store copies outside the device.
- Make a backup before imports, restores, migrations, or major edits.
- Keep API credentials out of screenshots, prompts, source code, and public reports.
- Treat backups and exports as private: they may contain your writing and settings.
- Use checkpoints before branch experiments and major rewrites.
- Verify a backup by restoring a copy when practical; a file existing is not proof it is restorable.

## Reporting a bug

Include the app version, platform, steps to reproduce, expected result, actual result, and relevant non-sensitive logs. Remove API keys, personal writing, pairing codes, and private endpoint tokens before sharing diagnostics.
