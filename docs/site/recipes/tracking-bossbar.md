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

## Style the tracked quest with a theme

1. Open **Quests → HUD elements → quest_tracking**. The module supplies a boss bar
   that fills as the player makes progress. Keep its tracking condition.
2. Select a theme in the editor toolbar. Open **Textured HUD** or choose **Create textured HUD**.
3. Put the name and count on one line, for example
   `{var.msquests.tracked_objective} [{var.msquests.tracked_progress}/{var.msquests.tracked_target}]`.
4. Deploy the theme and check the result in Play. Java players with the pack see the theme
   layout. Bedrock players and players without the pack keep the boss bar.

The Artisan theme includes a layout for this element. An existing customized module keeps its
own displays when the template updates.

The HUD makes yellow boss bars transparent. This also affects yellow bars from
other plugins for players using the pack.
