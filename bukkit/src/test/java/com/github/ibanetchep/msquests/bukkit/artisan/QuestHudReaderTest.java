package com.github.ibanetchep.msquests.bukkit.artisan;

import com.github.ibanetchep.msquests.core.quest.actor.Quest;
import com.github.ibanetchep.msquests.core.quest.objective.QuestObjective;
import net.artisanmc.modules.api.text.OverlayApi;
import net.artisanmc.modules.api.variable.VariableRegistry;
import org.bukkit.entity.Player;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class QuestHudReaderTest {

    private static final List<Map<String, Object>> LAYOUT = List.of(
            Map.of("image", "fond", "x", -100, "y", 2),
            Map.of("text", "objective", "x", -80, "y", 6, "width", 160));

    private static Map<String, Object> file(String id) {
        return Map.of("id", id, "layout", LAYOUT, "texts", Map.of("objective", "<white>%objective_name% {objective_progress}/{objective_target}"));
    }

    @Test
    void theFileTheConfigNamesIsABossBarHudShownWhileAQuestIsTracked() {
        QuestHudReader reader = new QuestHudReader(() -> new QuestHudReader.Wanted(null, "tracked"));
        Map<String, Object> hud = reader.read("survie", file("tracked"));
        assertEquals("hud/v1", hud.get("schema"));
        assertEquals("tracked", hud.get("id"));
        assertEquals(true, hud.get("enabled"));
        assertEquals("boss_bar", hud.get("slot"));
        assertEquals(List.of(Map.of("expression", "var.msquests.tracking")), hud.get("if"));
        assertEquals(LAYOUT, hud.get("layout"));
        @SuppressWarnings("unchecked")
        Map<String, Object> texts = (Map<String, Object>) hud.get("texts");
        assertEquals("<white>{var.msquests.tracked_objective} {var.msquests.tracked_progress}/{var.msquests.tracked_target}",
                texts.get("objective"));
        // A layer the file leaves out keeps the default text, as the module drew it.
        assertEquals("<gold>{var.msquests.tracked_quest}", texts.get("quest"));
    }

    @Test
    void anotherFileOrProjectIsLoadedOff() {
        QuestHudReader reader = new QuestHudReader(() -> new QuestHudReader.Wanted("lobby", "tracked"));
        assertEquals(false, reader.read("survie", file("tracked")).get("enabled"));
        assertEquals(true, reader.read("lobby", file("tracked")).get("enabled"));
        assertEquals(false, reader.read("lobby", file("other")).get("enabled"));
        assertEquals(false, new QuestHudReader(() -> null).read("lobby", file("tracked")).get("enabled"));
    }

    @Test
    void aPlaceholderOfNoVariableStaysAsWritten() {
        assertEquals("{var.msquests.tracked_percent} {objective_status}",
                QuestHudReader.variables("{objective_progress_percent} {objective_status}"));
    }

    @Test
    void onArtisanTheTrackingHudOnlyTellsTheChangeAndPicksTheBarWithoutThePack() {
        OverlayApi overlay = mock(OverlayApi.class);
        VariableRegistry variables = mock(VariableRegistry.class);
        Player player = mock(Player.class);
        when(overlay.hasPack(any())).thenReturn(true);
        ServerHudTracking tracking = new ServerHudTracking(overlay, variables, () -> true);
        assertTrue(tracking.show(player, mock(Quest.class), mock(QuestObjective.class)));
        verify(variables).changed(player, "msquests.tracking", null);
        when(overlay.hasPack(any())).thenReturn(false);
        assertFalse(tracking.show(player, mock(Quest.class), mock(QuestObjective.class)));
        assertFalse(new ServerHudTracking(overlay, variables, () -> false).show(player, mock(Quest.class), mock(QuestObjective.class)));
    }
}
