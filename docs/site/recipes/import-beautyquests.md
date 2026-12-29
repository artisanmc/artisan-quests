---
title: Import from BeautyQuests
description: Convert BeautyQuests' quests into quest groups and carry players' progress, with a dry run and a rollback.
sidebar:
  order: 4
---

Import BeautyQuests 1.0 or 2.x with Artisan 2.0.0 or later in the 2.x series.

1. Keep `plugins/BeautyQuests`. If `database.enabled: true`, keep its database reachable.
2. Preview the import with `/artisan import msquests:beautyquests`.
3. Review skipped quests and warnings in `plugins/ArtisanQuests/imports/beautyquests-<date>-dry.txt`.
4. Run `/artisan import msquests:beautyquests confirm` and save the batch ID.
5. Check `beautyquests` and `beautyquests_repeatable` in the `quests` module.

Artisan publishes new groups and NPCs together. If another edit creates a target
during the import, the batch stops before writing any progress. Resolve the conflict
and preview the import again.

Only offline players' progress transfers. Repeat the import after players leave.
It skips existing imports.

## Undo an import

Run `/artisan import rollback <batch> confirm`. Rollback keeps edited files,
changed progress and groups still in use. Repeat after online players leave
to remove their eligible rows.

## What is converted

- Non-repeatable quests go to the group `beautyquests`, repeatable ones to `beautyquests_repeatable`.
  A quest's key is `quest_<BeautyQuests id>`.
- Stages: mobs (`kill_entity`), mine (`block_break`), fish (`fishing`), breed (`breed_animal`), craft
  (`craft_item`), talk to an NPC (`talk_npc`), bring items (`deliver_item`), and a chat stage that is a
  command (`execute_command`).
- The starter NPC is the quest's giver. A Citizens NPC `12` becomes the ArtisanNpcs file
  `npcs/citizens_12.yml`, unless an NPC with that id exists already.
- Rewards: commands, items, money, experience, messages, titles, permissions (as an `lp` command). A
  stage's rewards run when its objective completes.
- Requirements: permission, level, money, placeholder, and a quest done before.
- Progress: a quest in progress keeps its stage and its counters; a finished quest is one completed
  quest.

## What is set aside

- A quest with several branches, or a stage kind Artisan Quests has no objective for (location,
  interact, bucket, eat/drink, …): the whole quest, and its players' progress.
- A player stored by an AccountsHook account rather than a player UUID.
- Options with no equivalent (cooldown, timer, pool, reward waits, enchantments of a reward item…) are
  listed as notes in the report.
