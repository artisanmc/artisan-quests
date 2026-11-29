package com.github.ibanetchep.msquests.bukkit.artisan;

import com.github.ibanetchep.msquests.bukkit.BukkitQuestsPlugin;
import com.github.ibanetchep.msquests.bukkit.config.ContentSource;
import com.github.ibanetchep.msquests.bukkit.event.BukkitEventDispatcher;
import com.github.ibanetchep.msquests.bukkit.placeholder.QuestPlaceholders;
import com.github.ibanetchep.msquests.bukkit.quest.objective.ContributableObjective;
import com.github.ibanetchep.msquests.bukkit.text.MessageBuilder;
import com.github.ibanetchep.msquests.core.event.CoreEvent;
import com.github.ibanetchep.msquests.core.lang.TranslationKey;
import com.github.ibanetchep.msquests.core.lang.Translator;
import com.github.ibanetchep.msquests.core.quest.actor.ActorQuestGroup;
import com.github.ibanetchep.msquests.core.quest.actor.Quest;
import com.github.ibanetchep.msquests.core.quest.actor.QuestActor;
import com.github.ibanetchep.msquests.core.quest.config.QuestConfig;
import com.github.ibanetchep.msquests.core.quest.config.group.LadderSteps;
import com.github.ibanetchep.msquests.core.quest.config.group.QuestDistributionStrategy;
import com.github.ibanetchep.msquests.core.quest.config.group.QuestGroupConfig;
import com.github.ibanetchep.msquests.core.quest.objective.QuestObjective;
import com.github.ibanetchep.msquests.core.quest.player.PlayerProfile;
import com.github.ibanetchep.msquests.core.quest.result.QuestRotateResult;
import com.github.ibanetchep.msquests.core.quest.result.QuestStartResult;
import com.github.ibanetchep.msquests.core.registry.ActorResolver;
import com.github.ibanetchep.msquests.database.DbAccess;
import com.github.ibanetchep.msquests.bukkit.document.QuestGroupChangeCheck;
import com.github.ibanetchep.msquests.core.impact.ImpactSource;
import com.github.ibanetchep.msquests.database.repository.QuestFiguresSqlSource;
import com.github.ibanetchep.msquests.database.repository.QuestImpactSqlSource;
import net.artisanmc.modules.api.ArtisanAPI;
import net.artisanmc.modules.api.options.OptionEntry;
import net.artisanmc.modules.api.ArtisanModule;
import net.artisanmc.modules.api.action.ActionDeclaration;
import net.artisanmc.modules.api.command.CommandDeclaration;
import net.artisanmc.modules.api.datasource.DataReloadEvent;
import net.artisanmc.modules.api.datasource.DataSourceDeclaration;
import net.artisanmc.modules.api.datasource.DataSourceField;
import net.artisanmc.modules.api.model.ModelFieldType;
import net.artisanmc.modules.api.datasource.PlayerRequiredException;
import net.artisanmc.modules.api.datasource.Stability;
import net.artisanmc.modules.api.document.DocumentKindDeclaration;
import net.artisanmc.modules.api.editor.EditorBundleDeclaration;
import net.artisanmc.modules.api.gameevent.GameEventDeclaration;
import net.artisanmc.modules.api.playercommand.PlayerCommandDeclaration;
import net.artisanmc.modules.api.template.TemplateDeclaration;
import org.bukkit.Bukkit;
import org.bukkit.entity.Player;
import org.jetbrains.annotations.Nullable;

import java.io.File;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.OptionalInt;
import java.util.Map;
import java.util.UUID;
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.logging.Level;

/**
 * MSQuests inside Artisan:
 * <ul>
 *   <li>an example template, {@code daily} ({@link #TEMPLATE}): quests any project can copy from
 *       the editor, seeded once into the module's folder {@code quests} ({@link EditorProject});</li>
 *   <li>the {@code quest_group} Document kind ({@code quest_groups/}, {@code quest_group/v1}): one
 *       Document per group, which the quests load from with {@code content_source: artisan}
 *       ({@code /msquests migrate} converts {@code quests/*.yml} into them);</li>
 *   <li>its editor view, {@code artisan-editor/ui.js} built from {@code editor/}, which the Artisan
 *       editor loads for the {@code quest_group} kind;</li>
 *   <li>the {@code quests:*} actions ({@link QuestActions});</li>
 *   <li>the {@code %quests_*%} placeholders ({@code QuestPlaceholders}), also given to
 *       PlaceholderAPI when it is installed;</li>
 *   <li>the quests' statistics ({@link QuestStats}): events and the figures of the editor's Quests tab;</li>
 *   <li>three data sources and the two commands menu buttons used before the actions existed.</li>
 * </ul>
 *
 * <p>Every fetcher serves from the in-memory registries only: they run on the main thread
 * at menu render time, so no repository call is allowed here.
 *
 * <h2>Parameters</h2>
 * <ul>
 *   <li>{@code player} — target a player other than the viewer (by name, must be online).
 *       Absent → the viewer.</li>
 *   <li>{@code actor} — which actor's quests to read: {@code player} (default),
 *       {@code global}, or any other registered actor type.</li>
 *   <li>{@code group} — restrict to one quest group ({@code quests:quests} and
 *       {@code quests:active}).</li>
 * </ul>
 */
public final class MsQuestsArtisanModule implements ArtisanModule {

