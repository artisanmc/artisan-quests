package com.github.ibanetchep.msquests.core.quest.config;

import com.github.ibanetchep.msquests.core.lang.QuestTexts;
import com.github.ibanetchep.msquests.core.lang.Translator;
import java.util.List;
import java.util.Objects;
import com.github.ibanetchep.msquests.core.dto.QuestObjectiveConfigDTO;
import com.github.ibanetchep.msquests.core.lang.PlaceholderProvider;
import com.github.ibanetchep.msquests.core.lang.Translatable;
import com.github.ibanetchep.msquests.core.quest.config.condition.Conditions;


/**
 * Base class for all quest objective configs.
 */
public abstract class QuestObjectiveConfig implements Translatable, PlaceholderProvider {

    private final QuestTexts texts;
    private final String title;

    public QuestTexts getTexts() {
        return texts;
    }

    public String getTitle(Translator translator) {
        return QuestTexts.resolve(texts, "title", translator, title);
    }

    protected final String key;
    protected final String type;
    private final List<String> formerKeys;
    private Conditions conditions = Conditions.NONE;

    protected QuestObjectiveConfig(QuestObjectiveConfigDTO dto) {
        this.key = dto.key();
        this.texts = dto.texts();
        this.title = dto.params().get("title") instanceof String text ? text : null;
        this.type = dto.type();
        this.formerKeys = formerKeys(dto.params().get("old_key"));
    }

    /**
     * The keys this objective had before ({@code old_key}: one key or a list): the progress stored
     * under one of them is its own, see {@code QuestFactory#buildQuest}.
     */
    public List<String> getFormerKeys() {
        return formerKeys;
    }

    private static List<String> formerKeys(Object value) {
        if (value instanceof List<?> items) {
            return items.stream().filter(Objects::nonNull).map(String::valueOf).toList();
        }
        return value == null ? List.of() : List.of(String.valueOf(value));
    }

    public void setConditions(Conditions conditions) {
        this.conditions = conditions;
    }

    /** Conditions the acting player must meet for an event to count; checked by a {@code ConditionChecker}. */
    public Conditions getConditions() {
        return conditions;
    }

    /** Convert this params back to a DTO */
    public abstract QuestObjectiveConfigDTO toDTO();

    /**
     * How much progress completes this objective.
     *
     * <p>Declared here rather than left to each concrete config because the target belongs
     * to the configuration, not to a running instance: describing an objective a player has
     * not started yet requires reading it without an instance.
     * {@link com.github.ibanetchep.msquests.core.quest.objective.AbstractQuestObjective}
     * reads it from here, so a catalog view and a live instance can never disagree.
     *
     * <p>Objectives that are simply done-or-not (a command run, a placeholder matched)
     * return 1.
     */
    public abstract int getTarget();

    public String getKey() {
        return key;
    }

    public String getType() {
        return type;
    }

    @Override
    public String getTranslationKey() {
        return "objective." + type;
    }
}
