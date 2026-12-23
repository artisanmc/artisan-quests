---
title: Troubleshooting
description: What a message means and how to fix it.
sidebar:
  order: 5
---

| Symptom | Cause | Fix |
|---|---|---|
| The plugin does not start next to MSQuests | Both jars are in `plugins/`. | Remove the MSQuests jar. |
| `Could not load plugin 'artisanquests-….jar'`, then `Error resolving libraries` | The server cannot reach Maven Central. | Allow it and restart, so that it downloads the libraries. |
| Players cannot use `/quest` | `artisanquests.player` is op-only by default. | Grant it to your players' group. |
| The plugin stops at start with « progress never converted » | The players' progress is still in the tables of the `quests/*.yml` format. | Follow [Coming from MSQuests](../install/#coming-from-msquests). |
| A menu referencing `msquests:*` shows nothing | The module's data sources need a player, or the group key is wrong. | Check the group key in `/artisanquests stats` and the menu's source parameters. |
| Two groups of one key | Two projects define it. | Group keys must be unique on the server: rename one. |
