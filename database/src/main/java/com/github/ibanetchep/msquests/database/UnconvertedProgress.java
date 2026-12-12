package com.github.ibanetchep.msquests.database;

import org.jdbi.v3.core.Jdbi;

/**
 * Progress saved by a version that read {@code quests/*.yml} and never copied into the
 * {@code artisan_quests_*} tables: starting on it would show every player an empty journal.
 */
public class UnconvertedProgress {

    private final Jdbi jdbi;

    public UnconvertedProgress(Jdbi jdbi) {
        this.jdbi = jdbi;
    }

    public boolean exists() {
        return jdbi.withHandle(handle -> count(handle, "artisan_quests_data_copy") == 0
                && count(handle, "msquests_quest") > 0);
    }

    private static int count(org.jdbi.v3.core.Handle handle, String table) {
        return handle.createQuery("SELECT COUNT(*) FROM " + table).mapTo(Integer.class).one();
    }
}
