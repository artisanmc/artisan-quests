package com.github.ibanetchep.msquests.bukkit.lang;

import com.github.ibanetchep.msquests.bukkit.artisan.EditorProject;
import com.github.ibanetchep.msquests.core.quest.config.QuestObjectiveConfig;
import com.github.ibanetchep.msquests.core.lang.PlaceholderProvider;
import com.github.ibanetchep.msquests.core.lang.Translatable;
import com.github.ibanetchep.msquests.core.lang.Translator;
import net.artisanmc.modules.api.translation.MessageBundle;
import net.artisanmc.modules.api.translation.MessageBundleDeclaration;
import net.artisanmc.modules.api.translation.TranslationsApi;
import org.bukkit.command.CommandSender;
import org.bukkit.entity.Player;
import org.bukkit.plugin.Plugin;
import org.jetbrains.annotations.Nullable;

import java.util.Map;
import java.util.UUID;

/** Artisan provides bundled messages and overrides from the quests project. */
public class BukkitTranslator implements Translator {

    /** The bundle of these messages in Artisan's translations. */
    public static final String NAMESPACE = "msquests";

    private final Plugin owner;
    private final String language;
    private final TranslationsApi translations;
    private MessageBundle bundle;
    private static BukkitTranslator INSTANCE;

    public BukkitTranslator(Plugin owner, String language, TranslationsApi translations) {
        this.owner = owner;
        this.language = language;
        this.translations = translations;
        INSTANCE = this;
    }

    public static String raw(String key) {
        return INSTANCE.getRaw(key);
    }

    public static String raw(Translatable translatable) {
        return INSTANCE.getRaw(translatable);
    }

    public static BukkitTranslator getInstance() {
        return INSTANCE;
    }

    public Translator forPlayer(UUID playerId) {
        return playerId == null || owner.getServer() == null ? this : forViewer(owner.getServer().getPlayer(playerId));
    }

    public Translator forViewer(@Nullable CommandSender viewer) {
        if (!(viewer instanceof Player)) return this;
        return new ViewerTranslator(this, translations.langOf(viewer));
    }

    private record ViewerTranslator(BukkitTranslator source, String language) implements Translator {
        @Override
        public String getRaw(String key) {
            return source.getRaw(key);
        }

        @Override
        public String getRaw(Translatable translatable) {
            return render(translatable, this);
        }
    }

    public void load() {
        translations.unregister(NAMESPACE);
        bundle = translations.register(MessageBundleDeclaration.files(owner, NAMESPACE,
                        "de_DE", "en_EN", "es_ES", "fr_FR", "pl_PL", "pt_BR", "ru_RU", "zh_CN")
                .inProject(EditorProject.PROJECT_ID).withDefaultLang(language));
    }

    @Override
    public String getRaw(Translatable translatable) {
        return render(translatable, this);
    }

    private static String render(Translatable translatable, Translator translator) {
        Map<String, String> placeholders = null;

        if(translatable instanceof PlaceholderProvider placeholderProvider) {
            placeholders = placeholderProvider.getPlaceholders(translator);
        }

        String raw = translatable instanceof QuestObjectiveConfig config ? config.getTitle(translator) : null;
        if (raw == null) raw = translator.getRaw(translatable.getTranslationKey());

        if (placeholders != null) {
            for (Map.Entry<String, String> entry : placeholders.entrySet()) {
                raw = raw.replace("%" + entry.getKey() + "%", entry.getValue());
            }
        }

        return raw;
    }

    @Override
    public String getRaw(String key) {
        String text = bundle == null ? null : bundle.find(bundle.getDefaultLang(), key);
        return text != null ? text : "Missing translation: " + key;
    }
}
