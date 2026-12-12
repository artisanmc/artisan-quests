package com.github.ibanetchep.msquests.database;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import java.io.File;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** On H2 only, so it runs without Docker. */
class UnconvertedProgressTest {

    @TempDir
    File tempDir;

    private DbAccess db;

    @BeforeEach
    void setUp() {
        db = new DbAccess();
        db.initPool(new DbCredentials("h2", null, null, null, null, 0, tempDir));
    }

    @Test
    void aNewServerHasNothingLeftBehind() {
        assertFalse(new UnconvertedProgress(db.getJdbi()).exists());
    }

    @Test
    void progressSavedFromTheQuestFilesAndNeverCopiedIsFound() {
        saveProgressOfTheQuestFiles();

        assertTrue(new UnconvertedProgress(db.getJdbi()).exists());
    }

    @Test
    void progressAlreadyCopiedIsNotReportedAgain() {
        saveProgressOfTheQuestFiles();
        db.getJdbi().useHandle(h -> h.execute("INSERT INTO artisan_quests_data_copy (id, summary) VALUES (1, 'done')"));

        assertFalse(new UnconvertedProgress(db.getJdbi()).exists());
    }

    private void saveProgressOfTheQuestFiles() {
        String actor = UUID.randomUUID().toString();
        db.getJdbi().useHandle(h -> {
            h.execute("INSERT INTO msquests_actor (id, actor_type) VALUES (?, 'player')", actor);
            h.execute("INSERT INTO msquests_quest (id, quest_key, quest_group_key, quest_status, actor_id) VALUES (?, 'mine', 'daily', 'IN_PROGRESS', ?)",
                    UUID.randomUUID().toString(), actor);
        });
    }
}
