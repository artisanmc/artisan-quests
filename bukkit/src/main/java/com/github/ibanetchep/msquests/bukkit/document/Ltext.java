package com.github.ibanetchep.msquests.bukkit.document;

import com.github.ibanetchep.msquests.core.lang.QuestTexts;
import org.jetbrains.annotations.Nullable;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.BiFunction;
import java.util.function.Function;

/**
 * Artisan {@code ltext} values: a plain string, a key of the project's lang files
 * ({@code {i18n:key}}) or one string per language ({@code {fr: "…", en: "…"}}). A group is loaded
 * in its project's source language and retains its localized fields for rendering.
 */
final class Ltext {

    private final Function<Object, String> source;
    private final BiFunction<Object, String, String> localized;

    Ltext(Function<Object, String> source, BiFunction<Object, String, String> localized) {
        this.source = source;
        this.localized = localized;
    }

    /** Retain only translatable fields, never the entire document or a viewer. */
    @Nullable QuestTexts fields(Map<String, Object> node, String... names) {
        if (localized == null) return null;
        Map<String, Object> values = new LinkedHashMap<>();
        for (String name : names) {
            Object value = node.get(name);
            if ((value instanceof Map<?, ?> map && !map.isEmpty())
                    || (value instanceof String text && text.contains("{i18n:"))) {
                values.put(name, value);
            }
        }
        if (values.isEmpty()) return null;
        return (field, language) -> {
            Object value = values.get(field);
            if (value == null) return null;
            return localized.apply(value, language);
        };
    }

    /** The text in the source language, once its shape is checked; null when absent. */
    @Nullable String resolve(@Nullable Object value, String path) {
        if (value == null) return null;
        if (value instanceof Map<?, ?> byLang) {
            for (Map.Entry<?, ?> entry : byLang.entrySet()) {
                if (!(entry.getValue() instanceof String || entry.getValue() instanceof List<?>)) {
                    throw new DocumentException(path, "a translation must be a string, got " + entry.getValue());
                }
            }
            return byLang.isEmpty() ? null : source.apply(value);
        }
        if (value instanceof String || value instanceof Number || value instanceof Boolean) return source.apply(value);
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
