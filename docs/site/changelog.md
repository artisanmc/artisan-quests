---
title: Changelog
description: The versions of Artisan Quests, newest first.
sidebar:
  order: 6
---

## Unreleased

- The tracking HUD ships with a native progress bar. Choose a theme to customize the layout for players with the resource pack.

- Guild quests are built in and work as soon as Artisan Guilds is on the server. Delete the separate
  `ArtisanGuildQuests` jar: groups with `actor_type: guild` and their progress stay.
- Delivering items from a menu, or paying with the guild bank, tells the player what was taken or what is
  missing, in all eight languages. The chat showed `Missing translation` instead.
- The journal and example quests now use translation keys in eight language files. The editor keeps existing keys when saving a quest group.

- Requires Artisan 1.3.0 or later. A quest group's texts are read like Artisan's menus: plain, a
  `{i18n:key}` from the project's lang files, or one value per language. The journal, tracking HUD,
  placeholders and actions use each player's language and fall back to the project's `source_lang`.
  An objective can set a translated `title` to override its default label.

- Quests are read from the editor's quest groups only: `content_source`, `quests/*.yml` and
  `/artisanquests migrate` are gone. A server still on `quests/*.yml` converts on 1.0.0-dev.19
  before it updates ([Coming from MSQuests](../install/#coming-from-msquests)); a newer version
  that finds progress never converted stops at start and changes nothing.

- Artisan's Deploy review now says what a change to a quest group does to the players who have its
  quests in progress, with how many are concerned: who loses progress, who moves on, who is not asked
  for the new content. A change that makes players lose something asks for a confirmation.

- Changing a quest's key in the editor now asks what becomes of the players' progress: keep it or
  start from zero. Until you answer, it is kept.

- Changing a quest that players have started no longer sends them back or blocks them: an objective
  completed once stays completed when its target is raised, a stage or an objective added behind a
  player is not asked of them, and a quest left with nothing to do (a lowered target, a removed
  stage) completes with its rewards the next time the player loads instead of staying in progress
  forever. In a `sequential` group, a quest added before the current one no longer deletes it. A
  quest in progress taken out of its group keeps its active slot. An objective keeps its progress
  when its key changes (`old_key` on the objective, written by the editor), starts from zero when its
  type changes, and runs its `objective_complete` actions when a lowered target completes it. A quest
  moved to another group keeps its progress with `old_key: { group, key }`. See
  "Changing a quest players have started" in the quest groups page.
- A quest group file no longer needs a `uid`: a group is identified by its file name and a quest by
  its `key`, so a file can be written by hand. A key is an identifier (the name players read is the title). To change one without losing progress, write `old_key`
  (the former key) on the group or the quest: the server moves the saved progress when the file loads,
  once per database. On a network, a server that still loads the old key can no longer add a second
  copy of the quest to a player: the rows it writes are ignored and counted in the log.
  The editor writes it when a quest's key changes, and no longer writes uids. Files that carry uids
  keep working: progress stored under them moves to the keys at the first load, with nothing to run.
- Import from BeautyQuests (1.0 and 2.x, files or database) with Artisan's `/artisan import
  msquests:beautyquests`: quests into two quest groups, Citizens starter NPCs into ArtisanNpcs files,
  players' progress into `artisan_quests_*`, with a dry run, a report and a rollback.
- An objective whose `item` is a whole item (written by the editor) no longer fails the quest reload.
- Jackson is relocated in the jar: on Paper 1.21.8, the server's Jackson made the quest Documents fail to
  read.
- An NPC's line written in the quest: `line` on a giver, a `talk_npc` or a `deliver_item` (and `missing_line`),
  a text or one per language. `quests:npc` rows carry it; ArtisanNpcs has it said by the NPC's speaker, so a
  single sentence needs no conversation file. The editor has the field.
- The editor's "Who plays" lists the actor types registered on the server
  (`guild` with MSGuilds), reported as the option list `quests:actor_types`.
- A stage without a name reads `Stage 2` (its place in the quest) wherever its name shows: `%stage_name%`,
  the `quests:*` rows. The text is `placeholder.stage_default_name` in the language files.
- Renamed from MSQuests to Artisan Quests: plugin `ArtisanQuests`, `/artisanquests`, `artisanquests.*`
  permissions. The former names keep working.
- Runs on Paper, Folia and Spigot.
- `content_source: artisan`: quest groups as Documents of Artisan projects, edited in the editor, progress
  in `artisan_quests_*`; `/artisanquests migrate` converts `quests/*.yml`.
- Rewards, hooks and requirements are Artisan action chains and conditions; `quests:*` actions.
- `strategy: sequential` hands one quest at a time, the first not done, without `amount` nor
  `triggers`. A quest's `completed_when` makes it follow a state (a rankup); `status_key` in
  `quests:quests` follows the current quest.
- Editor: a quest group opens on its quests, full width, with its rules folded in one card (reset
  presets, one "In order" choice); a quest shows its stages as cards beside what the player sees, a
  new objective picks its type first, and a quest can be duplicated.
- Placeholders in Artisan's registry (`%quests_*%`), `%msquests_*%` kept in PlaceholderAPI.