    static final String GROUPS = "quests:groups";
    static final String QUESTS = "quests:quests";
    static final String ACTIVE = "quests:active";
    static final String NPC = "quests:npc";
    /** Who may play a group, as the editor's group settings offer it: the registered actor types. */
    static final String ACTOR_TYPES = "quests:actor_types";

    /**
     * The name a source had under the legacy prefix, kept as its alias so a menu written with
     * {@code msquests:*} still reads it. The alias is to be removed with the prefix.
     */
    static String legacy(String ref) {
        return "msquests:" + ref.substring(ref.indexOf(':') + 1);
    }

    static final String GROUP_DIR = "quest_groups";
    static final String GROUP_SCHEMA = "quest_group/v1";

    /** Built by {@code editor/} ({@code npm run build}); the SDK version its build prints. */
    static final String EDITOR_BUNDLE = "artisan-editor/ui.js";
    static final String EDITOR_SDK = "1.25.0";

    /** The example quests: raise {@link #TEMPLATE_VERSION} whenever its files change. */
    static final String TEMPLATE = "daily";
    static final int TEMPLATE_VERSION = 1;
    static final String TEMPLATE_ROOT = "artisan-templates/daily";
    static final List<String> TEMPLATE_FILES = List.of("quest_groups/example_daily.yaml");

    /**
     * The module's own menus, kept by Artisan in its folder ({@code TemplateDeclaration.system()}):
     * untouched they follow each version, edited they stay the admin's. Raise
     * {@link #SYSTEM_VERSION} whenever one of the files changes.
     */
    static final String SYSTEM_TEMPLATE = "quests_files";
    static final int SYSTEM_VERSION = 1;
    static final String SYSTEM_ROOT = "artisan-templates/system";
    static final List<String> SYSTEM_FILES = List.of("menus/journal.yaml");

    /** {@code /quests}: what the command file's {@code module_command} names; never changes. */
    static final String JOURNAL_COMMAND = "msquests:journal";
    /** Granted to everyone ({@code plugin.yml}): reading one's own quests is not an admin matter. */
    static final String JOURNAL_PERMISSION = "artisanquests.journal";
    /** The system menu {@code /quests} opens, in the module's folder. */
    static final String JOURNAL_MENU = EditorProject.PROJECT_ID + ":journal";

    private final BukkitQuestsPlugin plugin;
    private final ActorResolver actors;
    private @Nullable ArtisanAPI api;

    public MsQuestsArtisanModule(BukkitQuestsPlugin plugin) {
        this.plugin = plugin;
        this.actors = new ActorResolver(plugin.getQuestActorRegistry());
    }

    /** The module's id: the namespace of its variables ({@code var.msquests.tracking}). */
    static final String MODULE_ID = "msquests";

    @Override
    public String getId() {
        return MODULE_ID;
    }

    @Override
    public String getSchemaVersion() {
        return "msquests/v1";
    }

    /**
     * The actor types as an option list: the editor offers {@code guild} once MSGuilds registered
     * it, without asking this server. A type registered later reports the list again.
     */
    private void registerActorTypes(ArtisanAPI api) {
        var types = plugin.getActorTypeRegistry();
        api.getOptionLists().declare(ACTOR_TYPES,
                () -> types.orderedKeys().stream().map(OptionEntry::new).toList());
        types.onChange(api.getOptionLists()::changed);
    }

