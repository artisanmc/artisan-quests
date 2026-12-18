---
title: Three daily quests
description: Three random quests a day, renewed at 4 am, with a reward each.
sidebar:
  order: 1
---

Give each player three random quests at join and at the 4 am Paris reset.
The example below shows one quest. Add at least two more with unique keys
or start with the `example_daily` template.

```yaml
# <project>/quest_groups/daily.yaml
schema: quest_group/v1
title: { en: "Daily quests" }
actor_type: player
reset: { cron: "0 4 * * *", timezone: Europe/Paris }
limits: { max_active: 3 }
distribution: { strategy: random, amount: 3, triggers: [actor_load, period_reset] }
quests:
  - key: hunter
    title: { en: "Hunter" }
    stages:
      - key: hunt
        objectives:
          - { key: zombies, type: kill_entity, entity_type: ZOMBIE, amount: 10 }
    actions:
      complete:
        - give_money: 200
```

Show the countdown on a scoreboard with `%msquests_group_daily_countdown%`.
