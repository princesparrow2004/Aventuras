# AI setup, generation and prompts

## API profiles

Open **Settings → API** to manage provider connections. A profile stores a name, provider type, optional base URL, API key, model lists, hidden/favourite model choices, and model-health preferences where supported.

You can keep multiple profiles—for example, a hosted provider and a local server—and choose which one is the default. A profile can fetch available models when the provider exposes a model-list endpoint. You can also add custom model identifiers for providers or gateways that do not return a usable list.

**Credential hygiene:** enter keys in the app, do not paste them into story prompts, screenshots, public issue reports, or source files. If a key is exposed, revoke it with the provider and create a replacement.

## Provider and model selection

The codebase includes integrations for a range of hosted and local providers. The README currently names OpenRouter, OpenAI, Anthropic, Google, xAI, Groq, DeepSeek, Mistral, Z.AI, NanoGPT, Chutes, Pollinations, NVIDIA NIM, llama.cpp, LM Studio and Ollama. The available provider list is version-dependent.

A provider may expose different model capabilities. A model being selectable does not guarantee it supports every feature (such as extended reasoning, model discovery, or image-related tasks).

## Generation settings

Open **Settings → Generation** for global request behaviour and the main narrative/agent-profile controls.

- **Request timeout:** maximum wait for an LLM request. Increase it for slower models or long outputs; a longer timeout does not make a provider more reliable.
- **Main narrative:** configure the model/profile used for the primary story response and its narrative behaviour.
- **Agent Profiles:** configure models for supported background tasks. This allows retrieval, classification, or other subsystems to use a different model from the narrator.

![Generation pipeline](assets/generation-pipeline.svg)

## Agent profiles

An agent is a task-specific AI configuration. It is not a separate character in the story. Use agent profiles when you want background tasks to use a different model, cost profile, or capability from the main narrator. If you change an agent, test the relevant workflow; changing the narrator does not necessarily change every agent.

## Story-specific prompt settings

When a story is open, **Settings → Story** becomes available. It contains story-level narrative settings and custom system-prompt controls. The app uses Liquid templates for prompt packs, so templates can include variables such as:

| Variable | Meaning |
|---|---|
| protagonistName | Protagonist name from World |
| protagonistDescription | Protagonist description |
| currentLocation | Current location |
| storyTime | In-world year/day/hour/minute information |
| genre, tone | Story genre and tone |
| settingDescription | World/setting description |
| chapterSummaries | Summaries of earlier chapters |
| retrievedChapterContext | Chapter context selected by retrieval |
| tieredContextBlock | Recent memory/context block |
| runtimeVars_characters | Runtime values for characters |
| runtimeVars_locations | Runtime values for locations |
| runtimeVars_items | Runtime values for items |
| runtimeVars_storyBeats | Runtime values for story beats |

The variable reference in the Story settings UI is the best guide to the variables supported by your installed version. A variable only affects output if the active prompt actually uses it.

## Prompt packs

Prompt packs define the templates used to construct requests. Aventuras seeds built-in templates on startup and supports editing prompt text in the app. Advanced users can export prompt packs as folders and keep custom packs under version control; see [Prompt packs as folders](../guides/prompt-packs-as-folders.md).

When editing templates:
1. Duplicate or export a known-good pack before changing it.
2. Make one change at a time.
3. Validate the template in the editor.
4. Test a short story turn.
5. Check that required variables are still present.
6. Keep a copy outside the app.

## Troubleshooting model calls

- **Authentication error:** verify the key and account permissions.
- **Model not found:** refresh the model list or confirm the exact model identifier with the provider.
- **Connection error:** check base URL, network access, and local-server reachability.
- **Timeout:** try a smaller request or a model with faster response time; adjust timeout only when appropriate.
- **Unexpected prompt:** inspect the selected story pack and custom prompt, then check whether a template variable is missing or renamed.