    @Override
    public void onEnable(ArtisanAPI api) {
        this.api = api;

        api.getDocumentKinds().register(groupKind(api));
        DocumentKindDeclaration questHuds = new DocumentKindDeclaration(
                QuestHud.KIND, QuestHud.DIR, List.of(QuestHud.SCHEMA), null).withPackImages(new QuestHudPackImages());
        // Artisan 1.15.0 draws a quest_hud as one of its own HUDs (ADR `server-huds` §6).
        if (api.isCompatibleWith(SERVER_HUD_API)) questHuds = ServerHuds.withReader(questHuds, this::wantedHud);
        api.getDocumentKinds().register(questHuds);
        new TrackedQuestVariables(plugin.getPlayerProfileRegistry()).declare(api.getVariables());
        registerFolder(api);
        registerTemplate(api);
        registerJournal(api);
        registerEditorBundle(api);

        QuestActions actions = new QuestActions(plugin);
        for (ActionDeclaration declaration : actions.declarations()) {
            api.getActionRegistry().register(declaration);
        }

        registerPlaceholders(api);
        registerGameEvents(api);
        registerActorTypes(api);
        registerImports(api);
        registerTrackingHud(api);

        // STATIC: the key-set is the loaded configuration, enumerable without a player,
        // so a menu can place "the daily group" on a specific slot. Only the per-actor
        // field values vary at render time.
        api.getDataSources().register(new DataSourceDeclaration(
                GROUPS,
                (player, params) -> groupRows(player, params),
                List.of(
                        new DataSourceField("key", ModelFieldType.string(), "Group key"),
                        new DataSourceField("name", ModelFieldType.string(), null),
                        new DataSourceField("description", ModelFieldType.string(), null),
                        new DataSourceField("actor_type", ModelFieldType.string(), "PLAYER / GLOBAL / …"),
                        new DataSourceField("max_active", ModelFieldType.integer(), null),
                        new DataSourceField("max_per_period", ModelFieldType.integer(), null),
                        new DataSourceField("rotatable", ModelFieldType.bool(), null),
                        new DataSourceField("period_end", ModelFieldType.integer(),
                                "End of the current period, epoch millis — render with {period_end.until()}"),
                        new DataSourceField("active_count", ModelFieldType.integer(), "Quests in progress for the actor"),
                        new DataSourceField("completed_count", ModelFieldType.integer(), null),
                        new DataSourceField("can_rotate", ModelFieldType.bool(), null),
                        new DataSourceField("quests", ModelFieldType.list(ModelFieldType.string()), "Nested quests:quests rows")),
                Stability.STATIC,
                "key").withAliases(legacy(GROUPS)));

        api.getDataSources().register(new DataSourceDeclaration(
                QUESTS,
                (player, params) -> questRows(player, params),
                List.of(
                        new DataSourceField("id", ModelFieldType.string(), "group:key — unique across groups"),
                        new DataSourceField("group", ModelFieldType.string(), null),
                        new DataSourceField("key", ModelFieldType.string(), null),
                        new DataSourceField("name", ModelFieldType.string(), null),
                        new DataSourceField("description", ModelFieldType.string(), null),
                        new DataSourceField("duration", ModelFieldType.integer(), "Seconds"),
                        new DataSourceField("tier", ModelFieldType.string(), null),
                        new DataSourceField("tier_name", ModelFieldType.string(), null),
                        new DataSourceField("assigned", ModelFieldType.bool(),
                                "Handed to the actor for the current period — filter on it "
                                        + "to show only the player's quests"),
                        new DataSourceField("status_key", ModelFieldType.string(),
                                "Current attempt: NOT_STARTED / IN_PROGRESS / COMPLETED / FAILED"),
                        new DataSourceField("status", ModelFieldType.string(), "Translated status"),
                        new DataSourceField("can_start", ModelFieldType.bool(),
                                "May the actor start it right now"),
                        new DataSourceField("start_blocker", ModelFieldType.string(),
                                "Empty when can_start, else the QuestStartResult reason "
                                        + "(MAX_ACTIVE_REACHED, CONDITIONS_NOT_MET, …)"),
                        new DataSourceField("start_blocker_label", ModelFieldType.string(), "Translated reason"),
                        new DataSourceField("objective_name", ModelFieldType.string(), "Current objective"),
                        new DataSourceField("objective_progress", ModelFieldType.integer(), "Raw — the menu formats it"),
                        new DataSourceField("objective_target", ModelFieldType.integer(), null),
                        new DataSourceField("progress_ratio", ModelFieldType.number(), "0..1"),
                        new DataSourceField("stages", ModelFieldType.list(ModelFieldType.string()),
                                "Configured tree: key, name, flow, index, completed, active, "
                                        + "progress_ratio, objectives[] — player progress laid over it")),
                Stability.STATIC,
                "id").withAliases(legacy(QUESTS)));

        // DYNAMIC: runtime instances, per actor and per period — pagination only.
        api.getDataSources().register(new DataSourceDeclaration(
                ACTIVE,
                (player, params) -> activeRows(player, params),
                List.of(
                        new DataSourceField("id", ModelFieldType.string(), "Quest instance UUID"),
                        new DataSourceField("quest_key", ModelFieldType.string(), null),
                        new DataSourceField("group", ModelFieldType.string(), null),
                        new DataSourceField("name", ModelFieldType.string(), null),
                        new DataSourceField("description", ModelFieldType.string(), null),
                        new DataSourceField("assigned", ModelFieldType.bool(),
                                "Handed to the actor for the current period — filter on it "
                                        + "to show only the player's quests"),
                        new DataSourceField("status_key", ModelFieldType.string(), null),
                        new DataSourceField("status", ModelFieldType.string(), null),
                        new DataSourceField("tracked", ModelFieldType.bool(), "Is the viewer's tracked quest"),
                        new DataSourceField("stage_index", ModelFieldType.integer(), null),
                        new DataSourceField("stage_count", ModelFieldType.integer(), null),
                        new DataSourceField("stage_name", ModelFieldType.string(), null),
                        new DataSourceField("stage_flow", ModelFieldType.string(), "PARALLEL / SEQUENTIAL"),
                        new DataSourceField("progress_ratio", ModelFieldType.number(), "0..1"),
                        new DataSourceField("objective_name", ModelFieldType.string(), "Current objective"),
                        new DataSourceField("objective_progress", ModelFieldType.integer(), null),
                        new DataSourceField("objective_target", ModelFieldType.integer(), null),
                        new DataSourceField("objectives", ModelFieldType.list(ModelFieldType.string()), "Flattened across stages"),
                        new DataSourceField("stages", ModelFieldType.list(ModelFieldType.string()), "Same tree as quests:quests"),
                        new DataSourceField("expires_at", ModelFieldType.integer(), "Epoch millis, or 0")),
                Stability.DYNAMIC,
                null).withAliases(legacy(ACTIVE)));

        // DYNAMIC: what the quests expect from NPCs for one player, read by an NPC module.
        QuestNpcs npcs = new QuestNpcs(plugin);
        api.getDataSources().register(new DataSourceDeclaration(
                NPC,
                (player, params) -> npcRows(npcs, player, params),
                List.of(
                        new DataSourceField("id", ModelFieldType.string(), "group:quest[:objective]"),
                        new DataSourceField("kind", ModelFieldType.string(),
                                "objective (in progress, bound to the NPC) / offer (a quest the NPC gives, startable now)"),
                        new DataSourceField("npc", ModelFieldType.string(), "NPC id, as the quest names it"),
                        new DataSourceField("group", ModelFieldType.string(), null),
                        new DataSourceField("quest", ModelFieldType.string(), "Quest key"),
                        new DataSourceField("quest_name", ModelFieldType.string(), null),
                        new DataSourceField("objective", ModelFieldType.string(), "Objective key, empty for an offer"),
                        new DataSourceField("objective_type", ModelFieldType.string(), "talk_npc / deliver_item"),
                        new DataSourceField("objective_name", ModelFieldType.string(), null),
                        new DataSourceField("ready", ModelFieldType.bool(),
                                "False while a delivery's items are not all carried"),
                        new DataSourceField("conversation", ModelFieldType.string(),
                                "Conversation to play: the objective's or giver's, `missing` when not ready, or empty"),
                        new DataSourceField("line", ModelFieldType.string(),
                                "What the NPC says when no conversation is named: a text or {lang: text} (`missing_line` when not ready), or empty"),
                        new DataSourceField("progress", ModelFieldType.integer(), null),
                        new DataSourceField("target", ModelFieldType.integer(), null)),
                Stability.DYNAMIC,
                null).withAliases(legacy(NPC)));

        api.getCommands().register(new CommandDeclaration("msquests:track",
                (player, args) -> track(player, argv(args))));
        api.getCommands().register(new CommandDeclaration("msquests:rotate",
                (player, args) -> rotate(player, argv(args))));
        api.getCommands().register(new CommandDeclaration("msquests:contribute",
                (player, args) -> contribute(player, argv(args))));
    }

