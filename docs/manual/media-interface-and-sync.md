# Images, speech, interface and device sync

## Image generation

Image generation is configured separately from text generation. Open **Settings → Images** to manage image profiles and choose which profile is used for standard images, portraits, references, and backgrounds.

The image settings implementation supports provider-specific configuration, model selection, resolution/output-format controls, and advanced options for supported backends. ComfyUI includes modes for a custom workflow and several text-to-image paths. Not every provider supports every capability.

### Suggested setup sequence

1. Open Settings → Images.
2. Create an image profile.
3. Select its provider and enter the endpoint/credential required by that provider.
4. Load or choose a model where supported.
5. Configure resolution and output format.
6. Assign the profile to the relevant image role (standard, portrait, reference, or background).
7. Use the test controls before relying on it in a long story.

![Image generation path](assets/image-workflow.svg)

A successful text generation does not prove image generation is configured. Diagnose image-provider errors separately from narration errors.

## Inline images, portraits and backgrounds

Aventuras can display inline illustrations and supports character portraits and scene backgrounds. Some image placement is driven by story content and configured image modes. Review generated results before keeping them as canonical character/world references.

## Text-to-speech

Open **Settings → TTS** to configure supported speech output and voices. The available voices and settings depend on the active TTS backend. Use the playback controls on supported story entries. TTS is an optional output layer; it does not replace or modify the original story text.

## Interface settings

Open **Settings → Interface** to adjust the reading experience. The app README advertises multiple themes, adjustable text size, and dialogue highlighting. Story width and sidebar width can also be configured in the interface settings.

On mobile:
- panels are adapted to narrow screens,
- side navigation may use drawers/overlays,
- horizontal swipes can change panel tabs,
- the app uses touch-friendly controls.

On desktop:
- side panels can be resized,
- the workspace can use more horizontal space,
- keyboard/mouse interactions are available alongside touch where supported.

## Sync between devices

Aventuras includes LAN synchronization using QR pairing. Open the Sync action from the Story Library and follow the pairing flow on both devices. Keep both devices on a network that allows them to reach each other.

Sync is not the same as an off-device backup. It is a transfer/synchronization workflow between devices. Before pairing:
1. Make a separate backup on both devices.
2. Confirm which device has the version you intend to keep.
3. Follow the pairing instructions shown in the app.
4. Keep the devices connected until the operation finishes.
5. Check the destination story and important assets afterwards.

If a device cannot be discovered, check local-network permissions, firewall rules, Wi-Fi isolation, and whether both devices are on the same reachable network. Do not expose sync pairing codes publicly.
