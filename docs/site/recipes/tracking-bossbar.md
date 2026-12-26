---
title: The tracked quest in a boss bar
description: Show the quest a player tracks in a boss bar that fills with progress.
sidebar:
  order: 2
---

```yaml
# plugins/ArtisanQuests/config.yml
tracking:
  bossbar:
    enabled: true
    message: '%objective_name% - %objective_progress%'
    color: GREEN
    style: SEGMENTED_10
    show_progress: true
```

Restart, then `/quest track daily hunter`: the boss bar shows the objective and fills as zombies die.
`/quest untrack` hides it. In a menu, a button with `quests:track` does the same.

## A styled HUD instead of the bar

1. In the `quests` project, edit the `quest_tracking` HUD element.
2. Keep the name and count on one line so they stay together for long names.
   For example, use `{var.msquests.tracked_objective} [{var.msquests.tracked_progress}/{var.msquests.tracked_target}]`.
3. Deploy the HUD to include its images in the pack.

Artisan reads the displays in order. Keep `textured` first for Java players who loaded the pack.
Leave `default` last and unconditional so players on Bedrock or without the pack see the boss bar.

The HUD makes yellow boss bars transparent. This also affects yellow bars from
other plugins for players using the pack.