    /**
     * {@code plugins/Artisan/modules/quests/}, the module's own folder: the editor lists it under
     * the installed module, not among the admin's own. Before the template, which seeds it. The
     * ordinary project {@code quests} of earlier versions is that folder already; a former
     * {@code plugins/MSQuests/editor/} holding quest groups moves there once.
     */
    private void registerFolder(ArtisanAPI api) {
        ArtisanIntegration integration = plugin.getArtisanIntegration();
        File legacy = EditorProject.legacyToMove(plugin.getDataFolder(), integration.questsProject());
        integration.useQuestsFolder(api.getProjectRoots().moduleFolder(EditorProject.PROJECT_ID, getId(), legacy));
    }

    /**
     * The example quests, offered to every project in the editor and copied once into a new
     * project {@code quests} on the first start. A failure leaves the quests running without it.
     */
    private void registerTemplate(ArtisanAPI api) {
        boolean french = "fr".equals(EditorProject.defaultLang(plugin.getGlobalConfig().language()));
        try {
            api.getTemplates().register(TemplateDeclaration
                    .fromResources(getClass().getClassLoader(), TEMPLATE_ROOT, TEMPLATE, TEMPLATE_VERSION, TEMPLATE_FILES)
                    .title(french ? "Quêtes journalières" : "Daily quests")
                    .seed(EditorProject.PROJECT_ID)
                    .build());
        } catch (IllegalArgumentException | IllegalStateException e) {
            plugin.getLogger().log(Level.WARNING, "The example quests are not available", e);
        }
    }

    /**
     * The quest journal: a menu of the quests in progress, shipped as a system file the admin
     * edits in the editor, and {@code /quests}, which opens it. Artisan writes the command as
     * {@code commands/quests.yml} of the module's folder: its name, aliases and permission are
     * changed there. A failure leaves the quests running without the journal.
     */
    private void registerJournal(ArtisanAPI api) {
        try {
            api.getTemplates().register(TemplateDeclaration
                    .fromResources(getClass().getClassLoader(), SYSTEM_ROOT, SYSTEM_TEMPLATE, SYSTEM_VERSION, SYSTEM_FILES)
                    .title("Quests")
                    .system()
                    .build());
            api.getPlayerCommands().register(journalCommand());
        } catch (IllegalArgumentException | IllegalStateException e) {
            plugin.getLogger().log(Level.WARNING, "The quest journal is not available", e);
        }
    }

    static PlayerCommandDeclaration journalCommand() {
        return PlayerCommandDeclaration.builder(JOURNAL_COMMAND)
                .name("quests")
                .permission(JOURNAL_PERMISSION)
                .description(Map.of(
                        "en", "Your quests in progress",
                        "fr", "Tes quêtes en cours"))
                .opensMenu(JOURNAL_MENU)
                .build();
    }

    /** Hands the editor view to Artisan, which serves it to the editor. */
    private void registerEditorBundle(ArtisanAPI api) {
        try {
            api.getEditorBundles().register(
                    EditorBundleDeclaration.fromResource(getClass().getClassLoader(), EDITOR_BUNDLE, EDITOR_SDK));
        } catch (IllegalArgumentException | IllegalStateException e) {
            plugin.getLogger().log(Level.WARNING, "The quest editor view is not available", e);
        }
    }

