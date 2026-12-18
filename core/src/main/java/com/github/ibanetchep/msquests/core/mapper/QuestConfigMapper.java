package com.github.ibanetchep.msquests.core.mapper;

import com.github.ibanetchep.msquests.core.dto.QuestConfigDTO;
import com.github.ibanetchep.msquests.core.dto.QuestConfigHooksDTO;
import com.github.ibanetchep.msquests.core.dto.QuestObjectiveConfigDTO;
import com.github.ibanetchep.msquests.core.dto.QuestStageConfigDTO;
import com.github.ibanetchep.msquests.core.factory.QuestObjectiveFactory;
import com.github.ibanetchep.msquests.core.quest.config.QuestConfig;
import com.github.ibanetchep.msquests.core.quest.config.QuestObjectiveConfig;
import com.github.ibanetchep.msquests.core.quest.config.QuestStageConfig;
import com.github.ibanetchep.msquests.core.quest.config.action.ActionChain;
import com.github.ibanetchep.msquests.core.quest.config.condition.Conditions;

import java.util.ArrayList;
import java.util.List;

public class QuestConfigMapper {

    private final QuestObjectiveFactory questObjectiveFactory;

    public QuestConfigMapper(QuestObjectiveFactory questObjectiveFactory) {
        this.questObjectiveFactory = questObjectiveFactory;
    }

    public QuestConfigDTO toDTO(QuestConfig entity) {
        List<QuestStageConfigDTO> stageDtos = new ArrayList<>();

        for (QuestStageConfig stageConfig : entity.getStages().values()) {
            List<QuestObjectiveConfigDTO> objectiveDtos = new ArrayList<>();

            for (QuestObjectiveConfig objectiveConfig : stageConfig.getObjectives().values()) {
                QuestObjectiveConfigDTO objective = objectiveConfig.toDTO();
                String title = objectiveConfig.getTitle(null);
                if (title != null) objective.setParam("title", title);
                objective.setTexts(objectiveConfig.getTexts());
                objectiveDtos.add(objective);
            }

            stageDtos.add(new QuestStageConfigDTO(stageConfig.getKey(), stageConfig.getName(), stageConfig.getFlow(), objectiveDtos, stageConfig.getTexts()));
        }

        return new QuestConfigDTO(
                entity.getKey(),
                entity.getName(),
                entity.getDescription(),
                entity.getDuration(),
                entity.getTier(),
                entity.getRewards().steps(),
                stageDtos,
                entity.getRequirements().isEmpty() ? null : entity.getRequirements().conditions(),
                entity.getUid(),
                new QuestConfigHooksDTO(
                        entity.getStartActions().steps(),
                        entity.getObjectiveProgressActions().steps(),
                        entity.getObjectiveCompleteActions().steps()),
                entity.getGiver(),
                entity.getCompletedWhen().isEmpty() ? null : entity.getCompletedWhen().conditions(), entity.getTexts()
        );
    }

    public QuestConfig toEntity(QuestConfigDTO dto) {
        QuestConfig questConfig = new QuestConfig(dto.key(), dto.name(), dto.description(),
                dto.duration() != null ? dto.duration() : 0L); // absent: no limit, instead of an unboxing NPE
        questConfig.setTexts(dto.texts());
        questConfig.setTier(dto.tier());
        questConfig.setUid(dto.uid());

        questConfig.setRewards(ActionChain.of(dto.rewards()));
        if (dto.hooks() != null) {
            questConfig.setStartActions(ActionChain.of(dto.hooks().start()));
            questConfig.setObjectiveProgressActions(ActionChain.of(dto.hooks().objectiveProgress()));
            questConfig.setObjectiveCompleteActions(ActionChain.of(dto.hooks().objectiveComplete()));
        }
        questConfig.setRequirements(Conditions.of(dto.requirements()));
        questConfig.setCompletedWhen(Conditions.of(dto.completedWhen()));
        questConfig.setGiver(dto.giver());

        for (QuestStageConfigDTO stageDto : dto.stages()) {
            QuestStageConfig stageConfig = new QuestStageConfig(stageDto.key(), stageDto.name(), stageDto.flow());
            stageConfig.setTexts(stageDto.texts());
            questConfig.addStage(stageConfig);

            for (QuestObjectiveConfigDTO objectiveDto : stageDto.objectives()) {
                QuestObjectiveConfig objectiveConfig = questObjectiveFactory.createConfig(objectiveDto);
                stageConfig.addObjective(objectiveConfig);
            }
        }

        return questConfig;
    }
}