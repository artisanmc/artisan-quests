package com.github.ibanetchep.msquests.bukkit.document;

import com.github.ibanetchep.msquests.core.dto.QuestConfigDTO;
import com.github.ibanetchep.msquests.core.dto.QuestGroupConfigDTO;
import com.github.ibanetchep.msquests.core.repository.QuestConfigLoad;
import com.github.ibanetchep.msquests.core.repository.KeyChange;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.logging.Logger;

import static org.junit.jupiter.api.Assertions.*;

class QuestGroupDocumentRepositoryTest {

    @TempDir
    Path project;

    @BeforeEach
    void setUp() throws Exception {
        Files.createDirectories(project.resolve("quest_groups"));
        Files.writeString(project.resolve("manifest.yaml"), "schema: manifest/v1\ndefault_lang: en\n");
    }

    private static String group(String uid, String questUid, String extra) {
        return """
                schema: quest_group/v1
                uid: %s
                title: { fr: "Quotidiennes", en: "Daily" }
                actor_type: player
                reset: { cron: "0 4 * * *", timezone: Europe/Paris }
                limits: { max_active: 2 }
                on:
                  quest_start: [ { send_message: "<green>Go" } ]
                quests:
                  - key: mine
                    uid: %s
                    title: "Mine"
                    duration: 1h30m
                    stages:
                      - key: s1
                        flow: sequential
                        objectives:
                          - { key: stone, type: block_break, material: STONE, amount: 64 }
                %s""".formatted(uid, questUid, extra);
    }

    private QuestConfigLoad load() {
        return new QuestGroupDocumentRepository(project).loadNow();
    }

    @Test
    void readsTheGroupKeyFromTheFileNameAndTextsInTheDefaultLanguage() throws Exception {
        Files.writeString(project.resolve("quest_groups/daily.yaml"), group("G1", "Q1", ""));

        QuestGroupConfigDTO daily = load().groups().get("daily");

        assertEquals("daily", daily.key());
        assertEquals("Daily", daily.name());
        assertEquals("G1", daily.uid());
        assertEquals("Europe/Paris", daily.resetTimezone());
        assertEquals(java.util.Map.of("send_message", "<green>Go"), daily.actions().questStart().getFirst(),
                "unquoted on: is a key, not YAML 1.1 true");
        assertEquals(java.util.List.of(), daily.actions().questComplete());
        QuestConfigDTO mine = daily.quests().getFirst();
        assertEquals("Q1", mine.uid());
        assertEquals(5400L, mine.duration());
        assertEquals("SEQUENTIAL", mine.stages().getFirst().flow().name());
        assertEquals(64, mine.stages().getFirst().objectives().getFirst().params().get("amount"));
    }

    @Test
    void questActionsAtCompletionAreReadFromActionsComplete() throws Exception {
        Files.writeString(project.resolve("quest_groups/daily.yaml"), group("G1", "Q1", """
                    actions:
                      complete: [ { send_message: "<green>Bravo" } ]
                """));

        QuestConfigDTO mine = load().groups().get("daily").quests().getFirst();

        assertEquals(java.util.List.of(java.util.Map.of("send_message", "<green>Bravo")), mine.rewards());
    }

    @Test
    void readsAGroupWrittenAsYmlTheExtensionArtisanWrites() throws Exception {
        Files.writeString(project.resolve("quest_groups/weekly.yml"), group("G2", "Q2", ""));

        assertEquals("G2", load().groups().get("weekly").uid());
    }

    @Test
    void ofAGroupHeldInBothExtensionsTheYmlCopyIsRead() throws Exception {
        Files.writeString(project.resolve("quest_groups/daily.yaml"), group("G1", "Q1", ""));
        Files.writeString(project.resolve("quest_groups/daily.yml"), group("G2", "Q2", ""));

        QuestConfigLoad load = load();

        assertEquals("G2", load.groups().get("daily").uid());
        assertTrue(load.failures().isEmpty(), "one group, not two files fighting over a key");
    }

    @Test
    void readsTheDefaultLanguageFromArtisanModuleYml() throws Exception {
        Files.delete(project.resolve("manifest.yaml"));
        Files.writeString(project.resolve("artisan-module.yml"), "schema: module/v1\ndefault_lang: fr\n");
        Files.writeString(project.resolve("quest_groups/daily.yaml"), group("G1", "Q1", ""));

        assertEquals("Quotidiennes", load().groups().get("daily").name());
    }

