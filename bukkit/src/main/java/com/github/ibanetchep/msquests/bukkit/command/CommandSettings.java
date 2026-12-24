package com.github.ibanetchep.msquests.bukkit.command;

import org.bukkit.plugin.java.JavaPlugin;
import revxrsal.commands.bukkit.BukkitLampConfig;
import revxrsal.commands.bukkit.actor.BukkitCommandActor;
import revxrsal.commands.bukkit.brigadier.MinecraftArgumentType;

public final class CommandSettings {

    private CommandSettings() {}

    /**
     * Lamp's Brigadier support throws on a Minecraft version whose native arguments it does not know
     * (26.4 with Lamp 4.0.1): the commands are plain Bukkit ones there.
     */
    public static BukkitLampConfig<BukkitCommandActor> of(JavaPlugin plugin) {
        return BukkitLampConfig.<BukkitCommandActor>builder(plugin)
                .disableBrigadier(!MinecraftArgumentType.ENTITY.isSupported())
                .build();
    }
}
