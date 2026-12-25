---
title: Quest groups
description: A group of quests, its reset, its distribution, and the stages, objectives and rewards of each quest.
sidebar:
  order: 2
---

Create `<project>/quest_groups/<key>.yaml` with a unique key across the server.
Publish to reload changed groups. This example rewards players for mining 64 stone blocks.

## The example `example_daily`

```yaml
schema: quest_group/v1
title: "{i18n:quest_groups.example_daily.title}"
description: "{i18n:quest_groups.example_daily.description}"
actor_type: player
reset: { cron: "0 4 * * *", timezone: Europe/Paris }
limits: { max_active: 3 }
distribution: { strategy: random, amount: 3, triggers: [actor_load, period_reset] }
quests:
  - key: miner
    title: "{i18n:quest_groups.example_daily.quests.miner.title}"
    description: "{i18n:quest_groups.example_daily.quests.miner.description}"
    stages:
      - key: mine
        objectives:
          - { key: stone, type: block_break, material: STONE, amount: 64 }
    actions:
      complete:
        - give_item: { material: IRON_INGOT, count: 8 }
```

Edit these texts in **Translations** or in the module’s `lang/<language>.yml`. The example ships with eight languages.

## Group keys

| Key | Type | Effect |
|---|---|---|
| `old_key` | key or list | The file name the group had before. See [Changing a key](#changing-a-key). |
| `title`, `description` | text | By language. |
| `actor_type` | `player`, `global`, `guild` | Who owns the quests. `guild` needs Artisan Guilds on the server. |
| `reset.cron`, `reset.timezone` | cron, zone | When the period ends and quests reset. |
| `limits.max_active` | integer | Active quests at once per actor. |
| `distribution.strategy` | `none`, `random`, `sequential` | How quests are handed out. `sequential`: one at a time, see below. |
| `distribution.amount` | integer | How many per distribution. |
| `distribution.triggers` | list | `actor_load` (an actor joins), `period_reset`, `quest_complete`. |

## Unlock quests in order

Use `strategy: sequential` to offer the first unfinished quest. Older files may
call it `ladder`. By default, a quest counts as finished once it starts and ends.

For a guild ladder, use `completed_when` to follow the current guild level.
A reward that raises the level unlocks the next quest. Use `>=` to handle skipped levels.

```yaml
actor_type: guild
distribution: { strategy: sequential }
quests:
  - key: level_01
    completed_when: [{ expression: "guild_level >= 1" }]
    actions:
      complete:
        - run_command: { command: "guild admin setlevel {actor_name} 1", as: console }
  - key: level_02
    completed_when: [{ expression: "guild_level >= 2" }]
```

### When does the next quest unlock?

The group updates on load, after rewards, every minute and when a menu reads
`quests:quests`. Earlier quests show `COMPLETED`. Later quests show `NOT_STARTED`
with `start_blocker: LOCKED`.

- **Limits** — `limits.max_per_period` still applies. Sequential groups ignore `amount` and `triggers`.
- **Level changes** — If a level drops, a previous quest can pay again. Replacing the active quest this way doesn't count as a failure.
- **Actor conditions** — Expressions using `guild_level`, `guild_members`, `guild_name` or `actor_name` update when any player is online.
- **Player conditions** — Permissions and placeholders require an online member. Otherwise the group keeps its last state.

## Quest keys

| Key | Type | Effect |
|---|---|---|
| `key` | | Its key, unique in the group. Progress is stored against the group key and this key. |
| `old_key` | key or list | The keys it had before. See [Changing a key](#changing-a-key). |
| `title`, `description` | text | By language. |
| `stages[]` | list | Done in order; each has a `key` and `objectives`. |
| `stages[].objectives[]` | list | `key`, `type`, `amount`, and the type's own keys; `old_key` for a former key. |
| `actions.complete` | action chain | The reward: any Artisan action. |
| `completed_when` | conditions | In a `sequential` group: the state the quest aims at. |

Objective types: `block_break`, `breed_animal`, `craft_item`, `harvest_crop`, `deliver_item`,
`kill_entity`, `execute_command`, `fishing`, `placeholder`, `travel`, and `guild_bank` with Artisan
Guilds.

`guild_bank` belongs in a group with `actor_type: guild`. It takes its `amount` out of the guild bank
in one go, once the balance covers it. A menu button triggers it with `msquests:contribute <group:key>`,
for a member whose rank may withdraw from the bank.

## Changing a key

To rename a quest for players, change its `title`. Progress uses the group's file
name and the quest's `key`. If you change either, supply `old_key` to keep progress.

```yaml
# quest_groups/everyday.yaml, formerly daily.yaml
old_key: daily
quests:
  - key: dig
    old_key: mine          # or a list: [mine, excavate]
```

Artisan migrates progress once per database, so you can leave `old_key` in place.
It rejects keys still in use or claimed by multiple quests. Existing statistics
keep their original key.

:::caution[Update every server together]
A server still using the old key starts players over. Progress earned there after
migration won't transfer.
:::

## Changing a quest players have started

Review the affected player count before deploying. Changes that lose progress
require confirmation in the editor.

| Change | Effect on active players |
| --- | --- |
| Raise a target | Progress stays. Completed objectives stay complete. |
| Lower a target | Players who meet it finish the objective. On next load, `objective_complete` runs once and any completed quest pays out. |
| Add a stage or objective | Players skip additions behind their current position. |
| Remove a stage or objective | Players continue with what remains or complete the quest. |
| Reorder stages | Players keep their current stage and skip earlier ones. |
| Insert a sequential quest | Players skip earlier additions unless `completed_when` requires them. |
| Remove a quest | Progress and the active slot stay reserved until the quest returns. |
| Change objective type | Progress for that objective resets. |
| Rename an objective | Supply its `old_key` to preserve progress. |
| Move a quest between groups | Include both the old group and key as shown below. |

```yaml
quests:
  - key: mine
    old_key: { group: story, key: mine }   # was in story.yaml
    stages:
      - key: dig
        objectives:
          - { key: cobble, old_key: stone, type: block_break, material: COBBLESTONE, amount: 64 }
```

Avoid reusing an objective key for the same type. Players would inherit old progress.
Adding a reset can also let players repeat quests finished before the current period.

Legacy `uid` values migrate automatically on first load. New files can omit them.
