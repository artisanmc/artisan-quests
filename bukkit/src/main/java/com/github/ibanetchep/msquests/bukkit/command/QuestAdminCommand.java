package com.github.ibanetchep.msquests.bukkit.command;

import com.github.ibanetchep.msquests.bukkit.BukkitQuestsPlugin;
import com.github.ibanetchep.msquests.bukkit.command.annotations.QuestActorType;
import com.github.ibanetchep.msquests.core.lang.TranslationKey;
import com.github.ibanetchep.msquests.bukkit.text.MessageBuilder;
import com.github.ibanetchep.msquests.core.quest.actor.Quest;
import com.github.ibanetchep.msquests.core.quest.actor.QuestActor;
import com.github.ibanetchep.msquests.core.quest.config.QuestConfig;
import com.github.ibanetchep.msquests.core.quest.config.group.QuestDistributionStrategy;
import com.github.ibanetchep.msquests.core.quest.config.group.QuestGroupConfig;
import com.github.ibanetchep.msquests.core.quest.objective.QuestObjective;
import com.github.ibanetchep.msquests.core.quest.result.QuestRotateResult;
import com.github.ibanetchep.msquests.core.quest.result.QuestStartResult;
import org.bukkit.command.CommandSender;
import revxrsal.commands.annotation.*;
import revxrsal.commands.bukkit.actor.BukkitCommandActor;
import revxrsal.commands.bukkit.annotation.CommandPermission;

import java.util.logging.Level;

@Command({"artisanquests", "msquests"})
@CommandPermission("artisanquests.admin")
public class QuestAdminCommand {

    private final BukkitQuestsPlugin plugin;

    public QuestAdminCommand(BukkitQuestsPlugin plugin) {
        this.plugin = plugin;
    }

    @Subcommand("reload")
    @Description("Reloads the quest configs")
    public void reload(CommandSender sender) {
        plugin.loadConfig();
        plugin.getTranslator().load();

        plugin.reloadQuestContent()
                .thenRun(() -> {
                    MessageBuilder.translatable(TranslationKey.QUEST_ADMIN_RELOAD).send(sender);
                })
                .exceptionally(e -> {
                    // The previous configs stay active: a refused reload changes nothing.
                    MessageBuilder.send(sender,
                            "<red>Quest reload refused, the previous configs are still active. Check console for details.</red>");
                    plugin.getLogger().log(Level.SEVERE, "Failed during quest reload", e);
                    return null;
                });
    }

    @Subcommand("stats")
    @Description("Counts the loaded groups, quests and progress")
    public void stats(CommandSender sender) {
        int groups = plugin.getQuestConfigRegistry().getQuestGroupConfigs().size();
        int quests = plugin.getQuestConfigRegistry().getQuestGroupConfigs().values().stream()
                .mapToInt(g -> g.getQuestConfigs().size()).sum();
        int actors = 0;
        int instances = 0;
        int inProgress = 0;
        int startedObjectives = 0;
        for (QuestActor actor : plugin.getQuestActorRegistry().getActors().values()) {
            actors++;
            for (Quest quest : actor.getQuests().values()) {
                instances++;
                if (quest.isActive()) inProgress++;
                startedObjectives += (int) quest.getObjectives().stream().filter(o -> o.getProgress() > 0).count();
            }
        }
        MessageBuilder.send(sender, "<gold>Quests:</gold> " + groups + " group(s), " + quests + " quest(s); " + actors
                + " loaded actor(s) holding " + instances + " instance(s) this period, " + inProgress
                + " in progress, " + startedObjectives + " objective(s) with progress.");
    }

