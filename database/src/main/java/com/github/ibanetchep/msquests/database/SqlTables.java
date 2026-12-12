package com.github.ibanetchep.msquests.database;

/** The tables the repositories shared by every quest write to. */
public final class SqlTables {

    public static final String PROFILE = "artisan_quests_profile";
    public static final String ACTOR = "artisan_quests_actor";
    public static final String ROTATION = "artisan_quests_rotation";
    /** Holds the group key of a rotation; named when it held a uid. */
    public static final String ROTATION_GROUP_COLUMN = "group_uid";

    private SqlTables() {
    }
}
