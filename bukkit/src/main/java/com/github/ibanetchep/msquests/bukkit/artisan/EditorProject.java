package com.github.ibanetchep.msquests.bukkit.artisan;

import net.artisanmc.modules.api.project.ProjectContentApi;
import net.artisanmc.modules.api.project.ProjectEdit;

import java.io.File;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/** The installed quests project. Artisan owns its content and seeds the versioned templates. */
public final class EditorProject {

    public static final String PROJECT_ID = "quests";

    private EditorProject() {}

    public static void register(ProjectContentApi content, File dataFolder) {
        File legacy = new File(dataFolder, "editor");
        String[] groups = new File(legacy, "quest_groups").list();
        List<ProjectEdit> personal = personalQuests(content);
        content.registerModuleProject(PROJECT_ID, MsQuestsArtisanModule.MODULE_ID, Map.of(),
                groups == null || groups.length == 0 ? null : legacy,
                installed -> installed.isEmpty() ? personal : List.of());
    }

    /**
     * Before registration the old personal project may be visible under the same id.
     * Copy its groups and translations once, only into an empty installation. Artisan
     * resolves the installed project under this id immediately after registration.
     */
    private static List<ProjectEdit> personalQuests(ProjectContentApi content) {
        if (!content.projectIds().contains(PROJECT_ID)) return List.of();
        List<ProjectEdit> edits = new ArrayList<>();
        copyYaml(content, "quest_groups", edits);
        if (edits.isEmpty()) return List.of();
        copyYaml(content, "lang", edits);
        String module = content.read(PROJECT_ID, "artisan-module.yml");
        if (module != null) edits.add(ProjectEdit.text("artisan-module.yml", null, module));
        return List.copyOf(edits);
    }

    private static void copyYaml(ProjectContentApi content, String dir, List<ProjectEdit> edits) {
        var seen = new java.util.HashSet<String>();
        for (String file : content.list(PROJECT_ID, dir)) {
            if (!file.endsWith(".yml") && !file.endsWith(".yaml")) continue;
            String path = dir + "/" + file.substring(0, file.lastIndexOf('.')) + ".yml";
            if (!seen.add(path)) continue;
            String text = content.read(PROJECT_ID, path);
            if (text != null) edits.add(ProjectEdit.text(path, null, text));
        }
    }

    /** {@code fr_FR} → {@code fr}; anything unusable → {@code en}. */
    public static String defaultLang(String language) {
        if (language == null) return "en";
        String head = language.split("[_-]", 2)[0].toLowerCase(Locale.ROOT);
        return head.matches("[a-z]{2,3}") ? head : "en";
    }
}
