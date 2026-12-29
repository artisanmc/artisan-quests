package com.github.ibanetchep.msquests.bukkit.importing;

import net.artisanmc.modules.api.project.ProjectContentApi;
import net.artisanmc.modules.api.project.ProjectEdit;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.concurrent.CompletableFuture;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class ImportProjectTest {
    @Test
    void aPublicationDuringRollbackKeepsTheFile() {
        var api = mock(ProjectContentApi.class);
        String path = "quest_groups/daily.yml";
        byte[] expected = {1, 2, 3};
        when(api.mutate(eq("quests"), anyList())).thenAnswer(call -> {
            List<ProjectEdit> edits = call.getArgument(1);
            assertEquals(1, edits.size());
            assertEquals(path, edits.getFirst().getPath());
            assertArrayEquals(expected, edits.getFirst().getPrevious());
            assertNull(edits.getFirst().getReplacement());
            return CompletableFuture.completedFuture(List.of(path));
        });
        assertFalse(BeautyQuestsImporter.deleteUnchanged(api, path, expected));
    }
}
