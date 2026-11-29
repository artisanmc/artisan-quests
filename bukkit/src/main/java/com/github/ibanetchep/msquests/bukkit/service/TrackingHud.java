package com.github.ibanetchep.msquests.bukkit.service;

import com.github.ibanetchep.msquests.core.quest.actor.Quest;
import com.github.ibanetchep.msquests.core.quest.objective.QuestObjective;
import org.bukkit.entity.Player;

/**
 * The tracked quest drawn by Artisan instead of this module's boss bar (the HUD element
 * {@code quest_tracking}, Artisan 1.16.0+). {@link TrackingBossBarService} asks it first and shows
 * its own bar when it draws nothing.
 */
public interface TrackingHud {

    /** No HUD: every player gets the boss bar. */
    TrackingHud NONE = new TrackingHud() {
        @Override
        public boolean show(Player player, Quest quest, QuestObjective objective) {
            return false;
        }

        @Override
        public void hide(Player player) {}
    };

    /**
     * Draws {@code objective} of {@code quest} for {@code player}, or replaces what it drew.
     *
     * @return false when it draws nothing (no such element): the player gets the boss bar.
     */
    boolean show(Player player, Quest quest, QuestObjective objective);

    /** Takes the HUD away for {@code player}; nothing when it shows none. */
    void hide(Player player);
}