    /** Declares the quests' Game events ({@link QuestGameEvents}) and starts firing them. */
    private void registerGameEvents(ArtisanAPI api) {
        if (!(plugin.getEventDispatcher() instanceof BukkitEventDispatcher dispatcher)) return;
        try {
            for (GameEventDeclaration declaration : QuestGameEvents.declarations()) {
                api.getGameEvents().register(declaration);
            }
        } catch (IllegalStateException e) {
            plugin.getLogger().warning("The quests' Game events are not available: " + e.getMessage());
            return;
        }
        dispatcher.setObserver(observer(new QuestGameEvents(
                api.getGameEvents(),
                api.getScheduler().forPlugin(plugin),
                Bukkit::getPlayer,
                Bukkit::isPrimaryThread,
                plugin::runSync), questStats(api)));
    }

    /** {@code first} then {@code second}, when there is one. */
    private static Consumer<CoreEvent> observer(Consumer<CoreEvent> first, @Nullable Consumer<CoreEvent> second) {
        return second == null ? first : first.andThen(second);
    }

    /**
     * The quests' statistics ({@link QuestStats}): their events, and with the quest_group Documents
     * the figures of the editor's Quests tab. Null when Artisan refuses the events.
     */
    private @Nullable QuestStats questStats(ArtisanAPI api) {
        // Declared even while statistics are off: Artisan drops the records, and an admin who
        // turns them on with a reload gets the quests' without restarting.
        QuestStats questStats = new QuestStats(api.getStats(), System::currentTimeMillis);
        if (!questStats.declare()) {
            plugin.getLogger().warning("The quests' statistics are not available: Artisan refused their events.");
            return null;
        }
        DbAccess db = plugin.getDbAccess();
        if (plugin.getContentSource() == ContentSource.ARTISAN && db != null) {
            questStats.declareQueries(plugin.getQuestConfigRegistry(), new QuestFiguresSqlSource(db));
        }
        return questStats;
    }

    private void registerPlaceholders(ArtisanAPI api) {
        QuestPlaceholders placeholders = plugin.getQuestPlaceholders();
        try {
            api.getPlaceholders().register(QuestPlaceholders.NAMESPACE,
                    (player, key) -> placeholders.resolve(player != null ? player.getUniqueId() : null, key), true);
        } catch (IllegalStateException | IllegalArgumentException e) {
            plugin.getLogger().warning("The %" + QuestPlaceholders.NAMESPACE + "_*% placeholders are not available: "
                    + e.getMessage());
        }
    }

    /** Artisan API whose Deploy review asks a kind what a changed file does ({@code DocumentChangeCheck}). */
    static final String CHANGE_CHECK_API = "1.9.0";

    /**
     * The {@code quest_group} kind. On an Artisan that has the Deploy review's change check, a
     * changed group says what it does to the quests in progress; an older one publishes as before.
     */
    private DocumentKindDeclaration groupKind(ArtisanAPI api) {
        DocumentKindDeclaration kind = new DocumentKindDeclaration(
                QuestActions.GROUP_KIND, GROUP_DIR, List.of(GROUP_SCHEMA), null);
        if (!api.isCompatibleWith(CHANGE_CHECK_API)) return kind;
        try {
            DbAccess db = plugin.getDbAccess();
            // Without the artisan_quests_* tables there is nothing to count: the reader's refusals only.
            ImpactSource source = plugin.getContentSource() == ContentSource.ARTISAN && db != null
                    ? new QuestImpactSqlSource(db) : ImpactSource.EMPTY;
            return QuestGroupDeployCheck.on(kind, new QuestGroupChangeCheck(source));
        } catch (RuntimeException | LinkageError e) {
            plugin.getLogger().warning("The Deploy review will not say what a quest change does to players: " + e);
            return kind;
        }
    }

    /** Artisan API this module's import of BeautyQuests needs ({@code api.getImports()}). */
    static final String IMPORTS_API = "1.7.0";

    /**
     * {@code /artisan import msquests:beautyquests} (Artisan ADR {@code data-imports}), on an Artisan
     * that has imports; an older one simply has no such source.
     */
    private void registerImports(ArtisanAPI api) {
        if (!api.isCompatibleWith(IMPORTS_API)) return;
        try {
            api.getImports().register(
                    com.github.ibanetchep.msquests.bukkit.importing.BeautyQuestsImporter.declaration(plugin, api));
        } catch (RuntimeException e) {
            plugin.getLogger().warning("Could not register the BeautyQuests import: " + e.getMessage());
        }
    }

    @Override
    public void onDisable() {
        if (plugin.getEventDispatcher() instanceof BukkitEventDispatcher dispatcher) {
            dispatcher.setObserver(null);
        }
        if (api != null) {
            api.getPlaceholders().unregister(QuestPlaceholders.NAMESPACE);
        }
        plugin.getActorTypeRegistry().onChange(null);
        this.api = null;
    }

    /**
     * Fires when Artisan reloads its projects (a publish, {@code /artisan reload}). With
     * {@code content_source: artisan} the quests are read from this module's
     * {@code quest_group} Documents, and reload when those changed; otherwise nothing to do.
     */
    @Override
    public void onReload() {
        plugin.onArtisanProjectsReloaded();
        if (api != null && hudInUse) {
            hud = loadHud(api);
            plugin.getTrackingBossBarService().refreshAll();
        }
    }

    /** Artisan API whose overlay has the boss bar slot ({@code OverlayApi.Slot.BOSS_BAR}). */
    static final String BOSS_BAR_HUD_API = "1.13.0";

