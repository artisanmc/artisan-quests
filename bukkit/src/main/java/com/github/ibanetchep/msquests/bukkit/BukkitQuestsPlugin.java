package com.github.ibanetchep.msquests.bukkit;

import com.github.ibanetchep.msquests.bukkit.command.QuestAdminCommand;
import com.github.ibanetchep.msquests.bukkit.command.QuestCommand;
import com.github.ibanetchep.msquests.bukkit.command.annotations.QuestActorType;
import com.github.ibanetchep.msquests.bukkit.command.parametertypes.QuestActorParameterType;
import com.github.ibanetchep.msquests.bukkit.command.parametertypes.QuestConfigParameterType;
import com.github.ibanetchep.msquests.bukkit.command.parametertypes.QuestGroupConfigParameterType;
import com.github.ibanetchep.msquests.bukkit.command.parametertypes.QuestParameterType;
import com.github.ibanetchep.msquests.bukkit.config.GlobalConfig;
import com.github.ibanetchep.msquests.bukkit.event.BukkitEventDispatcher;
import com.github.ibanetchep.msquests.bukkit.guild.GuildIntegration;
import com.github.ibanetchep.msquests.bukkit.lang.BukkitTranslator;
import com.github.ibanetchep.msquests.bukkit.listener.*;
import com.github.ibanetchep.msquests.bukkit.migration.LegacyDataFolderMigration;
import com.github.ibanetchep.msquests.bukkit.placeholderapi.QuestsPlaceholderExpansion;
import com.github.ibanetchep.msquests.bukkit.placeholder.QuestPlaceholders;
import com.github.ibanetchep.msquests.bukkit.artisan.ArtisanChainRunner;
import com.github.ibanetchep.msquests.bukkit.artisan.ArtisanConditionChecker;
import com.github.ibanetchep.msquests.core.quest.config.action.ChainRunner;
import com.github.ibanetchep.msquests.core.quest.config.condition.ConditionChecker;
import com.github.ibanetchep.msquests.bukkit.artisan.ArtisanIntegration;
import com.github.ibanetchep.msquests.bukkit.artisan.ArtisanProjectFiles;
import net.artisanmc.modules.api.item.ItemStackApi;
import com.github.ibanetchep.msquests.bukkit.artisan.EditorProject;
import com.github.ibanetchep.msquests.bukkit.document.QuestGroupDocumentRepository;
import com.github.ibanetchep.msquests.bukkit.zmenu.ZMenuIntegration;
import com.github.ibanetchep.msquests.bukkit.quest.actor.BukkitQuestGlobalActor;
import com.github.ibanetchep.msquests.bukkit.quest.actor.BukkitQuestPlayerActor;
import com.github.ibanetchep.msquests.bukkit.quest.objective.blockbreak.BlockBreakObjective;
import com.github.ibanetchep.msquests.bukkit.quest.objective.blockbreak.BlockBreakObjectiveConfig;
import com.github.ibanetchep.msquests.bukkit.quest.objective.blockbreak.BlockBreakObjectiveHandler;
import com.github.ibanetchep.msquests.bukkit.quest.objective.deliveritem.DeliverItemObjective;
import com.github.ibanetchep.msquests.bukkit.quest.objective.deliveritem.DeliverItemObjectiveConfig;
import com.github.ibanetchep.msquests.bukkit.quest.objective.deliveritem.DeliverItemObjectiveHandler;
import com.github.ibanetchep.msquests.bukkit.quest.objective.talknpc.TalkNpcObjective;
import com.github.ibanetchep.msquests.bukkit.quest.objective.talknpc.TalkNpcObjectiveConfig;
import com.github.ibanetchep.msquests.bukkit.quest.objective.talknpc.TalkNpcObjectiveHandler;
import com.github.ibanetchep.msquests.bukkit.quest.objective.executecommand.ExecuteCommandObjective;
import com.github.ibanetchep.msquests.bukkit.quest.objective.executecommand.ExecuteCommandObjectiveConfig;
import com.github.ibanetchep.msquests.bukkit.quest.objective.executecommand.ExecuteCommandObjectiveHandler;
import com.github.ibanetchep.msquests.bukkit.quest.objective.fishing.FishingObjective;
import com.github.ibanetchep.msquests.bukkit.quest.objective.fishing.FishingObjectiveConfig;
import com.github.ibanetchep.msquests.bukkit.quest.objective.fishing.FishingObjectiveHandler;
import com.github.ibanetchep.msquests.bukkit.quest.objective.placeholder.PlaceholderObjective;
import com.github.ibanetchep.msquests.bukkit.quest.objective.placeholder.PlaceholderObjectiveConfig;
import com.github.ibanetchep.msquests.bukkit.quest.objective.placeholder.PlaceholderObjectiveHandler;
import com.github.ibanetchep.msquests.bukkit.quest.objective.breedanimal.BreedAnimalObjective;
import com.github.ibanetchep.msquests.bukkit.quest.objective.breedanimal.BreedAnimalObjectiveConfig;
import com.github.ibanetchep.msquests.bukkit.quest.objective.breedanimal.BreedAnimalObjectiveHandler;
import com.github.ibanetchep.msquests.bukkit.quest.objective.craftitem.CraftItemObjective;
import com.github.ibanetchep.msquests.bukkit.quest.objective.craftitem.CraftItemObjectiveConfig;
import com.github.ibanetchep.msquests.bukkit.quest.objective.craftitem.CraftItemObjectiveHandler;
import com.github.ibanetchep.msquests.bukkit.quest.objective.harvestcrop.HarvestCropObjective;
import com.github.ibanetchep.msquests.bukkit.quest.objective.harvestcrop.HarvestCropObjectiveConfig;
import com.github.ibanetchep.msquests.bukkit.quest.objective.harvestcrop.HarvestCropObjectiveHandler;
import com.github.ibanetchep.msquests.bukkit.quest.objective.killentity.KillEntityObjective;
import com.github.ibanetchep.msquests.bukkit.quest.objective.killentity.KillEntityObjectiveConfig;
import com.github.ibanetchep.msquests.bukkit.quest.objective.killentity.KillEntityObjectiveHandler;
import com.github.ibanetchep.msquests.bukkit.quest.objective.travel.TravelObjective;
import com.github.ibanetchep.msquests.bukkit.quest.objective.travel.TravelObjectiveConfig;
import com.github.ibanetchep.msquests.bukkit.quest.objective.travel.TravelObjectiveHandler;
import com.github.ibanetchep.msquests.bukkit.service.GlobalConfigLoaderService;
import com.github.ibanetchep.msquests.bukkit.service.QuestPlayerService;
import com.github.ibanetchep.msquests.bukkit.service.TrackingBossBarService;
import com.github.ibanetchep.msquests.core.service.CronDistributionService;
import com.github.ibanetchep.msquests.core.service.QuestDistributionService;
import com.github.ibanetchep.msquests.core.service.QuestProgressService;
import com.github.ibanetchep.msquests.core.registry.PlayerProfileRegistry;
import com.github.ibanetchep.msquests.core.registry.QuestActorRegistry;
import com.github.ibanetchep.msquests.core.registry.QuestRegistry;
import com.github.ibanetchep.msquests.core.event.EventDispatcher;
import com.github.ibanetchep.msquests.core.factory.QuestFactory;
import com.github.ibanetchep.msquests.core.factory.QuestObjectiveFactory;
import com.github.ibanetchep.msquests.core.mapper.QuestConfigMapper;
import com.github.ibanetchep.msquests.core.mapper.QuestGroupMapper;
import com.github.ibanetchep.msquests.core.mapper.QuestMapper;
import com.github.ibanetchep.msquests.core.platform.MSQuestsPlatform;
import com.github.ibanetchep.msquests.core.quest.actor.Quest;
import com.github.ibanetchep.msquests.core.quest.actor.QuestActor;
import com.github.ibanetchep.msquests.core.quest.config.QuestConfig;
import com.github.ibanetchep.msquests.core.quest.config.group.QuestGroupConfig;
import com.github.ibanetchep.msquests.core.quest.executor.AtomicLocalQuestExecutor;
import com.github.ibanetchep.msquests.core.quest.executor.AtomicQuestExecutor;
import com.github.ibanetchep.msquests.core.registry.*;
import com.github.ibanetchep.msquests.core.repository.PlayerProfileRepository;
import com.github.ibanetchep.msquests.core.repository.QuestConfigRepository;
import com.github.ibanetchep.msquests.core.repository.QuestRepository;
import com.github.ibanetchep.msquests.core.service.*;
import com.github.ibanetchep.msquests.database.DbAccess;
import com.github.ibanetchep.msquests.database.UnconvertedProgress;
import com.github.ibanetchep.msquests.database.DbCredentials;
import com.github.ibanetchep.msquests.core.repository.KeyChangeRepository;
import com.github.ibanetchep.msquests.database.repository.ArtisanQuestSqlRepository;
import com.github.ibanetchep.msquests.database.repository.KeyChangeSqlRepository;
import com.github.ibanetchep.msquests.database.repository.ActorSqlRepository;
import com.github.ibanetchep.msquests.database.repository.PlayerProfileSqlRepository;
import com.github.ibanetchep.msquests.database.repository.RotationSqlRepository;
import com.tcoded.folialib.FoliaLib;
import com.tcoded.folialib.impl.PlatformScheduler;
import org.bukkit.Bukkit;
import org.bukkit.plugin.PluginManager;
import org.bukkit.plugin.java.JavaPlugin;
import org.jetbrains.annotations.Nullable;
import revxrsal.commands.Lamp;
import revxrsal.commands.bukkit.BukkitLamp;
import revxrsal.commands.bukkit.BukkitLampConfig;
import revxrsal.commands.bukkit.actor.BukkitCommandActor;