    @Subcommand("actor <actor type> <actor> list <group>")
    public void listActorQuests(
            BukkitCommandActor sender,
            @QuestActorType String actorType,
            QuestActor actor,
            QuestGroupConfig group,
            @Default("1") @Range(min = 1) @Named("page") int page
    ) {
        int lastPage = actor.getQuestsByGroupCount(group) / 10 + 1;

        if(page > lastPage) {
            MessageBuilder.translatable(TranslationKey.QUEST_ADMIN_LIST_PAGE_OUT_OF_BOUNDS)
                    .placeholder("page", String.valueOf(page))
                    .placeholder("last_page", String.valueOf(lastPage))
                    .send(sender.sender());
            return;
        }

        var translator = plugin.getTranslator().forViewer(sender.sender());
        MessageBuilder.translatable(TranslationKey.QUEST_ADMIN_LIST_BODY)
                .applyPlaceholderResolver(group)
                .listPlaceholder(
                        "quests",
                        actor.getQuestsByGroup(group, page),
                        quest -> {
                            StringBuilder objectivesBuilder = new StringBuilder();
                            for (QuestObjective obj : quest.getObjectives()) {
                                String rendered = MessageBuilder.translatable(TranslationKey.QUEST_ADMIN_LIST_OBJECTIVE_TEMPLATE)
                                        .applyPlaceholderResolver(obj)
                                        .toStringRaw(translator);
                                objectivesBuilder.append(rendered);
                            }

                            return MessageBuilder.translatable(TranslationKey.QUEST_ADMIN_LIST_QUEST_TEMPLATE)
                                    .applyPlaceholderResolver(quest)
                                    .placeholder("objectives", objectivesBuilder.toString())
                                    .toStringRaw(translator);
                        }
                )
                .placeholder("group_key", group.getKey())
                .placeholder("page", String.valueOf(page))
                .placeholder("next_page", String.valueOf(page + 1))
                .placeholder("previous_page", String.valueOf(page - 1))
                .placeholder("last_page", String.valueOf(lastPage))
                .placeholder("actor_type", actorType)
                .placeholder("actor", actor.getName())
                .send(sender.sender());
    }

    @Subcommand("actor <actor type> <actor> startRandom <group> <amount>")
    public void distributeGroupQuestsRandom(
            BukkitCommandActor sender,
            @QuestActorType String actorType,
            QuestActor actor,
            QuestGroupConfig group,
            @Default("1") @Range(min = 1) @Named("amount") int amount
    ) {
        int startedCount = plugin.getQuestLifecycleService().distributeQuests(actor, group, QuestDistributionStrategy.RANDOM, amount);

        MessageBuilder.translatable(TranslationKey.QUEST_ADMIN_DISTRIBUTED_GROUP)
                .applyPlaceholderResolver(group)
                .applyPlaceholderResolver(actor)
                .placeholder("amount", String.valueOf(startedCount))
                .send(sender.sender());
    }

    @Subcommand("actor <actor type> <actor> startNext <group> <amount>")
    public void distributeGroupNextQuests(
            BukkitCommandActor sender,
            @QuestActorType String actorType,
            QuestActor actor,
            QuestGroupConfig group,
            @Default("1") @Range(min = 1) @Named("amount") int amount
    ) {
        int startedCount = plugin.getQuestLifecycleService().distributeQuests(actor, group, QuestDistributionStrategy.SEQUENTIAL, amount);

        MessageBuilder.translatable(TranslationKey.QUEST_ADMIN_DISTRIBUTED_GROUP)
                .applyPlaceholderResolver(group)
                .applyPlaceholderResolver(actor)
                .placeholder("amount", String.valueOf(startedCount))
                .send(sender.sender());
    }

    @Subcommand("actor <actor type> <actor> start <group> <quest config>")
    public void startActorQuest(
            BukkitCommandActor sender,
            @QuestActorType String actorType,
            QuestActor actor,
            QuestGroupConfig group,
            QuestConfig questConfig
    ) {
        QuestStartResult result = plugin.getQuestLifecycleService().startQuest(actor, questConfig, QuestDistributionStrategy.NONE, null);
        MessageBuilder.translatable(result).send(sender.sender());
    }

    @Subcommand("actor <actor type> <actor> rotate <group> <quest>")
    public void rotateActorQuest(
            BukkitCommandActor sender,
            @QuestActorType String actorType,
            QuestActor actor,
            QuestGroupConfig group,
            Quest quest
    ) {
        QuestRotateResult result = plugin.getQuestLifecycleService().rotateQuest(actor, quest);
        MessageBuilder.translatable(result).send(sender.sender());
    }

    @Subcommand("actor <actor type> <actor> complete <group> <quest>")
    public void completeActorQuest(
            BukkitCommandActor sender,
            @QuestActorType String actorType,
            QuestActor actor,
            QuestGroupConfig group,
            Quest quest
    ) {
        plugin.getQuestLifecycleService().completeQuest(quest);
        MessageBuilder.translatable(TranslationKey.QUEST_ADMIN_FORCE_COMPLETED)
                .applyPlaceholderResolver(quest)
                .send(sender.sender());
    }
}
