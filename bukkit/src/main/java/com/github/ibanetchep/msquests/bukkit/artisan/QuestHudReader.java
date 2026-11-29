package com.github.ibanetchep.msquests.bukkit.artisan;

import net.artisanmc.modules.api.document.HudReader;
import org.jetbrains.annotations.Nullable;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Supplier;

/**
 * A {@code quest_hud} file read by Artisan as one of its server HUDs ({@code hud/v1}, Artisan API
 * 1.15.0, ADR {@code server-huds} §6): the tracked quest is then drawn by Artisan's {@code huds}
 * module, the file kept as published. It is a boss bar HUD shown while {@code var.msquests.tracking}
 * holds, its layout as written, each text with the quest's placeholders ({@code {objective_name}},
 * {@code %objective_name%}) read as the variables that carry them
 * ({@code {var.msquests.tracked_objective}}, {@link TrackedQuestVariables}). Only the file
 * {@code tracking.bossbar.hud} names is on; another one is loaded off, for {@code show_hud}.
 */
final class QuestHudReader implements HudReader {

    /** Same layer stacking as the HUD this module drew itself ({@code ArtisanTrackingHud}). */
    static final int PRIORITY = 0;

    private final Supplier<Wanted> wanted;

    /** The file {@code tracking.bossbar.hud} names: in {@code project}, or in any when null. */
    record Wanted(@Nullable String project, String id) {}

    /** @param wanted the file in use, read at each load; null when the boss bar is off or names none. */
    QuestHudReader(Supplier<Wanted> wanted) {
        this.wanted = wanted;
    }

    @Override
    public Map<String, Object> read(String projectId, Map<String, Object> document) {
        QuestHud hud = QuestHud.read(document);
        Wanted in = wanted.get();
        boolean on = in != null && in.id().equals(hud.id()) && (in.project() == null || in.project().equals(projectId));
        Map<String, Object> out = new LinkedHashMap<>();
        out.put("schema", "hud/v1");
        out.put("id", hud.id());
        out.put("enabled", on);
        out.put("slot", "boss_bar");
        out.put("priority", PRIORITY);
        out.put("if", List.of(Map.of("expression", "var." + MsQuestsArtisanModule.MODULE_ID + "." + TrackedQuestVariables.TRACKING)));
        Object layout = document.get("layout");
        if (layout != null) out.put("layout", layout);
        Map<String, Object> texts = new LinkedHashMap<>();
        for (String slot : QuestHud.SLOTS) {
            String text = hud.text(slot);
            if (text != null) texts.put(slot, variables(text));
        }
        out.put("texts", texts);
        return out;
    }

    /** {@code text} with each placeholder of the tracked quest written as the variable that carries it. */
    static String variables(String text) {
        String result = text;
        for (TrackedQuestVariables.Value value : TrackedQuestVariables.VALUES) {
            String variable = "{var." + MsQuestsArtisanModule.MODULE_ID + "." + value.name() + "}";
            result = result.replace("{" + value.placeholder() + "}", variable)
                    .replace("%" + value.placeholder() + "%", variable);
        }
        return result;
    }
}
