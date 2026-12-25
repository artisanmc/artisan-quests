---
title: Install
description: Put the jar next to Artisan, start the server, and get the first daily quests.
sidebar:
  order: 1
---

1. Install [Artisan](../../artisan/getting-started/install-admin/) 2.0.0 or later in the 2.x series.
2. Drop `artisanquests-<version>.jar` into `plugins/`.
3. Start the server. `plugins/ArtisanQuests/config.yml` is written; the example group `example_daily`
   is offered in the editor's module templates.
4. Join and check `/artisanquests stats`: it counts the loaded groups, quests and progress.

## Where to edit quests

The installed **Quests** project holds quest groups, the journal, HUD elements and message overrides.
Publish edits in Artisan. Quest groups in other projects remain available.
The plugin keeps its local `config.yml`, database credentials and import reports outside the project.

At startup Artisan can adopt the old `editor/` project. An existing installation takes priority.
If the old personal project named `quests` contains groups and the installation is empty,
the module copies those groups, their translations and the manifest. The original personal project
stays intact.

## Coming from MSQuests

Replace the MSQuests jar with the ArtisanQuests jar; never keep both (`provides: [MSQuests]` would clash).
What keeps working:

| Before | Now |
|---|---|
| `plugins/MSQuests/` | Copied to `plugins/ArtisanQuests/` on the first start; the original is kept for a rollback |
| `/msquests` | `/artisanquests`, with `/msquests` as alias |
| `msquests.player`, `.rotate`, `.admin`, `msquests.*` | `artisanquests.*`; the old nodes grant the new ones |
| `%msquests_…%` | Unchanged in PlaceholderAPI |
| `depend: [MSQuests]` in other plugins | Still resolves |
| Module `msquests`, data sources `msquests:*`, zMenu button `MSQUESTS_QUEST_GROUP`, tables `msquests_*` | Unchanged |

### Remove ArtisanGuildQuests

Guild quests are built in: with Artisan Guilds on the server, they work without another plugin. Delete
the `ArtisanGuildQuests` jar. Quest groups with `actor_type: guild` and the guilds' progress stay as they are.

### Migrate legacy quest files first

If your server still uses `quests/*.yml`, migrate before installing the current
release. Newer versions stop at startup if they find unconverted progress.

1. Install Artisan Quests 1.0.0-dev.19.
2. Run `/artisanquests migrate --confirm`.
3. Set `content_source: artisan` in `config.yml` and restart once.
4. Update to the current version. Players keep their progress.
