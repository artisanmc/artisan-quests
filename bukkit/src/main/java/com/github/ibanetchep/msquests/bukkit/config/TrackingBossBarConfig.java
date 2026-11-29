package com.github.ibanetchep.msquests.bukkit.config;

import com.github.ibanetchep.msquests.bukkit.platform.BarOverlay;
import org.bukkit.boss.BarColor;

public record TrackingBossBarConfig(
        boolean enabled,
        String message,
        BarColor color,
        BarOverlay style,
        boolean showProgress,
        /**
         * The former {@code tracking.bossbar.hud} (a {@code quest_hud} Document), no longer read:
         * kept so a server that still sets it is told so. Blank for none.
         */
        String hud
) {}