    /** Artisan API that reads a {@code quest_hud} as one of its server HUDs ({@code withHudReader}). */
    static final String SERVER_HUD_API = "1.15.0";

    /** The file {@code tracking.bossbar.hud} names while the boss bar is on, for {@link QuestHudReader}; else null. */
    private @Nullable QuestHudReader.Wanted wantedHud() {
        var config = plugin.getGlobalConfig().trackingBossBar();
        String ref = config.hud();
        if (!config.enabled() || ref.isEmpty()) return null;
        int colon = ref.indexOf(':');
        return colon < 0 ? new QuestHudReader.Wanted(null, ref) : new QuestHudReader.Wanted(ref.substring(0, colon), ref.substring(colon + 1));
    }

    /** The tracked quest's HUD when {@code tracking.bossbar.hud} names one and Artisan can draw it. */
    private @Nullable ArtisanTrackingHud trackingHud;
    /** Whether a tracked quest HUD is in use, drawn by this module or by Artisan. */
    private volatile boolean hudInUse;
    /** The {@code quest_hud} in use, read again at each reload; null when none is found. */
    private volatile @Nullable QuestHud hud;
    /** The images already reported missing from the pack, so that each is told once. */
    private final java.util.Set<String> reportedMissing = java.util.concurrent.ConcurrentHashMap.newKeySet();

    /**
     * The tracked quest drawn in Artisan's boss bar slot instead of the bar, for the players who have
     * the pack ({@code tracking.bossbar.hud}). On an older Artisan, every player keeps the bar.
     */
    private void registerTrackingHud(ArtisanAPI api) {
        String ref = plugin.getGlobalConfig().trackingBossBar().hud();
        if (ref.isEmpty()) return;
        if (!api.isCompatibleWith(BOSS_BAR_HUD_API)) {
            plugin.getLogger().warning("tracking.bossbar.hud needs Artisan API " + BOSS_BAR_HUD_API
                    + "+ (installed: " + api.getApiVersion() + "): the tracked quest stays in the boss bar.");
            return;
        }
        hud = loadHud(api);
        hudInUse = true;
        if (api.isCompatibleWith(SERVER_HUD_API)) {
            // Artisan draws it (its `huds` module, the file read by QuestHudReader or a `huds/` file
            // of that id); this module only says when the tracked quest moved, and keeps the bar for
            // a player without the pack.
            plugin.getTrackingBossBarService().setHud(new ServerHudTracking(
                    api.getOverlay(), api.getVariables(), () -> hud != null));
            return;
        }
        trackingHud = new ArtisanTrackingHud(api.getOverlay(), () -> hud, missing -> {
            for (String asset : missing) {
                if (reportedMissing.add(asset)) {
                    plugin.getLogger().warning("The quest HUD's image '" + asset + "' is not in the resource pack yet"
                            + " (deploy from the editor to rebuild it): the boss bar is shown meanwhile.");
                }
            }
        });
        plugin.getTrackingBossBarService().setHud(trackingHud);
    }

    /** The {@code quest_hud} named by {@code tracking.bossbar.hud}, its problems logged; null when absent. */
    private @Nullable QuestHud loadHud(ArtisanAPI api) {
        String ref = plugin.getGlobalConfig().trackingBossBar().hud();
        int colon = ref.indexOf(':');
        String wantedProject = colon < 0 ? null : ref.substring(0, colon);
        String wantedId = colon < 0 ? ref : ref.substring(colon + 1);
        var content = api.getProject();
        for (String project : content.projectIds().stream().sorted().toList()) {
            if (wantedProject != null && !wantedProject.equals(project)) continue;
            // On Artisan 1.15.0+, the HUD may also be a `huds/` file of that id (the same, saved again).
            List<Map<String, Object>> documents = new ArrayList<>(content.documents(project, QuestHud.KIND));
            if (api.isCompatibleWith(SERVER_HUD_API)) documents.addAll(content.documents(project, "hud"));
            for (Map<String, Object> document : documents) {
                if (!wantedId.equals(String.valueOf(document.get("id")))) continue;
                QuestHud read = QuestHud.read(document);
                for (var problem : read.problems()) {
                    plugin.getLogger().warning("Quest HUD " + project + ":" + wantedId + ", " + problem.path()
                            + ": " + problem.code() + (problem.detail().isEmpty() ? "" : " (" + problem.detail() + ")")
                            + ": that layer is left out.");
                }
                reportedMissing.clear();
                return read;
            }
        }
        plugin.getLogger().warning("tracking.bossbar.hud: no quest_hud '" + ref + "' in the Artisan projects"
                + " (quest_huds/" + wantedId + ".yaml): the tracked quest stays in the boss bar.");
        return null;
    }

    /** Tells Artisan menus to re-fetch — call after a quest config reload. */
    public void signalDataReload() {
        if (api == null) return;
        api.getEvents().publish(new DataReloadEvent(GROUPS));
        api.getEvents().publish(new DataReloadEvent(QUESTS));
        api.getEvents().publish(new DataReloadEvent(ACTIVE));
        api.getEvents().publish(new DataReloadEvent(NPC));
    }

    // --------------------------------------------------------------- fetchers

