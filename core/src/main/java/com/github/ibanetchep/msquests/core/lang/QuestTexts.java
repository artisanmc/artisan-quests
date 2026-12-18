package com.github.ibanetchep.msquests.core.lang;

/** A document node's translations. The source strings remain available to offline consumers. */
@FunctionalInterface
public interface QuestTexts {
    String read(String field, String language);

    static String resolve(QuestTexts texts, String field, Translator viewer, String source) {
        String language = viewer == null ? null : viewer.language();
        if (texts == null || language == null || language.isBlank()) return source;
        String translated = texts.read(field, language);
        return translated == null ? source : translated;
    }
}