import java.io.IOException;
import java.nio.file.Path;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;
import java.util.logging.Level;

public class BukkitQuestsPlugin extends JavaPlugin implements MSQuestsPlatform {

    private EventDispatcher eventDispatcher;

    private QuestFactory questFactory;
    private QuestObjectiveFactory questObjectiveFactory;
    private ChainRunner chainRunner;
    private ConditionChecker conditionChecker;
    private QuestPlaceholders questPlaceholders;

    private QuestRegistry questRegistry;
    private PlayerProfileRegistry playerProfileRegistry;
    private ActorTypeRegistry actorTypeRegistry;
    private QuestConfigRegistry questConfigRegistry;
    private QuestActorRegistry questActorRegistry;

    private QuestConfigService questConfigService;
    private PlayerProfileService playerProfileService;
    private QuestService questService;
    private QuestActorService questActorService;
    private QuestLifecycleService questLifecycleService;
    private QuestProgressService questProgressService;
    private QuestPlayerService questPlayerService;
    private QuestDistributionService questDistributionService;
    private CronDistributionService cronDistributionService;
    private TrackingBossBarService trackingBossBarService;

    private GlobalConfig globalConfig;

    private BukkitTranslator translator;

    private BlockPlaceTagListener blockPlaceTagListener;

    private DbAccess dbAccess;
    private FoliaLib foliaLib;

