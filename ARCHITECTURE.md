# Architecture - ArtisanQuests (ex-MSQuests)

This document describes the architecture of MSQuests, a Minecraft quest plugin for Paper, Folia and Spigot 1.21+ (Paper-only code is isolated in `bukkit/platform/`).

---

## Overview

MSQuests is a modular quest system built on a layered architecture with a strict separation between business logic (core) and the platform (Bukkit). The project uses Gradle multi-module and targets Java 21.

```
                 +-----------+
                 |  bukkit   |  Paper plugin, commands, listeners, handlers
                 +-----+-----+
                       |
              +--------+--------+
              |                 |
        +-----+-----+    +-----+-----+
        |   core    |    | database  |  Async SQL persistence
        +-----------+    +-----------+
        Domain, services,    JDBI, HikariCP,
        registries, events    migrations
```

**Module dependencies:**
- `bukkit` depends on `core` and `database`
- `database` depends on `core` (via `api(project(":core"))`)
- `core` has no dependency on the other modules

---

## Plugin name and MSQuests compatibility

The plugin is called `ArtisanQuests` (`name:` in `plugin.yml`). The code keeps the
`com.github.ibanetchep.msquests` package and the Maven coordinates, which users never see.

| Item | New | Old, still accepted |
|---|---|---|
| Plugin name | `ArtisanQuests` | `MSQuests` through `provides:` (`depend: [MSQuests]` still resolves) |
| Data folder | `plugins/ArtisanQuests/` | `plugins/MSQuests/` copied on first start (`LegacyDataFolderMigration`); the original is kept for a rollback |
| Admin command | `/artisanquests` | `/msquests` |
| Permissions | `artisanquests.player`, `.rotate`, `.admin` (and `.journal`, new, for `/quests`) | `msquests.player`, `.rotate`, `.admin`, `msquests.*`: declared in `plugin.yml` with the new node as a child, so a LuckPerms group that grants them keeps its rights |
| Jar | `artisanquests-<version>.jar` | |

Unchanged on purpose: the Artisan module id and Presence `msquests`, its commands
`msquests:track`, `:rotate`, `:contribute` (menus and chains on servers reference them), the `%msquests_*%` PAPI alias, the zMenu button
type `MSQUESTS_QUEST_GROUP` and the `msquests_*` tables (a table name is never visible).
The data sources are named `quests:*`; each keeps its `msquests:*` name as an alias (Artisan
API 1.2.0), there for menus written before the rename and due to be removed.

Both jars must not sit in `plugins/` together: `provides: [MSQuests]` would clash with the old
plugin.

## Modules

### `core/` - Business logic

Root package: `com.github.ibanetchep.msquests.core`

Contains all the platform-independent business logic:

| Package | Responsibility |
|---------|----------------|
| `quest/actor/` | Main entities: `Quest`, `QuestStage`, `QuestActor`, `ActorQuestGroup` |
| `quest/player/` | `PlayerProfile` - player profile with its actors and quests |
| `quest/config/` | Configurations: `QuestConfig`, `QuestStageConfig`, `QuestObjectiveConfig`, `QuestGroupConfig`, `QuestTierConfig` |
| `quest/config/annotation/` | `@ObjectiveType`, `@ConfigField`, `@AtLeastOneOfFields` |
| `quest/config/action/` | `ActionChain` (opaque Artisan chain), `ChainRunner` port, `ChainContext` (bindings) |
| `quest/config/condition/` | `Conditions` (opaque Artisan conditions), `ConditionChecker` port |
| `quest/config/group/` | `QuestGroupConfig` with builder pattern |
| `quest/objective/` | `QuestObjective` interface, `AbstractQuestObjective<C>`, enums `QuestObjectiveStatus`, `Flow` |
| `quest/executor/` | `AtomicQuestExecutor` / `AtomicLocalQuestExecutor` - thread-safe execution per quest |
| `quest/result/` | `QuestStartResult`, `QuestRotateResult` - result enums |
| `service/` | Business services (orchestration) |
| `factory/` | Factories with a type registry |
| `registry/` | In-memory registries (ConcurrentHashMap) |
| `event/` | `EventDispatcher`, `CoreEvent`, domain events |
| `dto/` | DTOs for serialization/persistence |
| `mapper/` | DTO <-> domain mappers |
| `lang/` | `Translator`, `Translatable`, `PlaceholderProvider` |
| `repository/` | Repository interfaces |
| `util/` | `CronUtils`, `JsonSchemaGenerator`, `JsonSchemaValidator` |

### `database/` - Persistence

Root package: `com.github.ibanetchep.msquests.database`

| Class/Package | Responsibility |
|----------------|----------------|
| `DbAccess` | HikariCP connection pool, JDBI instance, single-thread executor |
| `DbCredentials` | Configuration record (H2 or MySQL) |
| `MigrationManager` | Sequential migration system with a `schema_version` table |
| `migrations/` | `CreateTablesMigration` (v1), `AddRotationTableMigration` (v2), `CreateArtisanTablesMigration` (v3, `artisan_quests_*` tables), `CreateImportMapMigration` (v4, `artisan_quests_import_map`), `AddReachedStageMigration` (v5, `artisan_quests_quest.reached_stage`), `CreateKeyChangeLedgerMigration` (v6, `artisan_quests_key_change`) |
| `SqlTables` | Table names of a layout: `LEGACY` (`msquests_*`) or `ARTISAN` (`artisan_quests_*`) |
| `LegacyDataCopier` | One-time transactional copy from `msquests_*` to `artisan_quests_*` (see *Content source*) |
| `repository/` | `SqlRepository` (async base), SQL implementations for Quest, PlayerProfile, Actor, Rotation; `ArtisanQuestSqlRepository` for `artisan_quests_quest/objective` |
| `RecordRowMapper` | Generic JDBI mapper for Java records |
| `ImportLedger` | `artisan_quests_import_map`: what an import wrote, and the quest rows it writes and a rollback removes (see *Imports*) |

**Main schema:**
```
msquests_player_profile (id, name, tracked_quest_id, created_at, updated_at)
msquests_actor          (id, actor_type, created_at, updated_at)
msquests_quest          (id, quest_key, group_key, status, actor_id FK, timestamps)
msquests_objective      (objective_key, quest_id FK, status, type, progress) -- composite PK
msquests_rotation       (actor_id, group_key, rotated_at)

-- v3, used with content_source: artisan (the msquests_* tables stay untouched)
artisan_quests_profile   (like msquests_player_profile)
artisan_quests_actor     (like msquests_actor)
artisan_quests_quest     (id, quest_uid, quest_key, group_key, status, actor_id FK, timestamps)
artisan_quests_objective (quest_id FK, stage_key, objective_key, status, type, progress) -- composite PK
artisan_quests_rotation  (actor_id, group_uid, rotated_at)
artisan_quests_data_copy (one row once the copy is done)

-- v4
artisan_quests_import_map (source, source_id, target, batch, imported_at) -- PK (source, source_id)

-- v5
artisan_quests_quest.reached_stage  -- key of the stage the quest stood on at its last save, NULL before

-- v6
artisan_quests_key_change (from_group, from_key, to_group, to_key, applied_at) -- PK (from_group, from_key); from_key '' for a group
```