    /** A stage without {@code flow} used to reach the data sources with a null flow, which they could not print. */
    @Test
    void aStageWithoutFlowRunsItsObjectivesInParallel() throws Exception {
        Files.writeString(project.resolve("quest_groups/daily.yaml"),
                group("G1", "Q1", "").replace("        flow: sequential\n", ""));

        var stage = load().groups().get("daily").quests().getFirst().stages().getFirst();

        assertNull(stage.flow(), "the Document says nothing");
        assertEquals(com.github.ibanetchep.msquests.core.quest.objective.Flow.PARALLEL,
                new com.github.ibanetchep.msquests.core.quest.config.QuestStageConfig(stage.key(), stage.name(), stage.flow()).getFlow());
    }

    @Test
    void readsTheNpcThatGivesAQuest() throws Exception {
        Files.writeString(project.resolve("quest_groups/daily.yaml"), group("G1", "Q1", """
                    giver: { npc: bruno, conversation: bruno_offer }
                """));

        QuestConfigDTO mine = load().groups().get("daily").quests().getFirst();

        assertEquals(new com.github.ibanetchep.msquests.core.quest.config.QuestGiver("bruno", "bruno_offer"), mine.giver());
    }

    @Test
    void readsWhatTheGiverSays() throws Exception {
        Files.writeString(project.resolve("quest_groups/daily.yaml"), group("G1", "Q1", """
                    giver: { npc: bruno, line: { fr: "Tu m'aides ?", en: "Will you help?" } }
                """));

        var giver = load().groups().get("daily").quests().getFirst().giver();

        assertEquals(java.util.Map.of("fr", "Tu m'aides ?", "en", "Will you help?"), giver.line());
        assertNull(giver.conversation());
    }

    @Test
    void aGiverWithoutNpcIsReportedByPath() throws Exception {
        Files.writeString(project.resolve("quest_groups/daily.yaml"), group("G1", "Q1", """
                    giver: { conversation: bruno_offer }
                """));

        assertTrue(load().groups().isEmpty());
    }

    @Test
    void questHooksAreReadFromActions() throws Exception {
        Files.writeString(project.resolve("quest_groups/daily.yaml"), group("G1", "Q1", """
                    actions:
                      start: [ { send_message: "<green>Go" } ]
                      objective_progress: [ { send_message: "+1" } ]
                      objective_complete: [ { send_message: "<green>Done" } ]
                """));

        QuestConfigDTO mine = load().groups().get("daily").quests().getFirst();

        assertEquals(java.util.List.of(java.util.Map.of("send_message", "<green>Go")), mine.hooks().start());
        assertEquals(java.util.List.of(java.util.Map.of("send_message", "+1")), mine.hooks().objectiveProgress());
        assertEquals(java.util.List.of(java.util.Map.of("send_message", "<green>Done")), mine.hooks().objectiveComplete());
        assertEquals(java.util.List.of(), mine.rewards());
    }

    @Test
    void questOnAndRewardsKeysAreStillReadAsTheOldNamesOfActions() throws Exception {
        Files.writeString(project.resolve("quest_groups/old.yaml"), group("G2", "Q2", """
                    on:
                      complete: [ { send_message: "<green>Bravo" } ]
                """));
        assertEquals(java.util.List.of(java.util.Map.of("send_message", "<green>Bravo")),
                load().groups().get("old").quests().getFirst().rewards());
        Files.delete(project.resolve("quest_groups/old.yaml"));


        Files.writeString(project.resolve("quest_groups/daily.yaml"), group("G1", "Q1", """
                    rewards: [ { send_message: "<green>Bravo" } ]
                """));

        QuestConfigDTO mine = load().groups().get("daily").quests().getFirst();

        assertEquals(java.util.List.of(java.util.Map.of("send_message", "<green>Bravo")), mine.rewards());
    }