    private ArtisanIntegration artisanIntegration;

    /** A build that still converts {@code quests/*.yml} and the {@code msquests_*} tables. */
    private static final String LAST_VERSION_READING_QUEST_FILES = "1.0.0-dev.19";

    private @Nullable QuestGroupDocumentRepository documentRepository;
    /** Fingerprint of the Documents the loaded groups come from; null until the first load. */
    private volatile @Nullable String loadedFingerprint;


    @Override
    public void onEnable() {
        if (!migrateLegacyDataFolder()) {
            return;
        }

        artisanIntegration = ArtisanIntegration.resolve(this);
        if (artisanIntegration == null) {
            if (isEnabled()) getServer().getPluginManager().disablePlugin(this);
            return;
        }

        foliaLib = new FoliaLib(this);
        eventDispatcher = new BukkitEventDispatcher(this);

        questConfigRegistry = new QuestConfigRegistry();
        questRegistry = new QuestRegistry();
        actorTypeRegistry = new ActorTypeRegistry();
        playerProfileRegistry = new PlayerProfileRegistry();
        questActorRegistry = new QuestActorRegistry();

        // Quest actions and conditions are Artisan's: chains run by its engine, conditions read by it.
        chainRunner = new ArtisanChainRunner(this, artisanIntegration.getApi().getActions());
        conditionChecker = new ArtisanConditionChecker(artisanIntegration.getApi().getConditions(), getLogger());
        questObjectiveFactory = new QuestObjectiveFactory();

        registerObjectiveTypes();
        registerActorTypes();

        loadConfig();
        if (!loadDatabase()) {
            return;
        }
        EditorProject.register(artisanIntegration.getApi().getProject(), getDataFolder());
        loadTranslator();

        questFactory = new QuestFactory(questObjectiveFactory);
        QuestMapper questMapper = new QuestMapper();

        if (leftOnTheQuestFiles()) {
            return;
        }
        documentRepository = new QuestGroupDocumentRepository(
                new ArtisanProjectFiles(artisanIntegration.getApi().getProject()), artisanIntegration.getApi().getProject()::text);
        QuestRepository questRepository = new ArtisanQuestSqlRepository(dbAccess);
        KeyChangeRepository keyChangeRepository = new KeyChangeSqlRepository(dbAccess);
        ActorSqlRepository actorRepository = new ActorSqlRepository(dbAccess);
        RotationSqlRepository rotationRepository = new RotationSqlRepository(dbAccess);
        PlayerProfileRepository playerProfileRepository = new PlayerProfileSqlRepository(dbAccess);

        QuestConfigMapper questConfigMapper = new QuestConfigMapper(questObjectiveFactory);
        QuestGroupMapper questGroupMapper = new QuestGroupMapper(questConfigMapper);

        AtomicQuestExecutor atomicQuestExecutor = new AtomicLocalQuestExecutor(questRegistry);

        questService = new QuestService(getLogger(), questConfigRegistry, questRepository, rotationRepository, questFactory, questRegistry, questMapper);
        questConfigService = new QuestConfigService(getLogger(), questConfigRegistry, documentRepository, questGroupMapper, conditionChecker, keyChangeRepository);
        playerProfileService = new PlayerProfileService(getLogger(), playerProfileRepository, playerProfileRegistry, questActorRegistry);
        questDistributionService = new QuestDistributionService(conditionChecker);
        questLifecycleService = new QuestLifecycleService(eventDispatcher, questService, questFactory, questRegistry, questConfigRegistry, atomicQuestExecutor, questDistributionService, rotationRepository, this, chainRunner);
        questLifecycleService.setLadderSteps(new com.github.ibanetchep.msquests.bukkit.quest.ConditionLadderSteps(artisanIntegration.getApi().getConditions(), this::getTranslator));
        questActorService = new QuestActorService(getLogger(), actorRepository, questActorRegistry, playerProfileRegistry, questService, questLifecycleService, this);
        questPlayerService = new QuestPlayerService(questActorService, playerProfileService);
        questProgressService = new QuestProgressService(questLifecycleService, questService, eventDispatcher, questRegistry, chainRunner);
        trackingBossBarService = new TrackingBossBarService(globalConfig.trackingBossBar(), playerProfileRegistry);

        registerListeners();
        registerCommands();
        registerExpansions();

        cronDistributionService = new CronDistributionService(questConfigRegistry, questActorRegistry, questLifecycleService, questService);

        getScheduler().runTimer(questProgressService::flushPendingProgress, 1, 1, TimeUnit.SECONDS);
        getScheduler().runTimer(this::refreshActors, 1, 1, TimeUnit.MINUTES);
        getScheduler().runTimer(task -> cronDistributionService.tick(), 30, 30, TimeUnit.SECONDS);

        UUID globalActorUUID = UUID.fromString("00000000-0000-0000-0000-000000000000");
        BukkitQuestGlobalActor actor = new BukkitQuestGlobalActor(globalActorUUID, "default");
        questActorService.loadActor(actor);
        if (getServer().getPluginManager().getPlugin(GuildIntegration.GUILDS_PLUGIN) != null) {
            new GuildIntegration(this).register();
        }
    }