    private List<Map<String, Object>> groupRows(@Nullable Player player, Map<String, ?> params) {
        QuestActor actor = resolveActor(player, params);
        Translator translator = plugin.getTranslator();
        List<Map<String, Object>> rows = new ArrayList<>();
        for (QuestGroupConfig group : orderedGroups()) {
            rows.add(QuestRows.groupRow(
                    group, actorGroupOf(actor, group), startCheck(actor, group, player), translator));
        }
        return rows;
    }

    private List<Map<String, Object>> questRows(@Nullable Player player, Map<String, ?> params) {
        QuestActor actor = resolveActor(player, params);
        Translator translator = plugin.getTranslator();
        String groupFilter = string(params.get("group"));
        List<Map<String, Object>> rows = new ArrayList<>();
        for (QuestGroupConfig group : orderedGroups()) {
            if (groupFilter != null && !groupFilter.equals(group.getKey())) continue;
            ActorQuestGroup actorGroup = actorGroupOf(actor, group);
            Function<QuestConfig, QuestStartResult> startCheck = startCheck(actor, group, player);
            OptionalInt current = ladderIndex(group, actor, player);
            int index = 0;
            for (QuestConfig config : group.getOrderedQuests()) {
                LadderSteps.State ladder = current.isPresent() ? LadderSteps.state(index, current.getAsInt()) : null;
                rows.add(QuestRows.questRow(group, config, actorGroup, startCheck, ladder, translator));
                index++;
            }
        }
        return rows;
    }

    /**
     * The current step of a ladder group for the actor, the group put in step first: a menu opened
     * right after a level changed shows the new quest, already started. The viewer is who the
     * steps' conditions are read for. Empty elsewhere, and in an editor preview (no viewer).
     */
    private OptionalInt ladderIndex(QuestGroupConfig group, @Nullable QuestActor actor, @Nullable Player viewer) {
        if (actor == null || viewer == null || group.getDistributionStrategy() != QuestDistributionStrategy.SEQUENTIAL) {
            return OptionalInt.empty();
        }
        if (!group.getActorType().equalsIgnoreCase(actor.getActorType())) return OptionalInt.empty();
        plugin.getQuestLifecycleService().syncLadder(actor, group, viewer.getUniqueId());
        return plugin.getQuestLifecycleService().ladderIndex(actor, group, viewer.getUniqueId());
    }

    /**
     * Curries {@code canStartQuest} on the resolved actor, so each row can say whether the
     * player may start it and what blocks it otherwise. Null without an actor: startability
     * is a property of a player facing a quest, not of the quest.
     *
     * <p>The player profile is what carries the quest conditions, so it must be the profile
     * of whoever the rows describe — {@code null} simply skips condition evaluation.
     */
    private @Nullable Function<QuestConfig, QuestStartResult> startCheck(@Nullable QuestActor actor,
                                                                         QuestGroupConfig group,
                                                                         @Nullable Player player) {
        if (actor == null) return null;
        QuestDistributionStrategy strategy = group.getDistributionStrategy();
        PlayerProfile profile = player != null
                ? plugin.getPlayerProfileRegistry().getPlayerProfile(player.getUniqueId())
                : null;
        return config -> plugin.getQuestDistributionService()
                .canStartQuest(actor, config, strategy, profile);
    }

    private List<Map<String, Object>> activeRows(@Nullable Player player, Map<String, ?> params) {
        // The `player` param names a target, so an editor preview (no viewer) is
        // perfectly able to read this source — it just has to say whom. Throwing on
        // a null VIEWER alone would make the source un-previewable for good.
        UUID targetId = targetId(player, params);
        QuestActor actor = actors.resolve(targetId, string(params.get("actor")));
        if (actor == null) {
            throw new PlayerRequiredException(string(params.get("player")) != null
                    // Named but unresolved: online-only, and worth saying so rather
                    // than returning an empty list the caller has to interpret.
                    ? "player '" + string(params.get("player")) + "' is not online"
                    : "quests:active needs a player — pass the `player` parameter to preview it");
        }

        String groupFilter = string(params.get("group"));
        PlayerProfile profile = targetId != null
                ? plugin.getPlayerProfileRegistry().getPlayerProfile(targetId)
                : null;
        UUID tracked = profile != null ? profile.getTrackedQuestId() : null;
        Translator translator = plugin.getTranslator();

        return actor.getQuests().values().stream()
                .filter(Quest::isActive)
                .filter(quest -> groupFilter == null
                        || (quest.getQuestGroup() != null && groupFilter.equals(quest.getQuestGroup().getKey())))
                .sorted(Comparator.comparing(Quest::getCreatedAt, Comparator.nullsLast(Comparator.naturalOrder()))
                        .thenComparing(quest -> quest.getId().toString()))
                .map(quest -> QuestRows.activeRow(quest, tracked, translator))
                .toList();
    }

    /** Params: {@code npc} (one NPC, else all of them) and {@code player} (else the viewer). */
    private List<Map<String, Object>> npcRows(QuestNpcs npcs, @Nullable Player player, Map<String, ?> params) {
        UUID targetId = targetId(player, params);
        if (targetId == null) {
            throw new PlayerRequiredException(NPC + " needs a player — pass the `player` parameter to preview it");
        }
        return npcs.rows(targetId, Bukkit.getPlayer(targetId), string(params.get("npc")));
    }

    // --------------------------------------------------------------- commands