A row of `artisan_quests_quest` is resolved by `(group_key, quest_key)`, and a rotation by
the group key (the column is still named `group_uid`). A save never changes these names:
only a key change does (see *Content source*, *Identity and key changes*). `quest_uid` is the uid of
a Document that still carries one, else empty; nothing is resolved by it.

### `bukkit/` - Paper integration

Root package: `com.github.ibanetchep.msquests.bukkit`

| Package | Responsibility |
|---------|----------------|
| `BukkitQuestsPlugin` | Entry point, implements `MSQuestsPlatform`, wires all the components |
| `command/` | Lamp commands: `QuestCommand`, `QuestAdminCommand`, custom parameter types |
| `listener/` | `ServerLoadListener` (config loading), `PlayerJoinListener` (player loading) |
| `event/` | `BukkitEventDispatcher` + Bukkit events mirroring the core events |
| `quest/objective/` | 10 objective handlers (one sub-package per type) |
| `quest/actor/` | `BukkitQuestPlayerActor`, `BukkitQuestGlobalActor` |
| `config/` | `GlobalConfig`, `GlobalConfigLoaderService` |
| `repository/` | `QuestConfigYamlRepository` (Jackson YAML, `quests/*.yml`) |
| `document/` | `quest_group` Documents: `QuestGroupDocumentReader`/`Writer`, `QuestGroupDocumentRepository`, `LegacyContentConverter`, `MigrationMapFile` |
| `migration/` | `ContentMigration` (`/msquests migrate`) |
| `service/` | `QuestPlayerService` (player loading) |
| `lang/` | `BukkitTranslator` (file kept up to date by BoostedYAML, keys served by Artisan's translations, `msquests` bundle) |
| `text/` | `PlaceholderEngine`, `MessageBuilder` |
| `placeholder/` | `QuestPlaceholders` (Artisan namespace `quests`) |
| `placeholderapi/` | `QuestsPlaceholderExpansion` (PAPI alias `msquests`) |
| `zmenu/` | zMenu integration (quest group pagination) |
| `artisan/` | Artisan integration (`editor/` project, `quest_group` kind, `quests:*` actions, `ArtisanChainRunner`, `ArtisanConditionChecker`, data sources, menu commands) |

---

## Artisan integration

**Required** (`depend: [Artisan]` in `plugin.yml`, Artisan API 1.5.0+). At the very
start of `onEnable`, `ArtisanIntegration.resolve` loads `ArtisanAPI` from the
`ServicesManager`; if it is missing or too old, the plugin disables itself with a
SEVERE message, before opening the database. Once the services are wired, `MsQuestsArtisanModule`
is registered and declares:

- **an example template** `daily` (`api.getTemplates()`, files in
  `bukkit/src/main/resources/artisan-templates/daily/`): an `example_daily` group of three
  daily quests, which the editor offers to copy into any project (**+ → From
  a module…**). On first start, Artisan copies it once into the `quests` module folder
  (`plugins/Artisan/modules/quests/`, `EditorProject`); if deleted, it does not come back.
  Bump `TEMPLATE_VERSION` on every change to these files: the editor then offers the
  update to unmodified copies;
- **the module folder** `quests` (`api.getProjectRoots().moduleFolder`):
  the editor files it under the installed Quests module, not among the admin's modules. It
  has the name of the former ordinary project `quests`, which therefore becomes the module
  folder as is, without a move. The module's former project, `plugins/MSQuests/editor/`, is moved there
  once if it contains groups and the folder does not exist yet. A folder already there
  changes key (`addon:quests` instead of its `.artisan/project-id`): its earlier Versions and
  Drafts are no longer attached to it;
- **the `quest_group` Document kind** (`quest_groups/` folder, `quest_group/v1` schema):
  one Document per group, named after the group key, in **any Artisan
  project** (`ArtisanProjectFiles` on `api.getProject()`), not only the module's. A group's
  action chains run in the project that holds its Document, so that its menu
  references resolve there. Quests are loaded from there with
  `content_source: artisan` (see *Content source*); otherwise from `quests/*.yml`.
  `onReload` (publish, `/artisan reload`) reloads the quests when these Documents have
  changed (SHA-256 fingerprint), and does nothing otherwise;
- **its editor view** `artisan-editor/ui.js`: the repository's `editor/` folder (TypeScript + React, against `@artisan/editor-sdk`, taken
  from `editor/vendor/` until the SDK is published) builds it into
  `bukkit/src/main/resources/artisan-editor/` (`cd editor && npm ci && npm run build`, output
  committed: the Gradle build does not need Node). Artisan serves it to the editor, which
  loads it for the `quest_group` kind: group view, then quest view (stages, objectives,
  `run_command` rewards, texts in the Translations panel). `EDITOR_SDK` must equal the
  SDK version the build prints;
- **the `quests:*` actions** (`QuestActions`), usable in any Artisan chain:

