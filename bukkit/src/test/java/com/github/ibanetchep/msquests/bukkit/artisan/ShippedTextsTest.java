package com.github.ibanetchep.msquests.bukkit.artisan;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.dataformat.yaml.YAMLFactory;
import com.github.ibanetchep.msquests.core.quest.actor.Quest;
import com.github.ibanetchep.msquests.core.quest.actor.QuestStatus;
import com.github.ibanetchep.msquests.core.quest.config.QuestConfig;
import com.github.ibanetchep.msquests.core.quest.config.group.QuestGroupConfig;
import org.junit.jupiter.api.Test;

import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeSet;
import java.util.UUID;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static com.github.ibanetchep.msquests.bukkit.artisan.ArtisanFixtures.TRANSLATOR;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The texts of the shipped journal menu, kept in its lang files under {@code quests.journal.}. */
class ShippedTextsTest {

    private static final List<String> LANGUAGES = List.of("en", "fr", "es", "pt", "de", "ru", "pl");
    private static final Set<String> LANG_CODES = Set.of("en", "fr", "es", "pt", "de", "ru", "pl");
    private static final Pattern KEY = Pattern.compile("\\{i18n:([^}\"]+)}");
    private static final Pattern FIELD = Pattern.compile("\\bq\\.([a-z_]+)");
    private static final ObjectMapper YAML = new ObjectMapper(new YAMLFactory());

    @Test
    void everyShippedJournalKeyHasATextInAllSevenLanguages() throws Exception {
        Set<String> keys = shippedKeys();
        assertFalse(keys.isEmpty());
        for (String key : keys) assertTrue(key.startsWith("quests."), key);
        for (String lang : LANGUAGES) {
            Map<String, Object> file = loadYaml(MsQuestsArtisanModule.SYSTEM_ROOT + "/lang/" + lang + ".yml");
            List<String> missing = new ArrayList<>();
            for (String key : keys) {
                if (!isTextOrLines(valueAt(file, key))) missing.add(key);
            }
            assertEquals(List.of(), missing, lang);
        }
    }

    @Test
    void theShippedJournalMenuHoldsNoLeftoverLanguageMaps() throws Exception {
        Object menu = loadYamlObject(MsQuestsArtisanModule.SYSTEM_ROOT + "/menus/journal.yml");
        List<String> inlineMaps = new ArrayList<>();
        findLanguageMaps(menu, "", inlineMaps);
        assertEquals(List.of(), inlineMaps);
    }

    @Test
    void theShippedLangTextsReadOnlyFieldsOfTheActiveRow() throws Exception {
        QuestGroupConfig group = ArtisanFixtures.group("daily", "PLAYER");
        QuestConfig mineStone = ArtisanFixtures.quest(group, "mine_stone", "easy");
        var actor = new ArtisanFixtures.TestActor(UUID.randomUUID(), "Steve", "player");
        Quest quest = ArtisanFixtures.instance(actor, mineStone, QuestStatus.IN_PROGRESS, 34);
        Map<String, Object> row = QuestRows.activeRow(quest, null, TRANSLATOR);

        String en = readResource(MsQuestsArtisanModule.SYSTEM_ROOT + "/lang/en.yml");
        Matcher m = FIELD.matcher(en);
        int read = 0;
        while (m.find()) {
            assertTrue(row.containsKey(m.group(1)), "quests:active has no field '" + m.group(1) + "'");
            read++;
        }
        assertTrue(read > 0);
    }

    private static Set<String> shippedKeys() throws Exception {
        Set<String> keys = new TreeSet<>();
        String menu = readResource(MsQuestsArtisanModule.SYSTEM_ROOT + "/menus/journal.yml");
        Matcher m = KEY.matcher(menu);
        while (m.find()) keys.add(m.group(1).trim());
        return keys;
    }

    private static boolean isTextOrLines(Object value) {
        if (value instanceof String) return true;
        if (!(value instanceof List<?> list) || list.isEmpty()) return false;
        return list.stream().allMatch(String.class::isInstance);
    }

    private static void findLanguageMaps(Object node, String path, List<String> out) {
        if (node instanceof Map<?, ?> map) {
            if (map.size() >= 2 && map.keySet().stream().allMatch(k -> LANG_CODES.contains(String.valueOf(k)))) {
                out.add(path);
                return;
            }
            for (Map.Entry<?, ?> entry : map.entrySet()) {
                String next = path.isEmpty() ? String.valueOf(entry.getKey()) : path + "." + entry.getKey();
                findLanguageMaps(entry.getValue(), next, out);
            }
        } else if (node instanceof List<?> list) {
            for (int i = 0; i < list.size(); i++) {
                findLanguageMaps(list.get(i), path + "[" + i + "]", out);
            }
        }
    }

    private static Object valueAt(Map<String, Object> root, String key) {
        Object node = root;
        for (String segment : key.split("\\.")) {
            if (!(node instanceof Map<?, ?> map)) return null;
            node = map.get(segment);
        }
        return node;
    }

    @SuppressWarnings("unchecked")
    private static Map<String, Object> loadYaml(String path) throws Exception {
        return (Map<String, Object>) loadYamlObject(path);
    }

    private static Object loadYamlObject(String path) throws Exception {
        return YAML.readValue(readResource(path), Object.class);
    }

    private static String readResource(String path) throws Exception {
        try (InputStream in = ShippedTextsTest.class.getClassLoader().getResourceAsStream(path)) {
            assertNotNull(in, path);
            return new String(in.readAllBytes(), StandardCharsets.UTF_8);
        }
    }
}