    @Test
    void groupHooksAreReadFromActions() throws Exception {
        Files.writeString(project.resolve("quest_groups/daily.yaml"),
                group("G1", "Q1", "").replace("on:\n  quest_start", "actions:\n  quest_start"));

        assertEquals(java.util.Map.of("send_message", "<green>Go"),
                load().groups().get("daily").actions().questStart().getFirst());
    }

    @Test
    void refusesAUidUsedByTwoGroupsButKeepsTheFirst() throws Exception {
        Files.writeString(project.resolve("quest_groups/a.yaml"), group("G1", "Q1", ""));
        Files.writeString(project.resolve("quest_groups/b.yaml"), group("G2", "Q1", ""));

        QuestConfigLoad load = load();

        assertEquals(java.util.Set.of("a"), load.groups().keySet());
        assertEquals(1, load.failures().size());
        assertTrue(load.failures().getFirst().contains("uid Q1 of b/mine is already used by a/mine"), load.failures().toString());
    }

    @Test
    void aRejectedDocumentReservesNoneOfItsUids() throws Exception {
        String clashingQuest = """
                  - key: other
                    uid: Q1
                    stages:
                      - key: s1
                        objectives:
                          - { key: dirt, type: block_break, material: DIRT, amount: 1 }
                """;
        Files.writeString(project.resolve("quest_groups/a.yaml"), group("G1", "Q1", ""));
        Files.writeString(project.resolve("quest_groups/b.yaml"), group("G2", "QB", clashingQuest));
        Files.writeString(project.resolve("quest_groups/c.yaml"), group("G2", "QB", ""));

        QuestConfigLoad load = load();

        assertEquals(java.util.Set.of("a", "c"), load.groups().keySet(), load.failures().toString());
        assertEquals(1, load.failures().size());
    }

    @Test
    void reportsThePathOfAFaultyValue() throws Exception {
        Files.writeString(project.resolve("quest_groups/a.yaml"), group("G1", "Q1", "")
                .replace("duration: 1h30m", "duration: soon"));
        Files.writeString(project.resolve("quest_groups/b.yaml"), group("G2", "Q2", "")
                .replace("  - key: mine\n", "  - key: ''\n"));
        Files.writeString(project.resolve("quest_groups/c.yaml"), group("G3", "Q3", """
                          - { key: stone, type: block_break, material: DIRT, amount: 1 }
                """));

        QuestConfigLoad load = load();

        assertTrue(load.groups().isEmpty());
        String failures = String.join("\n", load.failures());
        assertTrue(failures.contains("quest_groups/a.yaml: quests[0].duration: expected a duration"), failures);
        assertTrue(failures.contains("quest_groups/b.yaml: quests[0].key: is required"), failures);
        assertTrue(failures.contains("quest_groups/c.yaml: quests[0].stages[0].objectives[1].key: objective key 'stone'"), failures);
    }

    @Test
    void fingerprintChangesOnlyWithTheDocuments() throws Exception {
        QuestGroupDocumentRepository repository = new QuestGroupDocumentRepository(project);
        Files.writeString(project.resolve("quest_groups/daily.yaml"), group("G1", "Q1", ""));
        String before = repository.fingerprint();

        assertEquals(before, repository.fingerprint());
        Files.writeString(project.resolve("quest_groups/daily.yaml"), group("G1", "Q1", "").replace("64", "65"));
        assertNotEquals(before, repository.fingerprint());
    }

    // ------------------------------------------------------------ identity

    /** A file as its author types it: no uid anywhere. */
    private static String handWritten(String groupExtra, String questExtra) {
        return """
                schema: quest_group/v1
                title: Daily
                actor_type: player
                %squests:
                  - key: mine
                %s    title: Mine
                    stages:
                      - key: s1
                        objectives:
                          - { key: stone, type: block_break, material: STONE, amount: 64 }
                  - key: fish
                    title: Fish
                    stages:
                      - key: s1
                        objectives:
                          - { key: cod, type: block_break, material: DIRT, amount: 1 }
                """.formatted(groupExtra, questExtra);
    }

    @Test
    void aFileWithoutAnyUidLoadsAndMovesNothing() throws Exception {
        Files.writeString(project.resolve("quest_groups/daily.yaml"), handWritten("", ""));

        QuestConfigLoad load = load();

        assertEquals(java.util.List.of(), load.failures());
        QuestGroupConfigDTO daily = load.groups().get("daily");
        assertNull(daily.uid());
        assertNull(daily.quests().getFirst().uid());
        assertEquals(java.util.List.of(), load.keyChanges());
    }

