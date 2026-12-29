package com.github.ibanetchep.msquests.bukkit.artisan;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import net.artisanmc.modules.api.project.ProjectContentApi;
import net.artisanmc.modules.api.project.ProjectEdit;
import net.artisanmc.modules.api.project.ProjectMigration;
import org.mockito.ArgumentCaptor;
import java.util.List;
import java.util.Map;
import static org.mockito.Mockito.*;
import java.nio.file.Files;
import java.nio.file.Path;

import static org.junit.jupiter.api.Assertions.*;

class EditorProjectTest {

    @TempDir
    Path dataFolder;

    private final ProjectContentApi content = mock(ProjectContentApi.class);

    @Test
    void offersTheOldEditorDirectoryOnlyWhenItContainsQuests() throws Exception {
        Path legacy = dataFolder.resolve("editor");
        Files.createDirectories(legacy.resolve("quest_groups"));
        EditorProject.register(content, dataFolder.toFile());
        verify(content).registerModuleProject(eq("quests"), eq("msquests"), eq(Map.of()), isNull(), any());

        Files.writeString(legacy.resolve("quest_groups/daily.yaml"), "schema: quest_group/v1\n");
        EditorProject.register(content, dataFolder.toFile());
        verify(content).registerModuleProject(eq("quests"), eq("msquests"), eq(Map.of()), eq(legacy.toFile()), any());
    }

    @Test
    void aFormerPersonalProjectOnlySeedsAnEmptyInstallation() throws Exception {
        when(content.projectIds()).thenReturn(List.of("quests"));
        when(content.list("quests", "quest_groups")).thenReturn(List.of("daily.yaml", "daily.yml", "notes.txt"));
        when(content.list("quests", "lang")).thenReturn(List.of("fr.yml"));
        when(content.read("quests", "quest_groups/daily.yml")).thenReturn("quests: []");
        when(content.read("quests", "lang/fr.yml")).thenReturn("title: Test");
        when(content.read("quests", "artisan-module.yml")).thenReturn("source_lang: fr");

        EditorProject.register(content, dataFolder.toFile());
        var migration = ArgumentCaptor.forClass(ProjectMigration.class);
        verify(content).registerModuleProject(eq("quests"), eq("msquests"), eq(Map.of()), isNull(), migration.capture());
        var edits = migration.getValue().migrate(Map.of());
        assertEquals(List.of("quest_groups/daily.yml", "lang/fr.yml", "artisan-module.yml"),
                edits.stream().map(ProjectEdit::getPath).toList());
        assertTrue(edits.stream().allMatch(edit -> edit.getPrevious() == null));
        assertTrue(migration.getValue().migrate(Map.of("quest_groups/new.yml", "quests: []")).isEmpty());
    }

    @Test
    void defaultLangIsTheLanguagePartOfTheSetting() {
        assertEquals("fr", EditorProject.defaultLang("fr_FR"));
        assertEquals("en", EditorProject.defaultLang("en-US"));
        assertEquals("en", EditorProject.defaultLang("???"));
        assertEquals("en", EditorProject.defaultLang(null));
    }
}
