package com.github.ibanetchep.msquests.bukkit.artisan;

import java.util.ArrayList;
import java.util.List;
import net.artisanmc.modules.api.template.TemplateDeclaration;

final class QuestTemplates {
    private QuestTemplates() {}

    /** The example quests: raise {@link #TEMPLATE_VERSION} whenever its files change. */
    static final String TEMPLATE = "daily";
    static final int TEMPLATE_VERSION = 4;
    static final String TEMPLATE_ROOT = "artisan-templates/daily";
    static final List<String> TEMPLATE_FILES = List.of("quest_groups/example_daily.yml");

    /**
     * The module's own menus, kept by Artisan in its folder ({@code TemplateDeclaration.system()}):
     * untouched they follow each version, edited they stay the admin's. Raise
     * {@link #SYSTEM_VERSION} whenever one of the files changes.
     */
    static final String SYSTEM_TEMPLATE = "quests_files";
    static final int SYSTEM_VERSION = 5;
    static final String SYSTEM_ROOT = "artisan-templates/system";
    static final List<String> SYSTEM_FILES = List.of("menus/journal.yml",
            "lang/de.yml",
            "lang/en.yml",
            "lang/es.yml",
            "lang/fr.yml",
            "lang/pl.yml",
            "lang/pt.yml",
            "lang/ru.yml",
            "lang/zh.yml");
    /** The tracked quest's HUD element, shipped only to an Artisan that has the kind ({@link MsQuestsArtisanModule#HUD_ELEMENT_API}). */
    static final String TRACKING_ELEMENT_FILE = "hud_elements/quest_tracking.yml";

    /** The system files for an Artisan that has HUD elements or not. */
    static List<String> systemFiles(boolean hudElements) {
        if (!hudElements) return SYSTEM_FILES;
        List<String> files = new ArrayList<>(SYSTEM_FILES);
        files.add(TRACKING_ELEMENT_FILE);
        return List.copyOf(files);
    }

    /** The example also works when copied outside the module folder, where the journal supplies the languages. */
    static TemplateDeclaration.Builder exampleTemplate() {
        var loader = MsQuestsArtisanModule.class.getClassLoader();
        var example = TemplateDeclaration.fromResources(loader, TEMPLATE_ROOT, TEMPLATE, TEMPLATE_VERSION, TEMPLATE_FILES);
        var system = TemplateDeclaration.fromResources(loader, SYSTEM_ROOT, SYSTEM_TEMPLATE, SYSTEM_VERSION, SYSTEM_FILES).system().build();
        for (String path : system.getPaths()) {
            if (path.startsWith("lang/")) example.file(path, system.getFile(path));
        }
        return example;
    }
}
