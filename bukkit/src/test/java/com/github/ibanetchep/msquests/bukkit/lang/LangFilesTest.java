package com.github.ibanetchep.msquests.bukkit.lang;

import org.bukkit.configuration.file.YamlConfiguration;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.Set;
import java.util.TreeSet;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

class LangFilesTest {

    private static final Pattern PLACEHOLDER = Pattern.compile("%[a-z_]+%");

    private static YamlConfiguration lang(String code) {
        var file = LangFilesTest.class.getResourceAsStream("/lang/" + code + ".yml");
        assertNotNull(file, code);
        return YamlConfiguration.loadConfiguration(new InputStreamReader(file, StandardCharsets.UTF_8));
    }

    private static Set<String> placeholders(String text) {
        return PLACEHOLDER.matcher(text).results().map(match -> match.group()).collect(Collectors.toCollection(TreeSet::new));
    }

    @ParameterizedTest
    @ValueSource(strings = {"de_DE", "en_EN", "es_ES", "fr_FR", "pl_PL", "pt_BR", "ru_RU", "zh_CN"})
    void everyLanguageSaysWhatAPlayerPaidOrDelivered(String code) {
        YamlConfiguration texts = lang(code);
        YamlConfiguration english = lang("en_EN");
        for (String key : Set.of("guild_bank", "contribute.delivered", "contribute.nothing_to_deliver",
                "contribute.guild_bank_paid", "contribute.guild_bank_insufficient", "contribute.guild_bank_no_permission")) {
            String text = texts.getString("objective." + key);
            assertNotNull(text, code + " " + key);
            assertEquals(placeholders(english.getString("objective." + key)), placeholders(text), code + " " + key);
        }
    }
}
