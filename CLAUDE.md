# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build Commands

```bash
./gradlew build          # Build all modules and run tests
./gradlew clean build    # Clean rebuild
./gradlew shadowJar      # Build deployable plugin JAR (bukkit module)
./gradlew test           # Run all tests
./gradlew :core:test     # Run tests in a specific module
```

The shadow JAR is automatically copied to `docker/plugins/` on build.

## Project Structure

This is a Gradle multi-module project targeting Paper, Folia and Spigot 1.21+ (Minecraft plugin; Adventure and other Paper-only calls stay in `bukkit/platform/PaperOnly`, messages go through Artisan's `TextApi`):

- **`core/`** — Platform-agnostic quest logic: domain model, services, registries, factories, DTOs, mappers, event dispatching abstraction
- **`bukkit/`** — Paper/Bukkit integration: plugin entry point, commands, listeners, Bukkit-specific objective handlers, actions, PlaceholderAPI
- **`database/`** — SQL persistence: JDBI + HikariCP, schema migrations, async repositories (MySQL or H2)
- **`editor/`** — the `quest_group` view of the Artisan editor (TypeScript + React against `@artisan/editor-sdk`, vendored in `editor/vendor/`). `cd editor && npm ci && npm test && npm run build` writes `bukkit/src/main/resources/artisan-editor/ui.js`, which is committed; rebuild it after any change in `editor/src`. `MsQuestsArtisanModule` registers it (`EDITOR_SDK` = the SDK version the build prints). While developing, `npm run watch` rebuilds `ui.js` on each save; with `dev.editor-bundles.msquests: <absolute path to that ui.js>` in Artisan's `environment.yml`, the server serves it without a restart (reload the editor to see a build).

Root package: `com.github.ibanetchep.msquests`

The plugin is published as **ArtisanQuests** (formerly MSQuests). Only the plugin name, data folder, admin command and permissions changed; legacy names stay accepted (`provides: [MSQuests]`, data folder copied on first start, `/msquests` alias, old `msquests.*` nodes declared as parents of `artisanquests.*`). The Artisan module id `msquests`, its `msquests:*` commands, the zMenu button type and table names keep the `msquests` prefix on purpose. The data sources are `quests:*`, each with its former `msquests:*` name as an alias (Artisan API 1.2.0). See ARCHITECTURE.md, section "Plugin name".

## Architecture

### Layered Design

The platform abstraction (`MSQuestsPlatform`) decouples core logic from Bukkit. `BukkitQuestsPlugin` implements this interface and wires everything together at startup.

**Core event flow:** Bukkit listeners call core services → services dispatch core events via `EventDispatcher` → `BukkitEventDispatcher` translates them to Bukkit events.

### Key Patterns

**Registries (in-memory store):** `QuestRegistry`, `QuestConfigRegistry`, `QuestActorRegistry`, `PlayerProfileRegistry`, `ActorTypeRegistry`. `QuestRegistry` has dirty tracking to avoid unnecessary DB writes.

**Factories:** `QuestFactory`, `QuestObjectiveFactory` — create domain objects from config or DTOs.

**Artisan chains:** rewards, group hooks and requirements are Artisan action chains / conditions, carried opaquely by core (`ActionChain`, `Conditions`) and run through the `ChainRunner` / `ConditionChecker` ports (`ArtisanChainRunner`, `ArtisanConditionChecker` in `bukkit/.../artisan/`). Legacy MSQuests actions are converted by `LegacyActions`.

**Statistics:** `QuestStats` (`bukkit/.../artisan/`) records the quests' Stat events through Artisan's `StatsApi` and declares the figures the editor's Quests tab asks for (`quests:progress`, `quests:stuck`), computed by `core/stats/QuestFigures` from rows read by `QuestFiguresSqlSource`. The tab is `editor/src/QuestStatsTab.tsx`. The event names and dimensions are public (Artisan stores them): never rename one. See ARCHITECTURE.md, *Statistics*.

**Services orchestrate everything:**
- `QuestLifecycleService` — start, complete, expire quests
- `QuestProgressService` — advance objective progress, trigger stage transitions
- `QuestDistributionService` — assign quests to actors (player or global)
- `QuestConfigService` — load/reload YAML quest configs
- `QuestActorService`, `PlayerProfileService`, `QuestService` — CRUD via repositories

**Persistence is async:** All repository methods return `CompletableFuture`. Repositories in `database/` use JDBI. `QuestRegistry.markDirty()` flags quests that need to be persisted.

### Quest Lifecycle

`QuestConfig` (YAML template) → `Quest` (runtime instance, owned by a `QuestActor`) → `QuestStage` with `QuestObjective`s → objectives progress → stage completes → next stage activates → final stage completes quest → actions execute.

Two actor types: `QuestPlayerActor` (per-player) and `QuestGlobalActor` (server-wide).

### Adding a New Objective Type

1. Create a class in `core/.../quest/objective/` extending `QuestObjective`
2. Create a handler in `bukkit/.../quest/objective/` extending the Bukkit handler base; register its Bukkit listener
3. Register the type in the `ActorTypeRegistry` or the objective factory as appropriate
4. Add the YAML deserialization mapping in `QuestObjectiveFactory`

### Adding a New Action

There are no MSQuests action types any more. A generic action belongs in Artisan's core; a quest-specific one is a `quests:*` action declared in `bukkit/.../artisan/QuestActions` (tested in `QuestActionsTest`).

## Configuration

- `core/src/main/resources/config.yml` — database settings, language, actor type action hooks
- Quest YAML configs live in `bukkit/src/main/resources/quests/` and are loaded via `QuestConfigYamlRepository`
- With `content_source: artisan`, quests load from the `quest_group` Documents of `<project>/quest_groups/` in every Artisan project (`QuestGroupDocumentRepository`, group keys unique on the server) and progress from the `artisan_quests_*` tables, keyed by `(group key, quest key)`: a hand-written file needs no id, a key is an identifier (the name is the title), a changed key keeps its progress through `old_key`, and the `uid` of older Documents is read as a former key (`KeyChange`, applied before the groups are published); `/msquests migrate` converts (see `ARCHITECTURE.md`, *Content source*)
- Content changed under a quest in progress: what the actor did or passed stays theirs (objective completed once, `reached_stage`, `settleLoadedQuests`, held slots, `old_key` on an objective, `old_key: {group, key}` for a quest moved between groups); one test per kind of change in `QuestContentChangeTest`, mirrored by the editor's preview in `editor/src/sourceRows.ts`; see `ARCHITECTURE.md`, *Content changed under a quest in progress*
- What a change does is said before it is published: `core/impact` (`ContentImpact`, one `Impact` code per kind of change, sentences in `ImpactMessages`, counts by `QuestImpactSqlSource`), wrapped by `QuestGroupChangeCheck` for Artisan's Deploy review (API 1.9.0). A new rule in *Content changed under a quest in progress* gets its code here and its test in `ContentImpactTest`. A change of key is applied once per database (`artisan_quests_key_change`, `KeyChangeSqlRepository`)
- `/artisan import msquests:beautyquests` (Artisan API 1.7.0) converts BeautyQuests' quests and progress, code in `bukkit/.../importing/`, ledger `artisan_quests_import_map` (`ImportLedger`); see `ARCHITECTURE.md`, *Imports from other quest plugins*
- On Artisan API 1.16.0+ the tracked quest is the HUD element `quest_tracking` the module ships (`artisan-templates/system/hud_elements/quest_tracking.yml`, Artisan's kind `hud_element`): with the pack its overlay, without it a real boss bar; it reads `var.msquests.tracked_*` of `TrackedQuestVariables` (public names) and `ElementTracking` only notifies changes. The former `quest_hud` kind is gone; see `ARCHITECTURE.md`, *Tracked quest HUD*
- Language files: `core/src/main/resources/lang/`

## Testing

- JUnit 5 with TestContainers (MySQL integration tests) and MockBukkit
- Tests for repositories require Docker (MySQL container spun up automatically)

## Key Dependencies

- **Lamp** — command framework (annotation-driven, see `QuestCommand`, `QuestAdminCommand`)
- **BoostedYAML** — YAML config parsing
- **Jackson** — JSON/YAML for DTOs and serialization
- **JDBI 3** — SQL query mapping
- **FoliaLib** — Folia-compatible scheduler abstraction (use instead of `Bukkit.getScheduler()`)
- **PlaceholderAPI** — optional; placeholders live in Artisan's registry (`quests`, `QuestPlaceholders`), `QuestsPlaceholderExpansion` keeps the `msquests` PAPI alias

## Code size and readability

The code is read by a human. These limits are checked in CI (`node tools/code-size/check-sizes.mjs`)
for files and folders, and are rules to follow for the rest:

- A source file has at most **400 lines**; a folder holds at most **25 source files** directly.
  What is over today is listed in `tools/code-size/code-size.json` and may only shrink: never
  add lines to a listed file without taking at least as many out, and never raise a number there.
- A function has at most **80 lines**, a React component at most **200**. One exported component
  per file; a sub-component of more than 50 lines gets its own file.
- A class takes at most **10 constructor parameters**. More means it does several jobs: split it.
- A class receives what it needs through its constructor: its dependencies are read in one place
  and a test can replace them. It does not fetch them from the plugin. No interface for a class
  with a single implementation, unless it sits at a module boundary or a test needs a fake.
- Before adding to a big file, ask where the new code belongs. A new file in a package named
  after what it does is the default; `utils` and the root package are not places to drop it.
- A test lives in the same package as the class it tests.
- A test's name says what is expected, in the words of whoever sees it (`settings the owner
  edited survive the update`, not `migrate returns false`): the tests are where the expected
  behaviour is written, because they fail when it stops being true. The test of a pure helper
  keeps the helper's own terms.
- One class, one job, named after that job with the usual words: `…Service` (rules),
  `…Repository` (storage), `…Registry` (what is in memory), `…Factory`, `…Mapper`, `…Listener`,
  `…Command`. A class is split when it has several reasons to change: the reader then opens only
  the part that matters. A split has gone too far when following one action means opening more
  than three files, or when a class of under twenty lines only passes a call along.
- An abstraction (interface, base class, factory) is created at the second real case, never for
  an imagined one: three similar lines are easier to read than an early abstraction. When the
  same `when`/`switch` on a type comes back in three functions or more, one implementation per
  variant behind an interface reads better; a single `when` on a sealed type stays as it is.
- These rules exist so that a human can read the code. Where applying one makes the code harder
  to read, the reason wins over the rule: say so in the pull request.
- The code reads without comments: names say what a thing is in ordinary words
  (`previewValues`, not `tried`), and a block that needs explaining becomes a function with a name.
  No comment that repeats the code. A comment says what holds now,
  never what changed or when: that history is in git (a version number raised: the reason goes in
  the commit message).
  A reason the code cannot show goes where it is read once:
  a rule that holds in many places (threads, what a module may import) is written in this file
  or in the invariants, never repeated in comments; a reason that holds at one place only (a
  quirk of the Minecraft client at this packet) is one plain sentence there, and a test that
  fails when it is broken where one can be written. Javadoc stays on the public API that add-ons call.
- The map of the code is `ARCHITECTURE.md`: keep it to one page and update it when a package or a
  Gradle module is added, moved or removed.
