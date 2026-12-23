# Getting started

## 1. Install and launch

Download a build for your platform from the repository's [Releases](https://github.com/princesparrow2004/Aventuras/releases) page when one is published. Available build formats depend on the release:

| Platform | Typical package |
|---|---|
| Windows | x64 setup executable |
| macOS | DMG for Intel or Apple silicon |
| Linux | AppImage, DEB or RPM |
| Android | APK |
| iOS | Unsigned IPA; requires a separate sideloading/signing process |

Minimum OS and web-engine requirements can change. Check [platform support](../development/platform-support.md) before installing on an older device.

On first launch, Aventuras initializes its local database and asks you to configure an AI provider. You can complete provider setup before opening the main workspace.

## 2. Connect an AI provider

1. Open **Settings → API**.
2. Add a profile.
3. Give it a recognizable name, such as “Cloud writing” or “Local model”.
4. Choose the provider type.
5. Enter the provider's API key and, when needed, a custom base URL.
6. Fetch the model list if the provider supports it, or add a custom model identifier.
7. Save the profile and choose the default profile/model.

Keep credentials private. A model name is not a credential; the API key is. Local providers may use a LAN address or localhost endpoint, depending on where Aventuras is running.

![Provider setup flow](assets/provider-setup.svg)

## 3. Create a story

From **Story Library**, start a new story with the creation wizard. The wizard gathers the story's initial setup, including its mode and narrative details. You can also import an existing supported story instead of starting from scratch.

Aventuras has two main modes:

- **Adventure:** structured play with player actions, suggested choices, and tracked world state.
- **Creative Writing:** a more open-ended collaborative writing workflow.

Choose the mode that matches how you want to interact. Story-specific settings can be adjusted later.

## 4. Learn the workspace

The main workspace has a story-reading/writing area and navigation panels. On a narrow screen, panels may open as overlays or drawers. On desktop, the side panels can be resized.

![Navigation map](assets/navigation-map.svg)

- **Story:** read the narrative, submit actions, and use entry-level controls.
- **World panels:** inspect characters, locations, inventory, quests, time, and branches.
- **Lorebook:** manage structured story knowledge.
- **Memory:** inspect chapters and memory settings.
- **Library:** return to your saved stories.
- **Gallery:** browse generated/embedded images associated with your story.
- **Vault:** manage reusable content.
- **Settings:** configure providers, generation, interface, images, TTS, and advanced options.

## 5. First-session checklist

- [ ] Confirm the API profile is saved and selected.
- [ ] Create a small test story before importing a large archive.
- [ ] Generate one response and confirm it appears in the story.
- [ ] Open the world panels and check the tracked state.
- [ ] Open Memory and review the chapter settings.
- [ ] Create a backup before substantial writing or importing.

## If generation does not start

Check that a profile is selected, the API key is valid, the model is available to your account, and the base URL is correct. If a provider uses a custom endpoint, confirm its expected API format. See [Troubleshooting](troubleshooting.md).