    /**
     * A server whose quests were still read from {@code quests/*.yml}: this version would start
     * with every journal empty, so it stops instead.
     *
     * @return true when the plugin is being disabled
     */
    private boolean leftOnTheQuestFiles() {
        if (!new UnconvertedProgress(dbAccess.getJdbi()).exists()) {
            return false;
        }
        getLogger().severe("The players' progress is still in the msquests_* tables: this version no longer reads"
                + " quests/*.yml nor those tables. Install ArtisanQuests " + LAST_VERSION_READING_QUEST_FILES
                + ", run /artisanquests migrate --confirm, set content_source: artisan, restart once, then update."
                + " Nothing was changed.");
        disableFor("progress never converted");
        return true;
    }

    private void disableFor(String reason) {
        getLogger().severe("MSQuests disabled: " + reason + ".");
        Bukkit.getPluginManager().disablePlugin(this);
    }

    /** Startup load of the quest groups, remembering which Documents it read. */
    public CompletableFuture<Void> loadQuestContent() {
        String fingerprint = documentRepository != null ? documentRepository.fingerprint() : null;
        return questConfigService.loadQuestGroups().thenRun(() -> loadedFingerprint = fingerprint);
    }

    /**
     * Replaces the quest groups and rebuilds every loaded actor on them: progress is flushed
     * first, and a refused reload (a broken file) changes nothing.
     */
    public CompletableFuture<Void> reloadQuestContent() {
        String fingerprint = documentRepository != null ? documentRepository.fingerprint() : null;
        questService.clearMissingConfigReports();
        // Write batched progress first: actors are rebuilt from the database just after.
        return questProgressService.flushPendingProgress()
                .thenCompose(v -> questConfigService.reloadQuestGroups())
                .thenRun(() -> loadedFingerprint = fingerprint)
                .thenCompose(v -> questActorService.reloadActors())
                .thenRun(() -> artisanIntegration.signalDataReload());
    }

