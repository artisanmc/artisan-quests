package com.github.ibanetchep.msquests.bukkit.artisan;

import com.github.ibanetchep.msquests.bukkit.BukkitQuestsPlugin;
import com.github.ibanetchep.msquests.bukkit.text.MessageBuilder;
import net.artisanmc.modules.api.ArtisanAPI;
import org.bukkit.plugin.Plugin;
import org.jetbrains.annotations.Nullable;

import java.io.File;
import java.util.logging.Level;

/**
 * Artisan integration. Artisan is a required dependency ({@code depend} in {@code plugin.yml}): the plugin
 * resolves its API first thing in {@code onEnable} and refuses to start without a compatible one,
 * then registers {@link MsQuestsArtisanModule} once its services are wired.
 */
public final class ArtisanIntegration {

    /** The oldest Artisan API this plugin runs on. */
    public static final String MIN_API_VERSION = "1.29.0";
    /** First Artisan release providing the required API. */
    public static final String MIN_ARTISAN_VERSION = "1.3.0";

    private final BukkitQuestsPlugin plugin;
    private final ArtisanAPI api;
    private @Nullable MsQuestsArtisanModule module;
    private @Nullable File questsFolder;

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
            ArtisanAPI api = plugin.getServer().getServicesManager().load(ArtisanAPI.class);
            if (api == null) {
                plugin.getLogger().severe("Artisan is unavailable. ArtisanQuests needs Artisan "
                        + MIN_ARTISAN_VERSION + " or later.");
                return null;
            }
            if (!api.isCompatibleWith(MIN_API_VERSION)) {
                plugin.getLogger().severe("Update Artisan. ArtisanQuests needs Artisan "
                        + MIN_ARTISAN_VERSION + " or later.");
                return null;
            }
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

    /** The module's folder {@code quests} ({@link EditorProject}), as Artisan registered it. */
    public File questsProject() {
        if (questsFolder != null) return questsFolder;
        Plugin artisan = plugin.getServer().getPluginManager().getPlugin("Artisan");
        File artisanData = artisan != null ? artisan.getDataFolder() : new File(plugin.getDataFolder().getParentFile(), "Artisan");
        return EditorProject.directory(artisanData);
    }

    void useQuestsFolder(File folder) {
        this.questsFolder = folder;
    }

    /** Tells Artisan menus to re-fetch the quest data sources. */
    public void signalDataReload() {
        if (module != null) {
            module.signalDataReload();
        }
    }
}
