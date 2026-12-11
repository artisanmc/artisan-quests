import {
  type DocumentEditorProps,
  injectModuleStyles,
  selectDocumentItem,
  updateDocument,
  useContentLang,
  useProject,
} from "@artisan/editor-sdk";
import { useEffect, useState } from "react";
import { type Edit, type Ctx } from "./editing";
import { GroupView } from "./group/GroupView";
import { useT } from "./i18n";
import { KIND, type QuestGroup } from "./model";
import { QuestView } from "./quest/QuestView";
import { QUESTS_CSS } from "./styles";

/**
 * The page of a `quest_group`: its quests first, its rules folded in one card, then one quest
 * at a time (its stages and objectives, what the player sees beside). The open quest is the
 * Document's selected part, so the editor's own navigation leads back to the group.
 */
export function QuestGroupEditor({ projectId, documentId, document, item }: DocumentEditorProps) {
  injectModuleStyles("msquests", QUESTS_CSS);
  const group = document as QuestGroup;
  const project = useProject(projectId);
  const lang = useContentLang();
  const t = useT();
  // The open quest follows the selection: a quest picked elsewhere (search, a board row) opens
  // here, and opening or leaving one here selects it or the group.
  const [openUid, setOpenUid] = useState<string | null>(item ?? null);
  useEffect(() => {
    setOpenUid(item ?? null);
  }, [item]);
  const open = (uid: string | null) => {
    setOpenUid(uid);
    selectDocumentItem({ documentId, item: uid });
  };

  const edit: Edit = (recipe, texts) => {
    const next = structuredClone(group) as QuestGroup;
    recipe(next);
    updateDocument({ projectId, kind: KIND, id: documentId, doc: next, texts });
  };
  const ctx: Ctx = { projectId, project, lang, t, edit };

  const index = openUid ? group.quests.findIndex((q) => q.uid === openUid) : -1;
  return (
    <div className="aq">
      {index >= 0 ? (
        <QuestView key={openUid} ctx={ctx} group={group} index={index} onLeave={() => open(null)} />
      ) : (
        <GroupView ctx={ctx} group={group} onOpen={open} />
      )}
    </div>
  );
}