    /**
     * Artisan reloaded its projects (a publish, {@code /artisan reload}). The groups
     * are reloaded when their Documents changed; a reload of anything else leaves the quests alone.
     */
    public void onArtisanProjectsReloaded() {
        if (documentRepository == null || loadedFingerprint == null) {
            return; // the startup load has not happened yet
        }
        if (documentRepository.fingerprint().equals(loadedFingerprint)) {
            return;
        }
        getLogger().info("Quest group Documents changed, reloading the quests.");
        reloadQuestContent().exceptionally(e -> {
            getLogger().log(Level.SEVERE, "Quest reload refused, the previous quests are still active", e);
            return null;
        });
    }

    private void refreshActors(Object task) {
        for (QuestActor actor : questActorRegistry.getActors().values()) {
            questLifecycleService.refreshActor(actor);
        }
        trackingBossBarService.refreshAll();
    }

    @Override
    public void onDisable() {
        if (questProgressService != null) {
            questProgressService.flushPendingProgress().join();
        }
        if (dbAccess != null) {
            dbAccess.closePool();
        }
    }

    public void loadConfig() {
        GlobalConfigLoaderService globalConfigLoaderService = new GlobalConfigLoaderService(this);
        globalConfig = globalConfigLoaderService.load();
        DeliverItemObjective.setIncludeShulkerBoxes(globalConfig.deliverFromShulkerBoxes());
        DeliverItemObjective.setItems(this::getItems);
    }

    public void loadTranslator() {
        this.translator = new BukkitTranslator(this, getGlobalConfig().language(), artisanIntegration.getApi().getTranslations());
        translator.load();
    }

