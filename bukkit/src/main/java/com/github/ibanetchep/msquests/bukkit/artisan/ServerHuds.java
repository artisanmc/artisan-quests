package com.github.ibanetchep.msquests.bukkit.artisan;

import net.artisanmc.modules.api.document.DocumentKindDeclaration;

import java.util.function.Supplier;

/**
 * What needs Artisan API 1.15.0 ({@code HudReader}), apart: this class is loaded only on such an
 * Artisan, so that an older one never meets a type it lacks while verifying the module.
 */
final class ServerHuds {
    private ServerHuds() {}

    /** {@code questHuds}, its files read by Artisan as server HUDs ({@link QuestHudReader}). */
    static DocumentKindDeclaration withReader(DocumentKindDeclaration questHuds, Supplier<QuestHudReader.Wanted> wanted) {
        return questHuds.withHudReader(new QuestHudReader(wanted));
    }
}
