package com.github.ibanetchep.msquests.core.dto;

import com.github.ibanetchep.msquests.core.lang.QuestTexts;
import com.fasterxml.jackson.annotation.JsonIgnore;

public record QuestTierConfigDTO(String name, @JsonIgnore QuestTexts texts) {
    public QuestTierConfigDTO(String name) {
        this(name, null);
    }
}
