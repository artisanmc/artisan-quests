package com.github.ibanetchep.msquests.bukkit.artisan;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.dataformat.yaml.YAMLFactory;
import com.github.ibanetchep.msquests.bukkit.document.ProjectFiles;
import com.github.ibanetchep.msquests.bukkit.document.QuestGroupDocumentRepository;
import com.github.ibanetchep.msquests.core.dto.QuestConfigDTO;
import com.github.ibanetchep.msquests.core.dto.QuestGroupConfigDTO;
import com.github.ibanetchep.msquests.core.repository.QuestConfigLoad;
import net.artisanmc.modules.api.template.TemplateDeclaration;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

class ExampleTemplateTest {

    @TempDir
    Path project;

    private static TemplateDeclaration template() {
        return MsQuestsArtisanModule.exampleTemplate()
                .seed(EditorProject.PROJECT_ID)
                .build();
    }

    @Test
    void theJarShipsEveryFileOfTheTemplate() {
        TemplateDeclaration template = template();

        assertTrue(template.getPaths().containsAll(MsQuestsArtisanModule.TEMPLATE_FILES));
        for (String lang : List.of("de", "en", "es", "fr", "pl", "pt", "ru", "zh")) {
            assertNotNull(template.getFile("lang/" + lang + ".yml"));
        }
        assertEquals("quests", template.getSeedProject());
    }

    @Test
    void theExampleGroupLoadsInTheProjectLanguage() throws Exception {
        TemplateDeclaration template = template();
        Files.writeString(project.resolve("manifest.yaml"), "schema: manifest/v1\ndefault_lang: fr\nlanguages: [fr]\n");
        for (String path : template.getPaths()) {
            Path target = project.resolve(path);
            Files.createDirectories(target.getParent());
            Files.write(target, template.getFile(path));
        }

        var yaml = new ObjectMapper(new YAMLFactory());
        var french = yaml.readTree(project.resolve("lang/fr.yml").toFile());
        var files = ProjectFiles.directory(EditorProject.PROJECT_ID, project);
        QuestConfigLoad load = new QuestGroupDocumentRepository(files, (id, value, lang) -> {
            String text = String.valueOf(value);
            if (!text.startsWith("{i18n:")) return text;
            assertEquals("fr", lang);
            return french.at("/" + text.substring(6, text.length() - 1).replace('.', '/')).asText();
        }).loadAllGroups().join();

        assertEquals(List.of(), load.failures());
        QuestGroupConfigDTO group = load.groups().get("example_daily");
        assertEquals("Quêtes journalières", group.name());
        assertEquals(3, group.maxActive());
        assertEquals("RANDOM", group.distribution().strategy());
        assertEquals(3, group.distribution().amount());
        assertEquals(List.of("miner", "hunter", "angler"), group.quests().stream().map(QuestConfigDTO::key).toList());
        assertEquals(Map.of("give_item", Map.of("material", "IRON_INGOT", "count", 8)),
                group.quests().getFirst().rewards().getFirst());
    }
}
