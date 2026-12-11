import { type TextWrite } from "@artisan/editor-sdk";
import { type T } from "./i18n";
import { type Quest, type QuestGroup } from "./model";

/** One edit of the group: a copy changed by `recipe`, committed with the texts it sets. */
export type Edit = (recipe: (draft: QuestGroup) => void, texts?: TextWrite[]) => void;

export interface Ctx {
  projectId: string;
  project: unknown;
  lang: string;
  t: T;
  edit: Edit;
}

/** One edit of a quest of the group. */
export type EditQuest = (recipe: (quest: Quest) => void, texts?: TextWrite[]) => void;
