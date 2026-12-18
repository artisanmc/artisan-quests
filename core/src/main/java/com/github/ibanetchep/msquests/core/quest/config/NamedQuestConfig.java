package com.github.ibanetchep.msquests.core.quest.config;

import com.github.ibanetchep.msquests.core.lang.QuestTexts;
import com.github.ibanetchep.msquests.core.lang.Translator;

/** Source values remain available when there is no viewer, such as during conversion. */
public abstract class NamedQuestConfig {
    private QuestTexts texts;

    public QuestTexts getTexts() {
        return texts;
    }

    public void setTexts(QuestTexts texts) {
        this.texts = texts;
    }

    public abstract String getName();

    public String getName(Translator translator) {
        return QuestTexts.resolve(texts, "title", translator, getName());
    }

    public abstract static class Described extends NamedQuestConfig {
        public abstract String getDescription();

        public String getDescription(Translator translator) {
            return QuestTexts.resolve(getTexts(), "description", translator, getDescription());
        }
    }
}