    @Test
    void oldKeyOfAQuestAndOfTheGroupBecomeKeyChanges() throws Exception {
        Files.writeString(project.resolve("quest_groups/everyday.yaml"),
                handWritten("old_key: daily\n", "    old_key: [dig, excavate]\n"));

        QuestConfigLoad load = load();

        assertEquals(java.util.List.of(), load.failures());
        assertEquals(java.util.List.of(
                new KeyChange.Group("daily", "everyday"),
                new KeyChange.Quest("everyday", "dig", "mine"),
                new KeyChange.Quest("everyday", "excavate", "mine")), load.keyChanges());
    }

    @Test
    void theUidsOfAnOlderDocumentBecomeKeyChanges() throws Exception {
        Files.writeString(project.resolve("quest_groups/daily.yaml"), group("G1", "Q1", ""));

        assertEquals(java.util.List.of(
                new KeyChange.GroupUid("G1", "daily"),
                new KeyChange.QuestUid("Q1", "daily", "mine")), load().keyChanges());
    }

    @Test
    void refusesAnOldKeyThatIsStillAQuestOrClaimedTwice() throws Exception {
        Files.writeString(project.resolve("quest_groups/a.yaml"), handWritten("", "    old_key: fish\n"));
        Files.writeString(project.resolve("quest_groups/b.yaml"), handWritten("", "    old_key: dig\n")
                .replace("  - key: fish\n", "  - key: fish\n    old_key: dig\n"));
        Files.writeString(project.resolve("quest_groups/c.yaml"), handWritten("", "    old_key: mine\n"));

        QuestConfigLoad load = load();

        String failures = String.join("\n", load.failures());
        assertTrue(failures.contains("quest_groups/a.yaml: quests[0].old_key: 'fish' is still the key of a quest"), failures);
        assertTrue(failures.contains("quest_groups/b.yaml: quests[1].old_key: 'dig' is already the old_key of 'mine'"), failures);
        assertEquals(java.util.Set.of("c"), load.groups().keySet(), "a quest's own key in old_key is ignored");
        assertEquals(java.util.List.of(), load.keyChanges());
    }

    @Test
    void aQuestThatCameFromAnotherGroupSaysSoInOldKey() throws Exception {
        Files.writeString(project.resolve("quest_groups/side.yaml"),
                handWritten("", "    old_key: [{ group: story, key: dig }, { group: side, key: excavate }]\n"));

        QuestConfigLoad load = load();

        assertEquals(java.util.List.of(), load.failures());
        assertEquals(java.util.List.of(
                new KeyChange.QuestMoved("story", "dig", "side", "mine"),
                new KeyChange.Quest("side", "excavate", "mine")), load.keyChanges(), "its own group is a plain former key");
    }

    @Test
    void refusesAQuestMovedFromAPlaceStillHeldOrClaimedTwice() throws Exception {
        Files.writeString(project.resolve("quest_groups/a.yaml"), handWritten("", "    old_key: { group: b, key: fish }\n"));
        Files.writeString(project.resolve("quest_groups/b.yaml"), handWritten("", "    old_key: { group: gone, key: dig }\n"));
        Files.writeString(project.resolve("quest_groups/c.yaml"), handWritten("", "    old_key: { group: gone, key: dig }\n"));

        QuestConfigLoad load = load();

        String failures = String.join("\n", load.failures());
        assertTrue(failures.contains("group 'a': quest 'mine': old_key names 'b/fish', which is still a quest"), failures);
        assertTrue(failures.contains("group 'c': quest 'mine': 'gone/dig' is already the old_key of 'b/mine'"), failures);
        assertEquals(java.util.Set.of("b"), load.groups().keySet());
        assertEquals(java.util.List.of(new KeyChange.QuestMoved("gone", "dig", "b", "mine")), load.keyChanges());
    }

