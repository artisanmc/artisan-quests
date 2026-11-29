package com.github.ibanetchep.msquests.bukkit.artisan;

import com.github.ibanetchep.msquests.bukkit.service.TrackingHud;
import com.github.ibanetchep.msquests.core.quest.actor.Quest;
import com.github.ibanetchep.msquests.core.quest.objective.QuestObjective;
import net.artisanmc.modules.api.text.OverlayApi;
import net.artisanmc.modules.api.variable.VariableRegistry;
import org.bukkit.entity.Player;

import java.util.function.BooleanSupplier;

/**
 * The tracked quest's HUD on Artisan 1.15.0+: drawn by Artisan's {@code huds} module from the HUD
 * {@code tracking.bossbar.hud} names ({@link QuestHudReader}), never by this module. Here, only the
 * change notice ({@code var.msquests.tracking}, which the HUD's text and condition read again) and
 * the choice of the bar: a player whose client has the pack sees the HUD, the others the boss bar.
 */
final class ServerHudTracking implements TrackingHud {

    private final OverlayApi overlay;
    private final VariableRegistry variables;
    private final BooleanSupplier present;

    /** @param present whether the HUD named by {@code tracking.bossbar.hud} exists (read again at each reload). */
    ServerHudTracking(OverlayApi overlay, VariableRegistry variables, BooleanSupplier present) {
        this.overlay = overlay;
        this.variables = variables;
        this.present = present;
    }

    @Override
    public boolean show(Player player, Quest quest, QuestObjective objective) {
        changed(player);
        return present.getAsBoolean() && overlay.hasPack(player);
    }

    @Override
    public void hide(Player player) {
        changed(player);
    }

    private void changed(Player player) {
        variables.changed(player, MsQuestsArtisanModule.MODULE_ID + "." + TrackedQuestVariables.TRACKING, null);
    }
}
