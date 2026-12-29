package com.github.ibanetchep.msquests.bukkit.guild;

import com.github.ibanetchep.artisanguilds.api.ArtisanGuildsApi;
import com.github.ibanetchep.artisanguilds.api.Guild;
import com.github.ibanetchep.artisanguilds.api.event.GuildCreateEvent;
import com.github.ibanetchep.msquests.bukkit.BukkitQuestsPlugin;
import com.github.ibanetchep.msquests.core.dto.QuestObjectiveConfigDTO;
import com.github.ibanetchep.msquests.core.factory.QuestObjectiveFactory;
import com.github.ibanetchep.msquests.core.registry.ActorTypeRegistry;
import com.github.ibanetchep.msquests.core.registry.QuestActorRegistry;
import com.github.ibanetchep.msquests.core.service.QuestActorService;
import org.bukkit.plugin.ServicePriority;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockbukkit.mockbukkit.MockBukkit;
import org.mockbukkit.mockbukkit.ServerMock;
import org.mockbukkit.mockbukkit.plugin.PluginMock;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.logging.Handler;
import java.util.logging.LogRecord;
import java.util.logging.Logger;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertInstanceOf;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class GuildIntegrationTest {

    private final BukkitQuestsPlugin quests = mock(BukkitQuestsPlugin.class);
    private final QuestActorService actors = mock(QuestActorService.class);
    private final ActorTypeRegistry actorTypes = new ActorTypeRegistry();
    private final QuestObjectiveFactory objectives = new QuestObjectiveFactory();
    private final ArtisanGuildsApi guilds = mock(ArtisanGuildsApi.class);
    private final List<String> log = new ArrayList<>();
    private ServerMock server;
    private PluginMock guildsPlugin;

    @BeforeEach
    void setUp() {
        server = MockBukkit.mock();
        guildsPlugin = MockBukkit.createMockPlugin("ArtisanGuilds");
        Logger logger = Logger.getAnonymousLogger();
        logger.setUseParentHandlers(false);
        logger.addHandler(new Handler() {
            @Override public void publish(LogRecord line) { log.add(line.getMessage()); }
            @Override public void flush() {}
            @Override public void close() {}
        });
        when(quests.getServer()).thenReturn(server);
        when(quests.isEnabled()).thenReturn(true);
        when(quests.getPluginLoader()).thenReturn(guildsPlugin.getPluginLoader());
        when(quests.getLogger()).thenReturn(logger);
        when(quests.getActorTypeRegistry()).thenReturn(actorTypes);
        when(quests.getObjectiveTypeRegistry()).thenReturn(objectives);
        when(quests.getQuestActorService()).thenReturn(actors);
        when(quests.getQuestActorRegistry()).thenReturn(new QuestActorRegistry());
    }

    @AfterEach
    void tearDown() {
        MockBukkit.unmock();
    }

    private void startGuilds(Guild... existing) {
        when(guilds.getGuilds()).thenReturn(List.of(existing));
        server.getServicesManager().register(ArtisanGuildsApi.class, guilds, guildsPlugin, ServicePriority.Normal);
    }

    private static Guild guild(String name) {
        return GuildQuestActorTest.guild(UUID.randomUUID(), name, Map.of());
    }

    private static QuestObjectiveConfigDTO bankPayment() {
        return new QuestObjectiveConfigDTO("pay", "guild_bank", Map.of("amount", 500));
    }

    @Test
    void guildsHaveQuestsOnceArtisanGuildsIsInstalled() {
        startGuilds(guild("Alpha"), guild("Beta"));

        new GuildIntegration(quests).register();

        assertTrue(actorTypes.isActorTypeRegistered("guild"));
        assertInstanceOf(GuildBankObjectiveConfig.class, objectives.createConfig(bankPayment()));
        verify(actors, times(2)).loadActor(any(GuildQuestActor.class));
        assertEquals(List.of("Guild quests enabled for 2 guilds."), log);
    }

    @Test
    void aGuildCreatedLaterHasQuestsToo() {
        startGuilds();
        new GuildIntegration(quests).register();

        server.getPluginManager().callEvent(new GuildCreateEvent(guild("Gamma"), false));

        verify(actors).loadActor(any(GuildQuestActor.class));
    }

    @Test
    void questsStartWithoutGuildsWhenArtisanGuildsCouldNotStart() {
        new GuildIntegration(quests).register();

        assertFalse(actorTypes.isActorTypeRegistered("guild"));
        assertThrows(IllegalArgumentException.class, () -> objectives.createConfig(bankPayment()));
        verify(actors, never()).loadActor(any());
        assertEquals(List.of("ArtisanGuilds is installed but did not start: no guild quests."), log);
    }

    @Test
    void theFormerSeparatePluginIsNamedSoItsJarGetsDeleted() {
        MockBukkit.createMockPlugin("ArtisanGuildQuests");
        startGuilds(guild("Alpha"));

        new GuildIntegration(quests).register();

        assertTrue(log.getFirst().startsWith("ArtisanGuildQuests is now part of ArtisanQuests: delete its jar."));
        verify(actors).loadActor(any(GuildQuestActor.class));
    }
}