    @Test
    void anObjectiveSaysItsFormerKeysInOldKey() throws Exception {
        Files.writeString(project.resolve("quest_groups/daily.yaml"), handWritten("", "")
                .replace("{ key: stone, type: block_break,", "{ key: stone, old_key: [rock, cobble], type: block_break,"));

        QuestConfigLoad load = load();

        assertEquals(java.util.List.of(), load.failures());
        assertEquals(java.util.List.of(), load.keyChanges(), "read when the quest is rebuilt: no row to move");
        var objectives = new com.github.ibanetchep.msquests.core.factory.QuestObjectiveFactory();
        objectives.register(com.github.ibanetchep.msquests.bukkit.quest.objective.blockbreak.BlockBreakObjectiveConfig.class,
                com.github.ibanetchep.msquests.bukkit.quest.objective.blockbreak.BlockBreakObjective.class,
                org.mockito.Mockito.mock(com.github.ibanetchep.msquests.core.quest.objective.QuestObjectiveHandler.class));
        var stone = objectives.createConfig(load.groups().get("daily").quests().getFirst().stages().getFirst().objectives().getFirst());
        assertEquals(java.util.List.of("rock", "cobble"), stone.getFormerKeys());
    }

    @Test
    void refusesAnObjectiveOldKeyThatIsStillAnObjectiveOrClaimedTwice() throws Exception {
        String two = "{ key: stone, type: block_break, material: STONE, amount: 64 }\n"
                + "          - { key: coal, type: block_break, material: COAL_ORE, amount: 8";
        Files.writeString(project.resolve("quest_groups/a.yaml"), handWritten("", "")
                .replace("{ key: stone, type: block_break, material: STONE, amount: 64", two + ", old_key: stone"));
        Files.writeString(project.resolve("quest_groups/b.yaml"), handWritten("", "")
                .replace("{ key: stone, type: block_break, material: STONE, amount: 64 }",
                        "{ key: stone, old_key: rock, type: block_break, material: STONE, amount: 64 }\n"
                                + "          - { key: coal, old_key: rock, type: block_break, material: COAL_ORE, amount: 8 }"));

        String failures = String.join("\n", load().failures());

        assertTrue(failures.contains("objective 'coal': old_key 'stone' is still the key of an objective of this quest"), failures);
        assertTrue(failures.contains("objective 'coal': old_key 'rock' is already the old_key of 'stone'"), failures);
    }

    @Test
    void refusesAGroupOldKeyThatIsStillAGroupOrClaimedTwice() throws Exception {
        Files.writeString(project.resolve("quest_groups/a.yaml"), handWritten("old_key: b\n", ""));
        Files.writeString(project.resolve("quest_groups/b.yaml"), handWritten("old_key: former\n", ""));
        Files.writeString(project.resolve("quest_groups/c.yaml"), handWritten("old_key: former\n", ""));

        QuestConfigLoad load = load();

        String failures = String.join("\n", load.failures());
        assertTrue(failures.contains("quest_groups/a.yaml: old_key: 'b' is still the key of a group"), failures);
        assertTrue(failures.contains("quest_groups/c.yaml: old_key: 'former' is already the old_key of group 'b'"), failures);
        assertEquals(java.util.Set.of("b"), load.groups().keySet());
        assertEquals(java.util.List.of(new KeyChange.Group("former", "b")), load.keyChanges());
    }

    @Test
    void aRejectedDocumentMovesNothing() throws Exception {
        Files.writeString(project.resolve("quest_groups/everyday.yaml"),
                handWritten("old_key: daily\n", "    old_key: dig\n    duration: soon\n"));

        QuestConfigLoad load = load();

        assertEquals(1, load.failures().size());
        assertEquals(java.util.List.of(), load.keyChanges());
    }

    // ------------------------------------------------------------ every project

    private static Path newProject(Path parent, String lang) throws Exception {
        Files.createDirectories(parent.resolve("quest_groups"));
        Files.writeString(parent.resolve("manifest.yaml"), "schema: manifest/v1\nsource_lang: " + lang + "\n");
        return parent;
    }

