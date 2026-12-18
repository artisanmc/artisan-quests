package com.github.ibanetchep.msquests.bukkit.document;

import java.util.Map;
import java.util.function.Function;

/**
 * How a group's texts are read in a language: Artisan's rule for a Document's text
 * ({@code ProjectContentApi.text}), so a {@code {i18n:key}} is answered by the project's lang files.
 */
@FunctionalInterface
public interface DocumentTexts {

    String read(String projectId, Object value, String lang);

    /** Without Artisan's lang files (the converter, the import check): a map in {@code lang}, else its first language. */
    DocumentTexts AS_WRITTEN = (projectId, value, lang) -> {
        if (!(value instanceof Map<?, ?> byLang)) return String.valueOf(value);
        Object text = byLang.containsKey(lang) ? byLang.get(lang) : byLang.values().stream().findFirst().orElse(null);
        return text == null ? "" : String.valueOf(text);
    };

    /** A Document's texts in {@code lang}, read {@link #AS_WRITTEN}. */
    static Function<Object, String> asWritten(String lang) {
        return value -> AS_WRITTEN.read("", value, lang);
    }
}
