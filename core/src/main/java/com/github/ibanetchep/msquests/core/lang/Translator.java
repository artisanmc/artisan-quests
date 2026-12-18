package com.github.ibanetchep.msquests.core.lang;

public interface Translator {

    /** Language of the viewer, or null for the source language of each project. */
    default String language() {
        return null;
    }

    String getRaw(String key);
    String getRaw(Translatable translatable);

}
