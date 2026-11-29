package com.github.ibanetchep.msquests.bukkit.artisan;

import com.github.ibanetchep.msquests.bukkit.service.TrackingHud;
import com.github.ibanetchep.msquests.core.quest.actor.Quest;
import com.github.ibanetchep.msquests.core.quest.objective.QuestObjective;
import net.artisanmc.modules.api.variable.VariableRegistry;
import org.bukkit.entity.Player;

import java.util.function.BooleanSupplier;

/**
 * The tracked quest on Artisan 1.16.0+: drawn by Artisan's {@code huds} module from the HUD element
 * {@code quest_tracking} this module ships ({@code hud_elements/quest_tracking.yaml}, ADR
 * {@code hud-workshop} §6 of Artisan), for every player: its {@code textured} display with the pack,
 * its {@code default} one (a real boss bar) without. Here, only the change notice
 * ({@code var.msquests.tracking}, which the element's texts and condition read again). While no
 * project has that element (the owner left it out), the module's own boss bar stays.
 */
final class ElementTracking implements TrackingHud {

    /** The element this module ships in its folder. */
    static final String ELEMENT_ID = "quest_tracking";
    /** Artisan's kind for it (API 1.16.0). */
    static final String ELEMENT_KIND = "hud_element";

    private final VariableRegistry variables;
    private final BooleanSupplier present;

    /** @param present whether a project has the element (read again at each reload). */
    ElementTracking(VariableRegistry variables, BooleanSupplier present) {
        this.variables = variables;
        this.present = present;
    }

    @Override
    public boolean show(Player player, Quest quest, QuestObjective objective) {
        changed(player);
        return present.getAsBoolean();
    }

    @Override
    public void hide(Player player) {
        changed(player);
    }

    private void changed(Player player) {
        variables.changed(player, MsQuestsArtisanModule.MODULE_ID + "." + TrackedQuestVariables.TRACKING, null);
    }
}
