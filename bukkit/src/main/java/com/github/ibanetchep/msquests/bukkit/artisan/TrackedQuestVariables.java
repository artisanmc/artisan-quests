package com.github.ibanetchep.msquests.bukkit.artisan;

import com.github.ibanetchep.msquests.bukkit.lang.BukkitTranslator;
import com.github.ibanetchep.msquests.core.quest.actor.Quest;
import com.github.ibanetchep.msquests.core.quest.objective.QuestObjective;
import com.github.ibanetchep.msquests.core.quest.player.PlayerProfile;
import com.github.ibanetchep.msquests.core.registry.PlayerProfileRegistry;
import net.artisanmc.modules.api.variable.ModuleVariableDeclaration;
import net.artisanmc.modules.api.variable.VariableRegistry;
import net.artisanmc.modules.api.variable.VariableScope;
import net.artisanmc.modules.api.variable.VariableType;
import org.bukkit.entity.Player;
import org.jetbrains.annotations.Nullable;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * The player's tracked quest as Artisan module variables ({@code var.msquests.tracked_*}, ADR
 * {@code server-huds} §4 of Artisan): what a server HUD, a condition or a text reads to show it.
 * {@code tracking} is true while the player tracks an active quest that has an objective in
 * progress and {@code tracking.bossbar.enabled} is on, the moment the boss bar would show it; the
 * others are its values then, absent otherwise.
 * Read on the player's thread, from memory.
 */
final class TrackedQuestVariables {

    /** Whether the player tracks a quest the boss bar would show. */
    static final String TRACKING = "tracking";

    /** One value of the tracked quest: its variable, the placeholder it carries, its type. */
    record Value(String name, String placeholder, VariableType type, String en, String fr) {}

    /** The values, each read from the placeholder of the same meaning ({@code Quest}, {@code QuestObjective}). */
    static final List<Value> VALUES = List.of(
            new Value("tracked_quest", "quest_name", VariableType.STRING, "The tracked quest's name", "Nom de la quête suivie"),
            new Value("tracked_quest_key", "quest_key", VariableType.STRING, "The tracked quest's key", "Clé de la quête suivie"),
            new Value("tracked_description", "quest_description", VariableType.STRING,
                    "The tracked quest's description", "Description de la quête suivie"),
            new Value("tracked_objective", "objective_name", VariableType.STRING,
                    "The tracked quest's current objective", "Objectif en cours de la quête suivie"),
            new Value("tracked_progress", "objective_progress", VariableType.NUMBER,
                    "Progress of the current objective", "Avancée de l'objectif en cours"),
            new Value("tracked_target", "objective_target", VariableType.NUMBER,
                    "What the current objective asks for", "Ce que demande l'objectif en cours"),
            new Value("tracked_percent", "objective_progress_percent", VariableType.STRING,
                    "Progress of the current objective, in percent", "Avancée de l'objectif en cours, en pourcentage"),
            new Value("tracked_stage", "quest_stage_index", VariableType.NUMBER,
                    "The tracked quest's current stage (from 0)", "Étape en cours de la quête suivie (depuis 0)"),
            new Value("tracked_stage_count", "quest_stage_count", VariableType.NUMBER,
                    "The tracked quest's number of stages", "Nombre d'étapes de la quête suivie"));

    private final PlayerProfileRegistry profiles;
    private final java.util.function.BooleanSupplier enabled;

    /** @param enabled {@code tracking.bossbar.enabled}: off, nothing is tracked. */
    TrackedQuestVariables(PlayerProfileRegistry profiles, java.util.function.BooleanSupplier enabled) {
        this.profiles = profiles;
        this.enabled = enabled;
    }

    /** Declares {@code msquests.tracking} and each {@link #VALUES} (from the module's {@code onEnable}). */
    void declare(VariableRegistry variables) {
        variables.declare(new ModuleVariableDeclaration(TRACKING, VariableType.BOOLEAN, VariableScope.PLAYER,
                List.of(), null,
                Map.of("en", "Whether the player tracks a quest in progress", "fr", "Le joueur suit une quête en cours"),
                (player, key) -> tracked(player) != null));
        for (Value value : VALUES) {
            variables.declare(new ModuleVariableDeclaration(value.name(), value.type(), VariableScope.PLAYER,
                    List.of(), null, Map.of("en", value.en(), "fr", value.fr()),
                    (player, key) -> read(player, value)));
        }
    }

    private @Nullable Object read(Player player, Value value) {
        Map<String, String> values = values(player);
        if (values == null) return null;
        String raw = values.get(value.placeholder());
        if (raw == null || value.type() != VariableType.NUMBER) return raw;
        try {
            double number = Double.parseDouble(raw);
            return number == Math.rint(number) ? (Object) (long) number : number;
        } catch (NumberFormatException e) {
            return raw;
        }
    }

    /** The tracked quest's placeholders, the objective's winning over the quest's; null when none is tracked. */
    private @Nullable Map<String, String> values(Player player) {
        Tracked tracked = tracked(player);
        if (tracked == null) return null;
        var translator = BukkitTranslator.getInstance().forViewer(player);
        Map<String, String> values = new LinkedHashMap<>(tracked.quest().getPlaceholders(translator));
        values.putAll(tracked.objective().getPlaceholders(translator));
        return values;
    }

    private record Tracked(Quest quest, QuestObjective objective) {}

    /** The quest the boss bar would show for {@code player} and its objective in progress, or null. */
    private @Nullable Tracked tracked(Player player) {
        if (!enabled.getAsBoolean()) return null;
        PlayerProfile profile = profiles.getPlayerProfile(player.getUniqueId());
        if (profile == null) return null;
        Quest quest = profile.getTrackedQuest();
        if (quest == null || !quest.isActive()) return null;
        QuestObjective objective = quest.getFirstActiveObjective();
        return objective == null ? null : new Tracked(quest, objective);
    }
}
