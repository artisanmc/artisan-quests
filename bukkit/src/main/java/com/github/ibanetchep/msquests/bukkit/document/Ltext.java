package com.github.ibanetchep.msquests.bukkit.document;

import org.jetbrains.annotations.Nullable;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;

/**
 * Artisan {@code ltext} values: a plain string, a key of the project's lang files
 * ({@code {i18n:key}}) or one string per language ({@code {fr: "…", en: "…"}}). A group is loaded
 * in its project's source language.
 */
final class Ltext {

    private Ltext() {
    }

    /** The text read by {@code texts}, once its shape is checked; null when absent. */
    static @Nullable String resolve(@Nullable Object value, Function<Object, String> texts, String path) {
        if (value == null) return null;
        if (value instanceof Map<?, ?> byLang) {
            for (Map.Entry<?, ?> entry : byLang.entrySet()) {
                if (!(entry.getValue() instanceof String || entry.getValue() instanceof List<?>)) {
                    throw new DocumentException(path, "a translation must be a string, got " + entry.getValue());
                }
            }
            return byLang.isEmpty() ? null : texts.apply(value);
        }
        if (value instanceof String || value instanceof Number || value instanceof Boolean) return texts.apply(value);
        throw new DocumentException(path, "expected a text or {lang: text}, got " + value);
    }

    /** Raw MiniMessage becomes {@code {lang: text}}, unchanged: translated later in the editor. */
    static @Nullable Map<String, Object> of(@Nullable String text, String lang) {
        if (text == null) return null;
        Map<String, Object> ltext = new LinkedHashMap<>();
        ltext.put(lang, text);
        return ltext;
    }
}