    private void track(Player player, List<String> argv) {
        if (argv.isEmpty()) return;
        Quest quest = findQuest(player, argv.get(0));
        if (quest == null) return;

        PlayerProfile profile = plugin.getPlayerProfileRegistry().getPlayerProfile(player.getUniqueId());
        if (profile == null) return;

        boolean untrack = quest.getId().equals(profile.getTrackedQuestId());
        profile.setTrackedQuestId(untrack ? null : quest.getId());
        plugin.getPlayerProfileService().saveProfile(profile);

        if (plugin.getTrackingBossBarService().isEnabled()) {
            if (untrack) plugin.getTrackingBossBarService().hideBossBar(player);
            else plugin.getTrackingBossBarService().showBossBar(player);
        }

        (untrack
                ? MessageBuilder.translatable(TranslationKey.QUEST_COMMAND_UNTRACKED)
                : MessageBuilder.translatable(TranslationKey.QUEST_COMMAND_TRACKED).applyPlaceholderResolver(quest))
                .send(player);
    }

    private void rotate(Player player, List<String> argv) {
        if (argv.isEmpty()) return;
        Quest quest = findQuest(player, argv.get(0));
        if (quest == null) return;

        QuestActor actor = quest.getActor();
        if (actor == null) return;

        QuestRotateResult result = plugin.getQuestLifecycleService().rotateQuest(actor, quest);
        MessageBuilder.translatable(result).send(player);
    }

    /**
     * Hands over to every in-progress {@link ContributableObjective} of the quest whatever the
     * player can give — items from the inventory, money from a bank — and reports each one.
     */
    private void contribute(Player player, List<String> argv) {
        if (argv.isEmpty()) return;
        Quest quest = findQuest(player, argv.get(0));
        if (quest == null) return;

        PlayerProfile profile = plugin.getPlayerProfileRegistry().getPlayerProfile(player.getUniqueId());
        for (QuestObjective objective : quest.getActiveObjectives()) {
            if (!(objective instanceof ContributableObjective contributable) || objective.isCompleted()) continue;

            ContributableObjective.Contribution[] contribution = new ContributableObjective.Contribution[1];
            boolean allowed = plugin.getQuestProgressService().contributeNow(objective, () -> {
                contribution[0] = contributable.contribute(player);
                return contribution[0].amount();
            }, profile);
            if (!allowed) continue; // refused by another plugin: nothing was taken, nothing to report

            MessageBuilder message = MessageBuilder.translatable(contribution[0].messageKey());
            contribution[0].placeholders().forEach(message::placeholder);
            message.send(player);
        }
    }

    /**
     * Accepts either an instance id (the {@code id} of an {@code quests:active} row) or a
     * {@code group:key} config ref (the {@code id} of an {@code quests:quests} row), and
     * looks it up across every actor the player belongs to — so a guild quest resolves the
     * same way a personal one does.
     */
    private @Nullable Quest findQuest(Player player, String ref) {
        UUID playerId = player.getUniqueId();
        List<Quest> candidates = plugin.getQuestActorRegistry().getActors().values().stream()
                .filter(actor -> actor.isMember(playerId))
                .flatMap(actor -> actor.getQuests().values().stream())
                .filter(Quest::isActive)
                .toList();

        for (Quest quest : candidates) {
            if (quest.getId().toString().equalsIgnoreCase(ref)) return quest;
        }
        int separator = ref.indexOf(':');
        String group = separator > 0 ? ref.substring(0, separator) : null;
        String key = separator > 0 ? ref.substring(separator + 1) : ref;
        for (Quest quest : candidates) {
            QuestGroupConfig questGroup = quest.getQuestGroup();
            boolean groupMatches = group == null || (questGroup != null && group.equals(questGroup.getKey()));
            if (groupMatches && key.equals(quest.getQuestConfig().getKey())) return quest;
        }
        return null;
    }

    // ---------------------------------------------------------------- helpers

    private List<QuestGroupConfig> orderedGroups() {
        return plugin.getQuestConfigRegistry().getQuestGroupConfigs().values().stream()
                .sorted(Comparator.comparing(QuestGroupConfig::getKey))
                .toList();
    }

    /** Null when the actor does not carry this group (its actor type differs). */
    private @Nullable ActorQuestGroup actorGroupOf(@Nullable QuestActor actor, QuestGroupConfig group) {
        return actor != null ? actor.getActorQuestGroup(group) : null;
    }

    private @Nullable QuestActor resolveActor(@Nullable Player player, Map<String, ?> params) {
        return actors.resolve(targetId(player, params), string(params.get("actor")));
    }

    /**
     * The {@code player} param names an online player; anything else (offline, unknown)
     * resolves to no actor and the rows degrade to neutral values. Loading an offline
     * actor would mean hitting the database from a render-time fetcher.
     */
    private @Nullable UUID targetId(@Nullable Player player, Map<String, ?> params) {
        String name = string(params.get("player"));
        if (name != null) {
            Player target = Bukkit.getPlayerExact(name);
            return target != null ? target.getUniqueId() : null;
        }
        return player != null ? player.getUniqueId() : null;
    }

    private static @Nullable String string(@Nullable Object value) {
        if (!(value instanceof String text) || text.isBlank()) return null;
        return text;
    }

    private static List<String> argv(Map<String, ?> args) {
        return args.get("argv") instanceof List<?> list
                ? list.stream().map(String::valueOf).toList()
                : List.of();
    }
}
