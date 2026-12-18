package com.github.ibanetchep.msquests.bukkit.document;

import org.jetbrains.annotations.Nullable;

import java.time.DateTimeException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;

/** Typed YAML values with errors attributed to the field being read. */
final class DocumentValues {
    private DocumentValues() {}

    @SuppressWarnings("unchecked")
    static Map<String, Object> map(@Nullable Object value, String path) {
        if (value == null) return Map.of();
        if (value instanceof Map<?, ?> map) return (Map<String, Object>) map;
        throw new DocumentException(path, "expected a mapping, got " + value);
    }

    @SuppressWarnings("unchecked")
    static List<Object> list(@Nullable Object value, String path) {
        if (value == null) return List.of();
        if (value instanceof List<?> list) return (List<Object>) list;
        throw new DocumentException(path, "expected a list, got " + value);
    }

    static String requiredString(Map<String, Object> map, String field, String path) {
        String fieldPath = path.isEmpty() ? field : path + "." + field;
        String value = string(map.get(field), fieldPath);
        if (value == null || value.isBlank()) {
            throw new DocumentException(fieldPath, "is required");
        }
        return value;
    }

    /** A text that may be missing; blank counts as missing. */
    static @Nullable String optionalString(Map<String, Object> map, String field, String path) {
        String value = string(map.get(field), path.isEmpty() ? field : path + "." + field);
        return value == null || value.isBlank() ? null : value;
    }

    static @Nullable String string(@Nullable Object value, String path) {
        if (value == null) return null;
        if (value instanceof String || value instanceof Number || value instanceof Boolean) return value.toString();
        throw new DocumentException(path, "expected a text, got " + value);
    }

    static @Nullable Integer integer(@Nullable Object value, String path) {
        if (value == null) return null;
        if (value instanceof Number n && n.doubleValue() == n.intValue()) return n.intValue();
        if (value instanceof String s && s.trim().matches("-?\\d+")) return Integer.parseInt(s.trim());
        throw new DocumentException(path, "expected a whole number, got " + value);
    }

    static @Nullable Boolean bool(@Nullable Object value, String path) {
        if (value == null) return null;
        if (value instanceof Boolean b) return b;
        if ("true".equals(value) || "false".equals(value)) return Boolean.parseBoolean((String) value);
        throw new DocumentException(path, "expected true or false, got " + value);
    }

    static @Nullable List<String> strings(@Nullable Object value, String path) {
        if (value == null) return null;
        List<String> strings = new ArrayList<>();
        List<Object> items = list(value, path);
        for (int i = 0; i < items.size(); i++) {
            strings.add(string(items.get(i), path + "[" + i + "]"));
        }
        return strings;
    }

    static @Nullable Instant instant(@Nullable Object value, String path) {
        if (value == null) return null;
        if (value instanceof Date date) return date.toInstant();
        try {
            return Instant.parse(value.toString());
        } catch (DateTimeException e) {
            throw new DocumentException(path, "expected a UTC date-time such as 2024-01-01T00:00:00Z, got " + value);
        }
    }
}