| Action | Arguments | Effect |
|---|---|---|
| `quests:start` | `group`, `quest` | Starts the quest for the player's actor, with the group's rules (limits, requirements); names it in chat and tracks it when the player tracks no quest still in progress |
| `quests:abandon` | `group`, `quest` | Abandons the active instance: it becomes `FAILED` and still counts in the period; if tracked, it no longer is |
| `quests:track` | `group`, `quest` | Tracks / untracks the active instance (like `msquests:track`) |
| `quests:rotate` | `group`, `quest` | Swaps the active instance for another one of the group |
| `quests:complete` | `group`, `quest` | Completes the active instance, rewards included |
| `quests:advance` | `group`, `quest`, `objective` | Validates an objective bound to an NPC on the active instance: a `talk_npc` completes, a `deliver_item` with an `npc` takes the whole missing amount or nothing |
| `quests:distribute` | `group` (primary), `amount?` | Distributes `amount` quests, otherwise applies the group's distribution |
| `quests:action_bar` | `text` (primary, ltext) | Shows the text in the action bar (Artisan's core has none) |
| `quests:boss_bar` | `text` (primary), `color`, `style`, `show_progress`, `duration` | Per-player boss bar, updated in place, hidden `duration` s after the last call; filled with the chain's `progress_ratio` |

`group` is a `document_ref` to `quest_group`: the editor offers a picker, draws
the edge and follows a rename. Its value is the group key (a qualified reference
`project:daily` is reduced to `daily`), so it also works for a group still read from
`quests/*.yml`, but the picker stays empty as long as no `quest_group` Document exists.
`quest` is the quest key in the group. Both go through `ActionRuntime.text`,
so the `{key}` of an iterated line is interpolated. The targeted actor is the one of the actor type
of the group that the player belongs to; unknown data logs a warning and the chain
continues.

### Game events: Triggers react to quests

The module declares six Game events (`QuestGameEvents`),
so a Trigger (`triggers/<id>.yml`, `on: quests:completed`), a conversation or another module
reacts to a quest without a hook in its group.

| Game event | Context (`{event.…}`) | Fired when |
|---|---|---|
| `quests:started` | `group`, `quest`, `actor_type` | an instance starts |
| `quests:objective_completed` | + `stage`, `objective`, `objective_type` | an objective reaches its target |
| `quests:stage_completed` | + `stage` | every objective of a stage is done (before `completed` for the last one) |
| `quests:completed` | `group`, `quest`, `actor_type` | the quest completes (forced completion included) |
| `quests:expired` | same | its duration or its period ran out |
| `quests:abandoned` | same | `quests:abandon` (status `FAILED`) |

`group`, `quest`, `stage` and `objective` are the keys an author writes.
A quest belongs to an actor: the event fires once for each online member, on the thread
that owns that player (the lifecycle hops to the server thread to read the members first).
Nothing is read or scheduled while no listener observes the event. A cancelled core event
fires nothing. `BukkitEventDispatcher.setObserver` is the hook; the module clears it on disable.

### Statistics: the Quests tab of the editor

`QuestStats` puts the quests in Artisan's statistics (Artisan ADR `stats-foundation`, API 1.5.0).
It observes the same core events as the Game events (`BukkitEventDispatcher.setObserver`, the two
chained).

**Events**, recorded as they happen, once per member of the quest's actor:

| Stat event | Dimensions | Value |
|---|---|---|
| `quests:started` | `group`, `quest` | - |
| `quests:stage_completed` | `group`, `quest`, `stage` | seconds since the quest started |
| `quests:completed` | `group`, `quest` | seconds since the quest started |
| `quests:abandoned` | `group`, `quest` | - |
| `quests:expired` | `group`, `quest` | - |

They are stored per hour and row by row (`BOTH`). A quest whose actor names no member (the
`global` actor) is not recorded: a Stat event of a player needs one. The dimensions are the keys
an author writes: a renamed quest starts a new line.

**Figures computed on demand** (`StatsApi.declareQuery`, 60 s of cache, parameter `group`), only
with `content_source: artisan`, from the quest tables (`QuestFiguresSqlSource` reads,
`QuestFigures` in `core/stats` computes, pure and tested):

- `quests:progress`: per quest, how many rows were started, are in progress, completed, expired or
  abandoned, and the median time from `created_at` to `completed_at`.
- `quests:stuck`: per quest and stage, how many quests in progress stand on that stage, with the
  median and the longest time on it. A quest stands on the first stage, in the Document's order,
  that still has an objective to complete.

**A row still `IN_PROGRESS` is not always in progress.** Expiry in storage only happens at a reset
the server saw (step 7 of the lifecycle), and a group's end or a quest's own duration still expire on
load only. Both figures ask the group whether a row has lapsed (`QuestGroupConfig.hasLapsed`: a reset
since it was created, or the group ended, the same rule as `Quest.shouldExpire`): `quests:progress`
counts it as expired, `quests:stuck` leaves it out.

**Quest times** come from `artisan_quests_quest.completed_at`, set when a quest completes
(`QuestLifecycleService`). A quest completed before that has none: `QuestFiguresSqlSource` takes the
end of its last objective instead (`artisan_quests_objective.completed_at`), and only a quest with
neither stays out of the median.

**Stage times** come from `artisan_quests_objective.completed_at`, which `ArtisanQuestSqlRepository.save`
sets the first time it saves an objective as completed (and clears if it is reset). A quest
entered its stage when the last objective of the stages before ended, or when it started. Rows
completed before this version have no time: their stage counts from the quest's start.

**The tab** is `editor/src/QuestStatsTab.tsx` (`FrontendModule.stats`, editor SDK 1.23), its
arithmetic in `editor/src/stats.ts` (tested): one group at a time, the period's counts from the
events, the funnel of a group handed out in list order (`distribution.strategy: sequential`), a
line per quest sorted by the share not finished, and the stages where quests stand.

### Rewards, hooks and requirements: Artisan chains

A quest's hooks (`actions.start`, `objective_progress`, `objective_complete`, `complete`,
each run after the group's hook for the same event) and the 7 group hooks (`actions` key; former names `on` and `rewards`, still read) (`actions.quest_start`, `quest_complete`,
`objective_progress`, `objective_complete`, `quest_distribution`, `actor_load`,
`all_period_quests_complete`) are Artisan chains (structured wire: `{action: args}`,
`if/do/else`). The core carries them as an opaque `ActionChain` and runs them through the
`ChainRunner` port; `ArtisanChainRunner` passes them to `ModuleActionsApi.run` in the
`quests` project, **once per online member of the actor** (a global or guild group therefore runs
one console command per member), after a hop to the main thread if needed.

Bindings (`ChainContext#args`): `actor`, `actor_name`, `group`, `group_title`, `quest`,
`quest_title`, `objective`, `objective_title`, `progress`, `amount`, `progress_ratio`,
`objectives` (each objective rendered with the group's `objective_line`, default
`<newline> - {objective_name}`), `tracked` (per player), plus all the former
MSQuests placeholders (`quest_name`, `objective_progress`, `quest_tier_name`...).

There is no longer a list of rewards to display: what the player wins is written in the
quest description or in the menu item. The legacy conversion appends the `name` of the
former actions to the end of the description, and `%quest_rewards%` (zMenu) is empty. A quest's `requirements` and an
objective's `conditions` are Artisan conditions (`Conditions`), tested through `ConditionChecker` /
`ArtisanConditionChecker` (`ConditionsApi.test`); an offline player or a call off
its thread is false. They are validated (`ConditionsApi.validate`) on every
load, and errors are logged.

The in-house actions and conditions (`command`, `message`, `title`, `boss_bar`,
`permission`, `placeholder`...) no longer exist. `LegacyActions` converts them on the fly
(`quests/*.yml` on every load, migration to Documents, legacy steps left
in a Document): `command` → `run_command` (console), `message` → `send_message`
(`objective_template` → `objective_line`), `title` → `show_title`, `give_item` →
`give_item`, `action_bar`/`boss_bar` → `quests:*`, `%quest_name%` → `{quest_name}`,
`%msquests_x%` → `%quests_x%`, conditions → `has_permission`, `placeholder_equals`,
`placeholder_match` or `expression` (the only one that reads bindings). Differences noted in the
migration report: `give_item` no longer drops on the ground what does not fit, unknown condition
dropped.

Placeholders: `QuestPlaceholders` is registered in Artisan's `PlaceholderRegistry`
(namespace `quests`, exposed to PAPI); `%msquests_*%` stays as a PAPI alias (C7). New
keys `status_<group>:<quest>` and `completed_<group>:<quest>`.

The data sources and commands below remain. A source is named `quests:*` and still answers to
its former `msquests:*` name, an alias the editor does not list (C7):

| Data source | Stability | Content |
|---|---|---|
| `quests:groups` | STATIC (`key`) | Quest groups + the actor's counters, nested `quests[]` |
| `quests:quests` | STATIC (`id` = `group:key`) | Full catalog: config + `stages[] > objectives[]`, with the actor's progress laid over it |
| `quests:active` | DYNAMIC | The actor's ongoing instances, objective by objective |
| `quests:npc` | DYNAMIC | What the quests expect from NPCs for the player (see *Quests and NPCs*) |

Three parameters, common to the three sources:

- `player` — target a player other than the one opening the menu (by name, must be online)
- `actor` — which actor to read: `player` (default), `global`, or any other registered type
- `group` — restrict to one group (`quests:quests`, `quests:active`)

`ActorResolver` (in `core/registry/`) resolves (player, actor type) via
`QuestActor#isMember`, never by identity: a future guild actor works without
touching the integration. It lives in `core` because it owes nothing to Artisan —
commands, placeholders and menus ask the same question.

