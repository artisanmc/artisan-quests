package com.github.ibanetchep.msquests.bukkit.artisan;

import com.github.ibanetchep.msquests.bukkit.BukkitQuestsPlugin;
import com.github.ibanetchep.msquests.bukkit.text.MessageBuilder;
import net.artisanmc.modules.api.ArtisanAPI;
import net.artisanmc.modules.api.Artisan;
import org.jetbrains.annotations.Nullable;

import java.util.logging.Level;

/**
 * Artisan integration. Artisan is a required dependency ({@code depend} in {@code plugin.yml}): the plugin
 * resolves its API first thing in {@code onEnable} and refuses to start without a compatible one,
 * then registers {@link MsQuestsArtisanModule} once its services are wired.
 */
public final class ArtisanIntegration {

    /** The oldest Artisan API this plugin runs on. */
    public static final String MIN_API_VERSION = "2.0.0";
    /** First Artisan release providing the required API. */
    public static final String MIN_ARTISAN_VERSION = "2.0.0";

    private final BukkitQuestsPlugin plugin;
    private final ArtisanAPI api;
    private @Nullable MsQuestsArtisanModule module;

    private ArtisanIntegration(BukkitQuestsPlugin plugin, ArtisanAPI api) {
        this.plugin = plugin;
        this.api = api;
    }

    /**
     * The integration bound to the running Artisan, or null after logging why ArtisanQuests cannot
     * start: Artisan missing, its API not registered, or older than {@link #MIN_API_VERSION}.
     */
    public static @Nullable ArtisanIntegration resolve(BukkitQuestsPlugin plugin) {
        try {
            ArtisanAPI api = Artisan.require(plugin, MIN_API_VERSION);
            if (api == null) return null;
            MessageBuilder.useText(api.getText());
            return new ArtisanIntegration(plugin, api);
        } catch (LinkageError e) {
            plugin.getLogger().log(Level.SEVERE, "Installed Artisan is incompatible. ArtisanQuests needs Artisan "
                    + MIN_ARTISAN_VERSION + " or later.", e);
            return null;
        }
    }

    /** Registers the module: data sources, commands, actions, the quest_group kind and the example template. */
    public void register() {
        MsQuestsArtisanModule created = new MsQuestsArtisanModule(plugin);
        api.getModules().register(created);
        this.module = created;
        plugin.getLogger().info("Artisan module registered.");
    }

    public ArtisanAPI getApi() {
        return api;
    }

    /** Tells Artisan menus to re-fetch the quest data sources. */
    public void signalDataReload() {
        if (module != null) {
            module.signalDataReload();
        }
    }
}
