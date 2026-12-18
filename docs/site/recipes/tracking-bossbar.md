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

1. With Artisan 1.13+, create a tracked quest HUD named `tracked` in the `quests` project.
2. Keep the name and count on one line so they stay together for long names.
   For example, use `{objective_name} [{objective_progress}/{objective_target}]`.
3. Deploy the HUD to include its images in the pack. Set `hud` in `config.yml` and restart.

```yaml
tracking:
  bossbar:
    enabled: true
    hud: tracked        # or quests:tracked
```

Bedrock players and players without the pack see the standard boss bar.
If a HUD image is missing from the pack, everyone sees the standard bar.
Check the console for the missing image.

The HUD makes yellow boss bars transparent. This also affects yellow bars from
other plugins for players using the pack.