Likewise, `ActorQuestGroup#getCurrentAttempt(questKey)` answers "the actor's current
attempt at this quest" (active instance, otherwise the most recent non-expired one of the
period). It is the question every display surface asks; it is
resolved once, in the domain.

**Catalog = config + progress laid over it.** `quests:quests` is keyed on the
**configs**, not on the instances: all the quests of a group appear, started
or not, and the player's state is laid over them. A quest never started therefore still
exposes its stages, its objectives (with their target) and its rewards, at zero
progress. This is what allows a "rankup" menu that shows the full tree and the progress.

This assumes an objective's target is readable without an instance: `QuestObjectiveConfig`
declares `getTarget()`, and `AbstractQuestObjective` reads it from there, instead of receiving it as a
constructor argument. Catalog and live instance therefore cannot diverge.

**Editor preview from the draft.** The editor view computes the three sources from the quest
groups being edited (`editor/src/sourceRows.ts`, `FrontendModule.localPreviewRows`), so a quest
menu previews the draft before any deploy. The definition fields (titles, limits, stages,
objectives and their targets) come from the draft; the player's fields (status, progress,
counters, `period_end`) from the server's rows, matched by key (`ctx.serverRows`, Artisan editor
SDK 1.12). A quest the draft adds shows the neutral state, one it removes disappears; an
instance of `quests:active` whose quest is gone from the draft is dropped. Of an attempt, only
what the server stores is taken (each objective's progress and COMPLETED/FAILED status, by
objective key): completion, ratios, the current stage and objective are derived again over the
draft with the domain's rules, so a lowered target or a removed stage previews as the server will
show it after the deploy. An objective keeps
the server's name while its type and target are unchanged, otherwise it is named from the
default `objective.<type>` texts (an admin's own wording in `lang/` shows after a deploy). The
`group` parameter narrows the rows like the fetcher (`ctx.params`). An older editor passes no
context: groups and quests show the draft at neutral state, `quests:active` the server.
`testdata/sources/*.json` pins the definition fields both sides must produce, and stored
attempts laid over the document:
`QuestSourceVectorsTest` (plugin) and `sourceRows.test.ts` (editor) read the same files.
The bundle still declares SDK 1.10, so it loads on an older Artisan.

**Quest journal.** `/quests` (player command `msquests:journal`, permission
`artisanquests.journal`, granted to everyone) opens the menu `quests:journal`: the quests in
progress from `quests:active`, the tracked one glowing, a click tracks or untracks
(`quests:track`). The menu ships as a system file (`artisan-templates/system/menus/journal.yaml`,
template `quests_files`): Artisan keeps it in the module's folder, where the admin edits it in the
editor, and writes the command as `commands/quests.yml` (name, aliases, permission). An active row
carries `objective_name`, `objective_progress` and `objective_target`, the objective to do next,
so the journal names it without walking `stages`. Raise `SYSTEM_VERSION` when the menu changes.

Three commands callable from a menu button: `msquests:track <id>` (toggle),
`msquests:rotate <id>` and `msquests:contribute <id>`, where `<id>` is either an instance's UUID
or a `group:key`. `contribute` gives each ongoing objective that implements
`ContributableObjective` what the player can provide (inventory items for `deliver_item`,
money for a bank objective provided by a third-party plugin), never more than what is missing. The
progress is written right away (`progressObjectiveNow`), not batched: what the player
gave has already left their inventory.

**Raw rather than pre-formatted.** Formatting belongs to the menu. Rows
carry numbers (`objective_progress` / `objective_target`), lists
(`stages[]`) and absolute instants in epoch millis (`period_end`,
`expires_at`) — never an already composed string. On the Artisan side, the Template
recomposes what it wants:

```
{objective_progress}/{objective_target}
{period_end.until()}
```

`rewards_lore`, `countdown`, formatted `period_end` and `expires_in` were removed
on 2026-08-05: they only existed because the Artisan runtime could not
join a list or format a duration (ADR `expression-parity`).

**Constraint**: fetchers run on the main thread when the menu renders. They only read
the in-memory registries — never a repository, never I/O. An unloaded
actor (offline player) gives neutral values, not a wait.

Build: `artisan-core-api` is `compileOnly` (provided by the Artisan plugin, never shaded),
version `artisanApiVersion` in `gradle.properties`, from repo.artisanmc.net/releases.

---

## Domain model

### Entity hierarchy

```
QuestGroupConfig (group template)
  |-- QuestConfig (quest template)
        |-- QuestStageConfig
              |-- QuestObjectiveConfig

QuestActor (player or global)
  |-- ActorQuestGroup (per-group tracking)
  |-- Quest (runtime instance)
        |-- QuestStage
              |-- QuestObjective (tracked progress)
```

### Quest lifecycle

```
QuestConfig         Quest              QuestStage           QuestObjective
(YAML template) --> (IN_PROGRESS) ---> (PARALLEL/SEQ) ----> (PENDING)
                                                             (IN_PROGRESS)
                                                             (COMPLETED)
                    (COMPLETED)  <--- all stages done  <--- all objectives done
                    (EXPIRED)    <--- duration/cron expiry
```

1. **Distribution**: `QuestDistributionService` selects the candidate quests (RANDOM strategy with tiers). A SEQUENTIAL group (`ladder` in a file is the same) is not distributed but synchronised (`QuestLifecycleService.syncLadder`): the first quest not done, by its `completed_when` when it has one, else by its attempts (`LadderSteps`, Artisan conditions with the actor's values bound, `ConditionLadderSteps`) is the only active one, on actor load, after a completion's rewards, on the one-minute refresh and when `quests:quests` is read; `QuestRows` derives `status_key` from it
2. **Start**: `QuestLifecycleService.startQuest()` validates the preconditions (`QuestStartResult`) and creates the instance
3. **Progress**: Bukkit handlers detect game events -> `QuestProgressService.progressObjective()` with batching
4. **Objective completion**: When `progress >= target`, the objective is completed, the objective actions run
5. **Stage completion**: When all the stage's objectives are completed, the next stage activates
6. **Quest completion**: When the last stage is completed, the reward actions run
7. **Expiration**: `QuestLifecycleService.expireQuests()` checks `shouldExpire()` (duration or cron)
8. **Rotation**: `rotateQuest()` replaces an active quest with another candidate of the same group

### Actor types

- **`QuestPlayerActor`**: Individual quests per player
- **`QuestGlobalActor`**: Quests shared server-wide (all players contribute)

Actors own `ActorQuestGroup`s that track the quests per group and the rotations per period.

---

## Services layer

Services orchestrate all the business logic. They operate on the in-memory registries and delegate persistence to the async repositories.

| Service | Responsibility |
|---------|----------------|
| `QuestLifecycleService` | Start, complete, expire, rotate, distribute, refresh quests |
| `QuestProgressService` | Objective progress with batching (`PendingObjectiveProgress`) and flush |
| `QuestDistributionService` | Candidate selection, precondition validation (`canStartQuest`) |
| `QuestConfigService` | Config loading/reloading from the repository |
| `QuestService` | Quest CRUD via repository, registry management |
| `QuestActorService` | Actor loading, linking with profiles |
| `PlayerProfileService` | Player profile CRUD, linking with actors |
| `QuestPlayerService` (bukkit) | Full loading of a player (actor + profile + quests) |

---

## Event system

Two-level event-driven architecture:

```
Bukkit handler (BlockBreakEvent, etc.)
    |
    v
Core Service (QuestProgressService)
    |
    v  dispatch()
EventDispatcher (core interface)
    |
    v  (implementation)
BukkitEventDispatcher
    |
    v  callEvent()
Bukkit PluginManager (ObjectiveProgressEvent, QuestCompleteEvent, etc.)
```

**Core events (cancellable):**
- `CoreQuestStartEvent` / `CoreQuestStartedEvent`
- `CoreQuestCompletedEvent`
- `CoreQuestObjectiveProgressEvent` / `CoreQuestObjectiveProgressedEvent`
- `CoreQuestObjectiveCompletedEvent`

**Core events (notifications only, no Bukkit mirror):** `CoreQuestStageCompletedEvent`,
`CoreQuestExpiredEvent`, `CoreQuestAbandonedEvent`; they feed the Game events above.

The other core events have their Bukkit mirror in `bukkit/event/`.

---

## Registries

In-memory storage with `ConcurrentHashMap` for thread safety:

| Registry | Key | Value | Role |
|----------|-----|-------|------|
| `QuestConfigRegistry` | `String` (group key) | `QuestGroupConfig` | Group configs loaded from YAML |
| `QuestRegistry` | `UUID` | `Quest` | All the active quests in memory |
| `QuestActorRegistry` | `UUID` | `QuestActor` | Loaded actors (connected players + global) |
| `PlayerProfileRegistry` | `UUID` | `PlayerProfile` | Connected player profiles |
| `ActorTypeRegistry` | `String` (type name) | `Class<? extends QuestActor>` | Registered actor types; reported to the editor as the option list `quests:actor_types` (`MsQuestsArtisanModule.registerActorTypes`, Artisan API 1.4.0), again at each registration |

---

## Factories

Registry + factory pattern for polymorphism:

| Factory | Annotation | Registration | Creation |
|---------|------------|----------------|----------|
| `QuestFactory` | - | - | `Quest` from config, DTO, or parameters |
| `QuestObjectiveFactory` | `@ObjectiveType` | `register(configClass, objectiveClass, handler)` | `QuestObjectiveConfig` and `QuestObjective` from DTO |

The factories use JSON Schema validation (generated from `@ConfigField`) to validate configurations.

---

## Persistence

### Async pattern

All repositories return `CompletableFuture`. Execution happens on a single-thread `ExecutorService` (via `DbAccess.getSingleThreadExecutor()`).

```java
// SqlRepository base
protected <T> CompletableFuture<T> supplyAsync(Callable<T> callable) {
    return CompletableFuture.supplyAsync(() -> callable.call(), executor);
}
```

### Batched progress

`QuestProgressService` accumulates progress in a `PendingObjectiveProgress` map and flushes it periodically or when an objective reaches its target. This avoids a DB write on every micro-event.

### Atomic execution

`AtomicLocalQuestExecutor` uses a `ReentrantLock` per quest (identified by UUID) to guarantee that only one operation modifies a quest at a time. Execution happens on virtual threads.

---

## Objective types

Each objective type follows a 3-class pattern + registration:

| Type | Bukkit event | Specific config |
|------|-----------------|-------------------|
| `block_break` | `BlockBreakEvent` | material |
| `kill_entity` | `EntityDeathEvent` | entity type |
| `fishing` | `PlayerFishEvent` | item (`item` + `match`, legacy `fish_type`) |
| `execute_command` | `PlayerCommandPreprocessEvent` | command pattern |
| `craft_item` | `CraftItemEvent` | item (`item` + `match`, legacy `material`) |
| `breed_animal` | `EntityBreedEvent` | entity type |
| `deliver_item` | `msquests:contribute` (menu) | item (`item` + `match`, legacy `material`), amount — inventory then carried shulkers (`deliver_item.include_shulker_boxes` in config.yml) |
| `harvest_crop` | `BlockBreakEvent` | crop type |
| `talk_npc` | none: `quests:advance` (an NPC module) | `npc`, `conversation?` |

An objective's **item** (`ItemTarget`) is an Artisan item spec: the fields of a menu button's appearance (`material`: vanilla, `item:<captured id>` or `nexo:<id>`…; `title`, `lore`, `enchants`, `custom_model_data`), built and compared by `api.getItems()`. `match` lists the criteria (`material`, `custom_item`, `name`, `lore`, `enchants`, `custom_model_data`, `damage`, `exact`); absent, those the item carries. A legacy bare material is compared on the material alone, and is rewritten as `item` + `match: [material]` on save. No item: any item.
| `placeholder` | Polling scheduler | placeholder, interval, condition |
| `travel` | `PlayerMoveEvent` | distance |

### Quests and NPCs

The quests hold no NPC: they name one by id, and an NPC module (`artisan-npcs`) decides what a
click does. Three places name an NPC, all in the quest:

- `giver: {npc, conversation?, line?}` on a quest: the NPC that hands it out;
- a `talk_npc` objective: `npc`, `conversation?`, `line?`;
- a `deliver_item` objective with `npc`, `conversation?` and `missing?` (the conversation played
  while the player does not carry the whole amount), `line?` and `missing_line?`. Without `npc` it
  stays delivered from a menu.

A `line` is what the NPC says, written in the quest: a text, or one per language
(`{fr: …, en: …}`), kept as written. It spares a conversation file for a single sentence; the NPC
module has it said by the NPC's speaker (`conversations:say`). A conversation named beside it wins.

`quests:npc` (`QuestNpcs`, alias `msquests:npc`; parameters `npc?` and `player?`) answers for one player, in the order
an NPC should consider them: the objectives in progress bound to an NPC (`kind: objective`, oldest
quest first, objective conditions applied), then the quests a giver may start now (`kind: offer`,
`canStartQuest`). Each row carries `npc`, `group`, `quest`, `objective`, `objective_type`, `ready`
(false for a delivery whose items are not all carried), the `conversation` to play (`missing`
when not ready, empty when none) and the `line` to say (`missing_line` when not ready, empty when none). The NPC module starts an offer with `quests:start` and validates
an objective with `quests:advance`. A delivery to an NPC is all or nothing: the inventory is counted
again at validation, nothing is taken while the amount is short.

A quest with a giver in a group that also distributes automatically can be handed out by the draw
before the player meets the NPC; the editor warns about it and the server allows it.

---

## Action types

No more action types of our own: rewards and hooks are Artisan chains (see
*Rewards, hooks and requirements*). The vocabulary is that of Artisan's core plus
the `quests:*` actions.

------|-------|
| `command` | Runs a server command |
| `player_command` | Runs a command as the player |
| `player_message` | Sends a chat message |
| `player_actionbar` | Shows an action bar message |
| `player_title` | Shows a title/subtitle |
| `player_bossbar` | Shows a boss bar |
| `give_item` | Gives an item |

All actions support dynamic placeholders via `PlaceholderEngine`.

---

## Configuration

| File | Content |
|---------|---------|
| `core/src/main/resources/config.yml` | Global config (DB, language, `content_source`) |
| `bukkit/src/main/resources/quests/*.yml` | Quest group definitions (Jackson YAML) |
| `core/src/main/resources/lang/*.yml` | Translation files |
| `plugin.yml` | Plugin descriptor (Paper, Folia, Spigot) |

Quest configs are loaded by `QuestConfigYamlRepository` with Jackson (`SNAKE_CASE` naming strategy),
or by `QuestGroupDocumentRepository` with `content_source: artisan`.

### Content source (`content_source`) and migration

Read at startup only; a change requires a restart (`/msquests reload` points it out).

| `content_source` | Content | Progress |
|---|---|---|
| `legacy` (default) | `quests/*.yml` | `msquests_*`, by `(group_key, quest_key)` |
| `artisan` | `<project>/quest_groups/<group>.yml` (or `.yaml`, the `.yml` copy wins) of all Artisan projects (`quest_group/v1` Documents) | `artisan_quests_*`, by `(group key, quest key)` |

The group key is the file name and a quest is identified by its key in the group: a file
written by hand needs nothing else (see *Identity and key changes* below).
`QuestGroupDocumentReader` produces the same `QuestGroupConfigDTO` as the YAML reader (`ltext`
texts resolved in the manifest's `default_lang`, `duration` as `24h`/`90m`, cron with
`reset.timezone`) and rejects the whole file on an error, with the path of the faulty value first:
a `uid` already taken (server-wide), an `old_key` that is still a key, repeated objective key in a
quest, etc. A group key is unique on the server, since commands and placeholders
name a group by its key alone: two projects carrying `daily.yaml` are reported with both
paths, and neither loads (a reload is then refused as a whole). Actions and conditions keep the MSQuests format for now (`type: ...`).

#### Identity and key changes

A quest's identity is `(group key, quest key)`, in the file and in the database alike. A key
is an identifier, not a name (what players read is the `title`, free to change), so changing
one is rare. A group or quest whose key changed keeps its progress by saying what the key
was: `old_key` (one key or a list) on the group or on the quest.
`QuestGroupDocumentReader.keyChanges` turns a Document's former keys into `KeyChange`s, `QuestConfigLoad` carries those of the groups that
loaded, and `QuestConfigService` hands them to `KeyChangeRepository` **before** publishing
the groups, at startup and on every reload (which rebuilds the actors from the database
right after):

| `KeyChange` | From | Moves |
|---|---|---|
| `Group(from, to)` | the group's `old_key` | `group_key` of its quest rows, its rotations |
| `Quest(group, from, to)` | a quest's `old_key` | `quest_key` of its rows |
| `GroupUid(uid, group)` | the group's `uid` | rotations stored under the uid |
| `QuestUid(uid, group, quest)` | a quest's `uid` | the keys of the rows whose `quest_uid` is that uid |

`KeyChangeSqlRepository` applies them in one transaction (groups, then uids, then quests).
A change of key is applied **once per database** and written to `artisan_quests_key_change`
(one row per former place, a group or a quest of a group, with what it became). Found there,
it moves nothing, which is why `old_key` may stay in the file. Rows that appear under the
former key afterwards were written by a server of the network that still loads the content
from before the change (the actor has no such quest there any more, so it hands them a new
one): adding them would give the actor the same quest twice, so they stay where they are and
each load logs how many are ignored (`KeyChangeRepository.Left`). What a player does on such a
server between the two publications is therefore lost: the content of a group is to be
published on every server that runs it. A place that becomes a key again can be left again
(taking a key forgets that it was left), a change towards another destination than the one
written is a new one, and a later change of the same quest (`old_key: [mine, dig]`) does not
reopen the first. The rows a `uid` points to are outside that table and move whenever some
are found elsewhere. The repository first reads the keys in use (one pass per table) and runs
a statement only for a former key some row carries. If the move fails, a reload is refused as
a whole; at startup the groups that declare a former key are skipped, so none starts over next
to progress it cannot find.

`uid` is what identified groups and quests before: optional now, and read as one more former
key, so a server whose rows were keyed by uid moves them onto the keys at its first load,
with no step to run. The editor no longer writes one (it keeps those a file has) and writes
`old_key` when a quest's key changes. `/msquests migrate` writes none either, and
`LegacyDataCopier` copies the rows under their keys. The BeautyQuests import still writes
uids (derived from the BeautyQuests id), which load like any older Document.

The reader refuses a Document whose `old_key` is still the key of a quest of the group (or,
for a group, of a group of the server), or is claimed twice: the rows would go to the wrong
quest. A group key holds at most 64 characters, the width of `artisan_quests_rotation.group_uid`.

Not covered: the statistics events already recorded keep the former key (`group`, `quest`
dimensions), and going back to a jar that resolves rows by uid loses the rotations counted
since (their uid was replaced by the key) and the rows of Documents without a uid.

Moving a server over (no step touches `quests/*.yml` or `msquests_*`):

1. `/msquests migrate` (dry run): converts in memory, re-reads each produced Document and
   compares it with the original group, counts what the database copy will do, and writes
   `migration/report-<date>.txt`. Nothing else is written.
2. `/msquests migrate --confirm`: writes the missing Documents into the `quests` module folder
   (`plugins/Artisan/modules/quests/`, created if missing; never over
   an existing Document), reloads Artisan's projects, and writes `migration/map.yaml` (the groups and quests converted, `objective -> stage`).
   The Documents carry no `uid`; a `uid` an earlier version of the migration wrote (in the map or in
   a Document) is kept and copied along, so that run still matches. Re-run, it finds a Document
   whose file name changed since by its `old_key`.
3. `content_source: artisan` then restart: before any loading, `LegacyDataCopier`
   copies `msquests_*` into `artisan_quests_*` in one transaction (counts verified, otherwise
   rollback), only once. Without `map.yaml` while `msquests_quest` has rows, the
   plugin refuses to start.
4. `/msquests stats` before and after to compare. Rollback: `content_source: legacy`
   or the old jar; progress made in the meantime stays in `artisan_quests_*`.

#### Content changed under a quest in progress

A stored quest is rebuilt from the content of the moment each time its actor loads
(`QuestFactory.buildQuest`): each objective takes the progress stored under its key. What the
actor did or passed stays theirs, whatever the content becomes:

- **An objective completed once stays completed** (`AbstractQuestObjective.isCompleted`): its
  stored status wins over a target raised afterwards. A target lowered under the progress
  completes it.
- **A stage passed stays passed** (`QuestStage.isPassed`): a save records the stage the quest
  stands on (`artisan_quests_quest.reached_stage`), and the stages that come before it in the
  content are behind the actor. A stage inserted before it, an objective added to a finished
  stage, or stages reordered do not send them back; an actor who has not reached the place
  yet does the new stage. The legacy `msquests_quest` table records no stage: there the
  current stage stays the first one with an objective left. When the stage recorded is gone, the current stage is the first one
  with an objective left. A row from before the column gets it at its first load.
- **What a change of content completed is settled when the actor loads**
  (`QuestLifecycleService.settleLoadedQuests`, called by `QuestActorService.loadActor`): a quest
  otherwise only reacts when one of its objectives completes in play. An objective whose progress
  reached a lowered target gets its completion (event, `objective_complete` actions, the stage's
  event once); a quest with nothing left is completed, rewards included. An objective stored as
  completed is never run again.
- **An objective's progress follows its key and its type** (`QuestFactory.stored`): read under its
  key, else under one of its `old_key` (one key or a list, on the objective; the next save writes
  it under the current key, no row is moved); a row stored for another objective type is ignored,
  the objective starts from zero. The reader refuses an objective `old_key` that is still an
  objective of the quest or is claimed twice.
- **A quest moved to another group keeps its rows** when it says where it was: `old_key:
  { group: story, key: mine }` on the quest gives a `KeyChange.QuestMoved`, applied with the
  other key changes. `QuestGroupDocumentRepository` drops the group whose quest claims a place
  that is still a quest, or one already claimed.
- **In a `sequential` group, a step without `completed_when` added behind the actor counts as
  done** (`ladderIndex`): the quest in progress is not dropped for it.
- **A quest in progress whose config left its group keeps its active slot**
  (`ActorQuestGroup.getHeldSlots`): its row is ignored, not its place, so no extra quest is
  handed out meanwhile.

`QuestContentChangeTest` holds one test per kind of change. Its `harmful…` tests pin what is
still lost or wrong: a key changed without `old_key` (objective, or quest moved to another
group), the row of a dropped objective key found again when a later objective of the same type
reuses the key, and a reset added to a group that had none. The editor writes an objective's
`old_key` when its key changes (`objectiveOut` in `editor/src/model.ts`). The editor's
preview follows the same rules (`editor/src/sourceRows.ts`, vectors in `testdata/sources/`).


#### What a change does, said before it is published

The rules above are applied silently at the next load. `core/impact` reads them ahead, so the
author is told before publishing: `ContentImpact.of(before, after, key changes, claimed places,
ImpactSource)` compares the group the server loaded with the one about to be published and
returns `Impact`s, each a loss (actors lose something they had) or a notice (they move on, or
content added behind them is not asked of them), with how many quests in progress it touches.
`ImpactSource` counts (`QuestImpactSqlSource`: three grouped reads of `artisan_quests_quest`
and `artisan_quests_objective`), `ImpactMessages` holds the sentence of each code in English
and French.

| Code | Loss | Said when |
|---|---|---|
| `group.removed` | yes | the file is deleted and no other group names it in `old_key` |
| `quest.removed`, `quest.replaced` | yes when in progress | a quest key is gone and nothing claims it; `replaced` when exactly one quest is gone and one is new (a key changed by hand: the sentence says to write `old_key`) |
| `objective.replaced`, `objective.type_changed` | yes | an objective key gone and a new one of the same type on the same stage, or a type changed under the same key |
| `group.renamed`, `quest.renamed`, `quest.moved` | no | `old_key` moves the progress (once per database) |
| `objective.target_raised`, `objective.target_lowered`, `objective.added`, `objective.removed` | no | who has more to do, who completes at the next load |
| `stage.added`, `stage.removed`, `stage.removed_last` | no | who is past it, who moves on or completes the quest |
| `group.reset_added` | no | a reset on a group that had none: earlier completions stop counting |

`QuestGroupChangeCheck` (`bukkit/document`) wraps it for a `quest_group` Document: the file the
reader refuses is a problem, the rest are the impacts in the author's language. It is free of
Artisan's types; `QuestGroupDeployCheck` hands it to `DocumentChangeCheck` (the Deploy review)
when the server's Artisan has API 1.9.0 (`MsQuestsArtisanModule.groupKind`). On an older
Artisan the kind is declared without it and a deployment says nothing, as before. One test per code in `ContentImpactTest`.

In the editor, changing the key of a quest the file already has asks what becomes of the
progress (`undecidedKey`, `chooseKeyChange` in `editor/src/model.ts`): keep it (`old_key` is
written) or start from zero (the quest counts as new). Unanswered, the file is written as
"keep": nothing is lost by omission.

### Imports from other quest plugins

`MsQuestsArtisanModule` registers the source `msquests:beautyquests` with Artisan's import contract
(Artisan ADR `data-imports`, API 1.7.0; the source's namespace is the module id). Code in
`bukkit/.../importing/`:

| Class | Role |
|---|---|
| `BeautyQuestsContent` | quest files → `quest_group/v1` Documents (`beautyquests`, `beautyquests_repeatable`), pure; each quest keeps its BeautyQuests id (`quest_<id>`, uid derived from it) |
| `BeautyQuestsProgress` | players' data, `players/*.yml` or BeautyQuests' database, 1.0 and 2.x layouts |
| `BeautyQuestsRows` | one player's progress → the `QuestDTO` row written, pure |
| `BeautyQuestsImporter` | plan / apply / rollback; blocks unless `content_source: artisan` |

Before writing, each converted group is read back by `QuestGroupDocumentReader` and each objective
built by the objective factory, as the quest reload does. Files go to the `quests` module folder; the
ledger keeps `<path>#<sha256>`, and a rollback deletes a file only if its hash still matches. A
player's quest row is written with its objectives and its ledger row in one transaction
(`ImportLedger.writeQuest`); the ledger keeps a fingerprint of its status and objectives, and a
rollback keeps a row a player moved since. Online players are set aside, by the import and by the
rollback (`player_online`; the list is a snapshot taken once, the run being off the game threads). A
group already in the ledger is not rewritten: progress is written only for the quests its file on
disk holds (`quest_not_imported` otherwise). A rollback keeps a group file while imported rows remain
(`in_use`).

---

## Key dependencies

| Dependency | Version | Module | Usage |
|------------|---------|--------|-------|
| Paper API | 1.21.8 | bukkit | Minecraft server API |
| Lamp | 4.0.0-rc.16 | bukkit | Annotation-driven command framework |
| BoostedYAML | 1.3.7 | bukkit | Config loading with auto-update |
| FoliaLib | 0.5.1 | bukkit | Folia-compatible scheduler abstraction |
| PlaceholderAPI | 2.11.6 | bukkit | Placeholders (optional) |
| zMenu | 1.1.1.0 | bukkit | GUI menu integration (optional) |
| Jackson | 2.20.0 | core, bukkit | JSON/YAML serialization |
| json-schema-validator | 1.5.9 | core, bukkit | Objective/action config validation |
| cron-utils | 9.2.1 | core | Cron expressions for reset/expiration |
| JDBI 3 | 3.49.6 | database | SQL abstraction |
| HikariCP | 5.1.0 | database | Connection pool |
| H2 | 2.3.232 | database | Embedded DB (dev/test) |
| MockBukkit | 4.41.0 | bukkit (test) | Bukkit server mock |
| Mockito | 5.14.2 | bukkit (test) | Mocking |
| TestContainers | 1.19.7 | database (test) | MySQL container for integration tests |

---

## Tests

| Type | Module | Tool | Prerequisite |
|------|--------|-------|-----------|
| Objective unit tests | bukkit | MockBukkit + Mockito | - |
| Config unit tests | bukkit, core | JUnit 5 | - |
| SQL integration tests | database | TestContainers MySQL | Docker |
| Utility tests | core | JUnit 5 | - |
| Statistics figures | core, database (`QuestFiguresSqlSourceTest`, H2) | JUnit 5 | - |

**Base class**: `AbstractObjectiveHandlerTest` provides the MockBukkit setup, the plugin/registry mocks, and a `createObjective()` helper that builds the actor -> quest -> stage -> objective chain.

---

## Development guidelines

### Architecture principles

1. **Platform-agnostic core**: Never import Bukkit classes in `core/`. All platform interaction goes through `MSQuestsPlatform` or `EventDispatcher`.

2. **Separation of responsibilities**:
   - **Config** (`QuestConfig`, `QuestObjectiveConfig`) = immutable template loaded from YAML
   - **Instance** (`Quest`, `QuestObjective`) = mutable runtime state
   - **DTO** = transport between layers (persistence, serialization)
   - **Mapper** = conversion between domain and DTO

3. **Registries = in-memory source of truth**: The registries are the reference for the current state. The DB is persistence, not the source of truth at runtime.

4. **Persistence always async**: Never `CompletableFuture.join()` or `.get()` on the main thread. Use callbacks.

### Code conventions

5. **Thread safety**: Use `ConcurrentHashMap` for shared collections. `AtomicInteger` for counters. `AtomicQuestExecutor` for quest mutations.

6. **Type naming**:
   - Objective: `XxxObjective`, `XxxObjectiveConfig`, `XxxObjectiveHandler`

7. **Required annotations**:
   - `@ObjectiveType("type_key")` on `ObjectiveConfig` classes
   - `@ConfigField` on config fields for JSON schema generation

8. **Registration in the plugin**: Every new type (objective, actor) must be registered in `BukkitQuestsPlugin.onEnable()` via the matching factory.

### Adding an objective type

1. Create `XxxObjectiveConfig.java` in `bukkit/.../quest/objective/xxx/` with `@ObjectiveType(ObjectiveTypes.XXX)`
2. Create `XxxObjective.java` extends `AbstractQuestObjective<XxxObjectiveConfig>`
3. Create `XxxObjectiveHandler.java` extends `BukkitQuestObjectiveHandler<XxxObjective>` with the Bukkit listener
4. Add the constant in `ObjectiveTypes.java`
5. Register in `BukkitQuestsPlugin.registerObjectiveTypes()`

### Adding an action

An action usable in quest chains is declared on the Artisan side: in Artisan's
core if it is generic, otherwise as a `quests:*` action in `QuestActions`
(`ActionDeclaration` + handler, test in `QuestActionsTest`). No in-house condition:
conditions are Artisan's.

### Tests

9. **Every objective handler must have a test**: Extend `AbstractObjectiveHandlerTest`, use `createObjective()`, call the handler methods directly, verify with `Mockito.verify()` on `progressObjective`.

10. **SQL integration tests**: Use TestContainers. The tests require Docker. Run with `./gradlew :database:test`.

11. **Do not mock the DB in integration tests**: The SQL repositories must be tested against a real database (MySQL via TestContainers or H2).

### Scheduler

12. **Use FoliaLib**: Never use `Bukkit.getScheduler()`. Always go through `plugin.getScheduler()` (FoliaLib) for Folia compatibility.

### Shadow JAR and relocation

13. **Relocate new dependencies**: Every new runtime dependency in `bukkit/build.gradle` must have a relocation rule in `shadowJar` to avoid classpath conflicts with other plugins.

### Git and build

14. **Check the full build**: `./gradlew clean build` before committing. The shadow JAR is copied automatically to `docker/plugins/`.

15. **SQL migrations**: For any schema change, create a new `Migration` class with an incremented version number, and register it in `MigrationManager`.

## CI and releases

`.github/workflows/build.yml` builds and tests on every push to `master` and on every PR, and
uploads the JAR as a run artifact. A `vX.Y.Z` tag creates a GitHub release with
`artisanquests-X.Y.Z.jar` (version injected with `-PpluginVersion`, expanded into `plugin.yml`).
A tag with a dash (`v1.2.0-beta.1`) gives a pre-release.

`artisan-core-api` (version `artisanApiVersion` in `gradle.properties`) comes from
`https://repo.artisanmc.net/releases` (Artisan's Reposilite), without a token.

## Tracked quest HUD

**On Artisan API 1.16.0+ the tracked quest is a HUD element of Artisan's** (ADR `hud-workshop` §6 of
Artisan): `hud_elements/quest_tracking.yaml`, one of the module's system files
(`SYSTEM_FILES` + `TRACKING_ELEMENT_FILE`, shipped only to such an Artisan, `systemFiles`). Its
`if` is `var.msquests.tracking`; its `textured` display is one line of pack layers under the top
of the screen, its `default` display (players without the pack, Bedrock) a real boss bar filled
at `tracked_progress / tracked_target`. The owner restyles it in Artisan's editor like any element;
Artisan draws it for every player. `TrackingBossBarService` asks its `TrackingHud` first:
`ElementTracking` tells Artisan that `msquests.tracking` moved (`VariableRegistry.changed`) and
answers that it draws, so the module's own bar is never shown, unless no project has the element
(the owner left it out), checked at enable and at each reload (`hasElement`).

The tracked quest's values are module variables whatever the Artisan version
(`TrackedQuestVariables`: `tracking`, `tracked_quest`, `tracked_quest_key`, `tracked_description`,
`tracked_objective`, `tracked_progress`, `tracked_target`, `tracked_percent`, `tracked_stage`,
`tracked_stage_count`): any Artisan element, text or condition reads them as `var.msquests.<name>`.
Their names are public. `tracking` is false while `tracking.bossbar.enabled` is off.

On an older Artisan every player keeps the configured bar (`tracking.bossbar.message`, `color`,
`style`, `show_progress`). The former `quest_hud` kind (`quest_huds/`, `tracking.bossbar.hud`,
read by Artisan 1.13–1.15) is gone: a `tracking.bossbar.hud` still set is reported at start.

**On Artisan API 1.15.0+ Artisan draws it** (its `huds` module, ADR `server-huds` §6 of Artisan):
the `quest_hud` kind is declared `withHudReader(QuestHudReader)` (through `ServerHuds`, the only
class that names `HudReader`, so an older Artisan never loads it). `QuestHudReader` turns each
file into a `hud/v1`: `slot: boss_bar`, priority 0, `if: [{expression: var.msquests.tracking}]`,
the layout as written, each text's placeholders read as the variables that carry them
(`{objective_name}` / `%objective_name%` → `{var.msquests.tracked_objective}`, table
`TrackedQuestVariables.VALUES`); only the file `tracking.bossbar.hud` names is on, and only while
the boss bar is enabled. Nothing is rewritten on disk; a `huds/<id>.yaml` of the same id wins and
is found by `loadHud` too. The module then draws nothing itself: `ServerHudTracking` tells Artisan
that `msquests.tracking` moved (`VariableRegistry.changed`) and keeps the bar for a player without
the pack. An image the pack lacks is left out of the HUD (Artisan reports it), no fallback to the
bar. The tracked quest's values are module variables whatever the Artisan version
(`TrackedQuestVariables`: `tracking`, `tracked_quest`, `tracked_quest_key`, `tracked_description`,
`tracked_objective`, `tracked_progress`, `tracked_target`, `tracked_percent`, `tracked_stage`,
`tracked_stage_count`): any Artisan HUD, text or condition reads them as `var.msquests.<name>`.
Their names are public.

