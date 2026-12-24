package com.github.ibanetchep.msquests.bukkit.command;

import org.bukkit.command.CommandSender;
import org.bukkit.plugin.java.JavaPlugin;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockbukkit.mockbukkit.MockBukkit;
import org.mockbukkit.mockbukkit.ServerMock;
import org.mockito.MockedStatic;
import revxrsal.commands.annotation.Command;
import revxrsal.commands.annotation.Suggest;
import revxrsal.commands.bukkit.BukkitLamp;
import revxrsal.commands.bukkit.brigadier.MinecraftArgumentType;
import revxrsal.commands.bukkit.util.BukkitVersion;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.mockito.Mockito.CALLS_REAL_METHODS;
import static org.mockito.Mockito.mockStatic;

class CommandSettingsTest {

    private ServerMock server;

    @BeforeEach
    void setUp() {
        server = MockBukkit.mock();
    }

    @AfterEach
    void tearDown() {
        MockBukkit.unmock();
    }

    @Test
    void commandsRunAndCompleteOnAMinecraftVersionLampDoesNotKnow() {
        JavaPlugin plugin = MockBukkit.createMockPlugin();
        Greeting greeting = new Greeting();
        assertFalse(MinecraftArgumentType.ENTITY.isSupported(), "MockBukkit has no native arguments");

        try (MockedStatic<BukkitVersion> paper = mockStatic(BukkitVersion.class, CALLS_REAL_METHODS)) {
            paper.when(BukkitVersion::isBrigadierSupported).thenReturn(true);
            BukkitLamp.builder(CommandSettings.of(plugin)).build().register(greeting);
        }
        server.dispatchCommand(server.getConsoleSender(), "greet world");

        assertEquals("world", greeting.received);
        assertEquals(List.of("world"), server.getCommandTabComplete(server.getConsoleSender(), "greet w"));
    }

    static class Greeting {
        private String received;

        @Command("greet")
        public void greet(CommandSender sender, @Suggest("world") String name) {
            received = name;
        }
    }
}