    /**
     * @return false when the pool could not be opened, in which case the plugin is being
     * disabled and {@code onEnable} must stop: {@code disablePlugin} returns to its caller,
     * so carrying on would wire every service against a null {@code dbAccess}.
     */
    private boolean loadDatabase() {
        var databaseConfig = globalConfig.databaseConfig();

        var dbCredentials = new DbCredentials(
                databaseConfig.type(),
                databaseConfig.host(),
                databaseConfig.user(),
                databaseConfig.password(),
                databaseConfig.name(),
                databaseConfig.port(),
                getDataFolder()
        );

        dbAccess = new DbAccess();

        try {
            dbAccess.initPool(dbCredentials);
            return true;
        } catch (Exception e) {
            getLogger().log(Level.SEVERE, "Failed to connect to database, disabling plugin.", e);
            dbAccess = null;
            Bukkit.getPluginManager().disablePlugin(this);
            return false;
        }
    }

    private void registerCommands() {
        Lamp<BukkitCommandActor> lamp =  BukkitLamp.builder(this)
                .parameterTypes(builder ->
                        builder
                                .addParameterType(QuestActor.class, new QuestActorParameterType(this))
                                .addParameterType(QuestGroupConfig.class, new QuestGroupConfigParameterType(this))
                                .addParameterType(Quest.class, new QuestParameterType(this))
                                .addParameterType(QuestConfig.class, new QuestConfigParameterType(this))
                )
                .suggestionProviders(providers -> {
                    providers.addProviderForAnnotation(QuestActorType.class, actorType -> {
                        return context -> actorTypeRegistry.getAllActorTypes().keySet();
                    });
                })
                .build();

        BukkitLampConfig.builder(this).build();

        lamp.register(new QuestAdminCommand(this));
        lamp.register(new QuestCommand(this));
    }

    public void registerListeners() {
        PluginManager pluginManager = getServer().getPluginManager();
        blockPlaceTagListener = new BlockPlaceTagListener(this);
        pluginManager.registerEvents(blockPlaceTagListener, this);
        pluginManager.registerEvents(new ServerLoadListener(this), this);
        pluginManager.registerEvents(new PlayerJoinListener(this), this);
        pluginManager.registerEvents(new QuestTrackingListener(trackingBossBarService, questPlayerService), this);
    }

    private void registerObjectiveTypes() {
        questObjectiveFactory.register(BlockBreakObjectiveConfig.class, BlockBreakObjective.class, new BlockBreakObjectiveHandler(this));
        questObjectiveFactory.register(BreedAnimalObjectiveConfig.class, BreedAnimalObjective.class, new BreedAnimalObjectiveHandler(this));
        questObjectiveFactory.register(CraftItemObjectiveConfig.class, CraftItemObjective.class, new CraftItemObjectiveHandler(this));
        questObjectiveFactory.register(HarvestCropObjectiveConfig.class, HarvestCropObjective.class, new HarvestCropObjectiveHandler(this));
        questObjectiveFactory.register(DeliverItemObjectiveConfig.class, DeliverItemObjective.class, new DeliverItemObjectiveHandler(this));
        questObjectiveFactory.register(KillEntityObjectiveConfig.class, KillEntityObjective.class, new KillEntityObjectiveHandler(this));
        questObjectiveFactory.register(ExecuteCommandObjectiveConfig.class, ExecuteCommandObjective.class, new ExecuteCommandObjectiveHandler(this));
        questObjectiveFactory.register(FishingObjectiveConfig.class, FishingObjective.class, new FishingObjectiveHandler(this));
        questObjectiveFactory.register(PlaceholderObjectiveConfig.class, PlaceholderObjective.class, new PlaceholderObjectiveHandler(this));
        questObjectiveFactory.register(TravelObjectiveConfig.class, TravelObjective.class, new TravelObjectiveHandler(this));
        questObjectiveFactory.register(TalkNpcObjectiveConfig.class, TalkNpcObjective.class, new TalkNpcObjectiveHandler(this));
    }

