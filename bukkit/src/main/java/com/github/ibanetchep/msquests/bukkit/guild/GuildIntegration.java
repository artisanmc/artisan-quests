package com.github.ibanetchep.msquests.bukkit.guild;

import com.github.ibanetchep.artisanguilds.api.ArtisanGuildsApi;
import com.github.ibanetchep.msquests.bukkit.BukkitQuestsPlugin;
import org.bukkit.plugin.PluginManager;

/**
 * Guild quests: the {@code guild} actor type and the {@code guild_bank} objective, on
 * ArtisanGuilds. Its classes are loaded only where that plugin is installed.
 */
public class GuildIntegration {

    public static final String GUILDS_PLUGIN = "ArtisanGuilds";
    /** The separate plugin that did this for ArtisanQuests 1.x. */
    static final String FORMER_BRIDGE = "ArtisanGuildQuests";

    private final BukkitQuestsPlugin plugin;

    public GuildIntegration(BukkitQuestsPlugin plugin) {
        this.plugin = plugin;
    }

    /** Before {@code ServerLoadEvent}, when the quest files that use these types are read. */
    public void register() {
        PluginManager plugins = plugin.getServer().getPluginManager();
        if (plugins.getPlugin(FORMER_BRIDGE) != null) {
            plugin.getLogger().warning(FORMER_BRIDGE + " is now part of ArtisanQuests: delete its jar."
                    + " Guild quests work without it, and the error it prints at start changes nothing.");
        }
        ArtisanGuildsApi guilds = ArtisanGuildsApi.get();
        if (guilds == null) {
            plugin.getLogger().warning(GUILDS_PLUGIN + " is installed but did not start: no guild quests.");
            return;
        }

        plugin.getActorTypeRegistry().registerType(GuildQuestActor.TYPE, GuildQuestActor.class);
        GuildBankObjective.setGuilds(guilds);
        plugin.getObjectiveTypeRegistry().register(GuildBankObjectiveConfig.class, GuildBankObjective.class,
                new ContributionOnlyHandler<>(plugin, GuildBankObjectiveConfig.TYPE));

        GuildActorService actors = new GuildActorService(
                plugin.getQuestActorService(), plugin.getQuestActorRegistry(), guilds);
        int loaded = actors.loadAll();
        plugins.registerEvents(new GuildActorListener(actors), plugin);
        plugin.getLogger().info("Guild quests enabled for " + loaded + " guilds.");
    }
}