    @Test
    void readsTheGroupsOfEveryProjectEachInItsOwnLanguage(@TempDir Path other) throws Exception {
        Path guilds = newProject(other, "fr");
        Files.writeString(project.resolve("quest_groups/daily.yaml"), group("G1", "Q1", ""));
        Files.writeString(guilds.resolve("quest_groups/guild_levels.yaml"), group("G2", "Q2", ""));

        QuestConfigLoad load = new QuestGroupDocumentRepository(
                ProjectFiles.directories(java.util.Map.of("quests", project, "guildes", guilds)), DocumentTexts.AS_WRITTEN).loadNow();

        assertEquals(java.util.List.of(), load.failures());
        assertEquals("quests", load.groups().get("daily").sourceProject());
        assertEquals("Daily", load.groups().get("daily").name());
        assertEquals("guildes", load.groups().get("guild_levels").sourceProject());
        assertEquals("Quotidiennes", load.groups().get("guild_levels").name());
    }

    @Test
    void aGroupKeyHeldByTwoProjectsLoadsInNeither(@TempDir Path other) throws Exception {
        Path guilds = newProject(other, "en");
        Files.writeString(project.resolve("quest_groups/daily.yaml"), group("G1", "Q1", ""));
        Files.writeString(guilds.resolve("quest_groups/daily.yaml"), group("G2", "Q2", ""));
        Files.writeString(guilds.resolve("quest_groups/weekly.yaml"), group("G3", "Q3", ""));

        QuestConfigLoad load = new QuestGroupDocumentRepository(
                ProjectFiles.directories(java.util.Map.of("quests", project, "guildes", guilds)), DocumentTexts.AS_WRITTEN).loadNow();

        assertEquals(java.util.Set.of("weekly"), load.groups().keySet());
        assertEquals(1, load.failures().size());
        String failure = load.failures().getFirst();
        assertTrue(failure.contains("guildes/quest_groups/daily.yaml"), failure);
        assertTrue(failure.contains("quests/quest_groups/daily.yaml"), failure);
        assertTrue(failure.contains("unique on the server"), failure);
    }

    @Test
    void aUidIsUniqueAcrossProjects(@TempDir Path other) throws Exception {
        Path guilds = newProject(other, "en");
        Files.writeString(guilds.resolve("quest_groups/a.yaml"), group("G1", "Q1", ""));
        Files.writeString(project.resolve("quest_groups/b.yaml"), group("G1", "Q2", ""));

        QuestConfigLoad load = new QuestGroupDocumentRepository(
                ProjectFiles.directories(java.util.Map.of("quests", project, "guildes", guilds)), DocumentTexts.AS_WRITTEN).loadNow();

        assertEquals(java.util.Set.of("a"), load.groups().keySet());
        assertTrue(load.failures().getFirst().startsWith("quests/quest_groups/b.yaml: uid G1 of b is already used by a"),
                load.failures().toString());
    }

    @Test
    void theFingerprintFollowsTheGroupsOfOtherProjects(@TempDir Path other) throws Exception {
        Path guilds = newProject(other, "en");
        QuestGroupDocumentRepository repository = new QuestGroupDocumentRepository(
                ProjectFiles.directories(java.util.Map.of("quests", project, "guildes", guilds)), DocumentTexts.AS_WRITTEN);
        Files.writeString(project.resolve("quest_groups/daily.yaml"), group("G1", "Q1", ""));
        String before = repository.fingerprint();

        Files.writeString(guilds.resolve("quest_groups/levels.yaml"), group("G2", "Q2", ""));

        assertNotEquals(before, repository.fingerprint());
    }

    @Test
    void aTitleWrittenAsAKeyIsReadFromItsProjectsLangFiles(@TempDir Path other) throws Exception {
        Path guilds = newProject(other, "fr");
        Files.writeString(guilds.resolve("quest_groups/levels.yaml"),
                group("G2", "Q2", "").replace("title: { fr: \"Quotidiennes\", en: \"Daily\" }", "title: \"{i18n:guilds.levels}\""));
        DocumentTexts langFiles = (projectId, value, lang) ->
                projectId.equals("guildes") && lang.equals("fr") && value.equals("{i18n:guilds.levels}") ? "Niveaux" : String.valueOf(value);

        QuestConfigLoad load = new QuestGroupDocumentRepository(
                ProjectFiles.directories(java.util.Map.of("guildes", guilds)), langFiles).loadNow();

        assertEquals(java.util.List.of(), load.failures());
        assertEquals("Niveaux", load.groups().get("levels").name());
    }
}