    /**
     * The plugin was called MSQuests; its data folder follows the descriptor name. Returns false
     * (plugin disabled) when the copy fails, rather than starting on an empty folder that the next
     * start would take for a finished migration.
     */
    private boolean migrateLegacyDataFolder() {
        Path target = getDataFolder().toPath();
        Path legacy = target.resolveSibling(LegacyDataFolderMigration.LEGACY_NAME);
        try {
            LegacyDataFolderMigration.migrate(legacy, target, getLogger());
            return true;
        } catch (IOException e) {
            getLogger().log(Level.SEVERE, "Could not copy " + legacy + " to " + target
                    + "; copy it by hand, then restart.", e);
            getServer().getPluginManager().disablePlugin(this);
            return false;
        }
    }

    public void registerActorTypes() {
        actorTypeRegistry.registerType("player", BukkitQuestPlayerActor.class);
        actorTypeRegistry.registerType("global", BukkitQuestGlobalActor.class);
    }

    public void registerExpansions() {
        questPlaceholders = new QuestPlaceholders(playerProfileRegistry, questConfigRegistry, questActorRegistry,
                globalConfig.placeholders());
        if (Bukkit.getPluginManager().getPlugin("PlaceholderAPI") != null) {
            new QuestsPlaceholderExpansion(questPlaceholders).register(); // %msquests_*%, alias for one version
        }
        if (Bukkit.getPluginManager().getPlugin("zMenu") != null) {
            new ZMenuIntegration(this).register();
        }
        artisanIntegration.register();
    }

    /** Never null once the plugin is enabled: Artisan is a required dependency. */
    public ArtisanIntegration getArtisanIntegration() {
        return artisanIntegration;
    }

    public QuestConfigRegistry getQuestConfigRegistry() {
        return questConfigRegistry;
    }

    @Override
    public PlayerProfileRegistry getPlayerProfileRegistry() {
        return playerProfileRegistry;
    }

    @Override
    public EventDispatcher getEventDispatcher() {
        return eventDispatcher;
    }

    public QuestService getQuestService() {
        return questService;
    }

    public QuestActorService getQuestActorService() {
        return questActorService;
    }

    @Override
    public QuestLifecycleService getQuestLifecycleService() {
        return this.questLifecycleService;
    }

    @Override
    public QuestActorRegistry getQuestActorRegistry() {
        return questActorRegistry;
    }

    public QuestPlayerService getQuestPlayerService() {
        return this.questPlayerService;
    }

    public QuestConfigService getQuestConfigService() {
        return this.questConfigService;
    }

    public PlayerProfileService getPlayerProfileService() {
        return this.playerProfileService;
    }

    public BukkitTranslator getTranslator() {
        return translator;
    }

    @Override
    public ActorTypeRegistry getActorTypeRegistry() {
        return actorTypeRegistry;
    }

    @Override
    public QuestObjectiveFactory getObjectiveTypeRegistry() {
        return questObjectiveFactory;
    }

    public ConditionChecker getConditionChecker() {
        return conditionChecker;
    }

    /** Artisan's item specs: what an objective's {@code item} is built and compared with. */
    public ItemStackApi getItems() {
        return artisanIntegration.getApi().getItems();
    }

    public QuestPlaceholders getQuestPlaceholders() {
        return questPlaceholders;
    }

    /** Text of a MSQuests lang key, null when the lang files do not have it. */
    public @Nullable String langText(String key) {
        String text = getTranslator().getRaw(key);
        return text == null || text.startsWith("Missing translation: ") ? null : text;
    }

    /** Null when the database pool could not be opened. */
    public @Nullable DbAccess getDbAccess() {
        return dbAccess;
    }

    public GlobalConfig getGlobalConfig() {
        return globalConfig;
    }

    public PlatformScheduler getScheduler() {
        return foliaLib.getScheduler();
    }

    @Override
    public void runSync(Runnable task) {
        getScheduler().runNextTick(t -> task.run());
    }

    public QuestProgressService getQuestProgressService() {
        return questProgressService;
    }

    public QuestDistributionService getQuestDistributionService() {
        return questDistributionService;
    }

    public TrackingBossBarService getTrackingBossBarService() {
        return trackingBossBarService;
    }

    public BlockPlaceTagListener getBlockPlaceTagListener() {
        return blockPlaceTagListener;
    }

}
