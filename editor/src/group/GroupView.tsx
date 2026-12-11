import { Button, SortableList, type TextWrite, newTextKey, textValue, textValues } from "@artisan/editor-sdk";
import { useState } from "react";
import { type Ctx } from "../editing";
import { type QuestGroup, type Text, freeKey, newUid } from "../model";
import { Chevron } from "../parts/Chevron";
import { Chip } from "../parts/Chip";
import { RowMenu } from "../parts/RowMenu";
import { move } from "../parts/lists";
import { newStage } from "../quest/stages";
import { isOrdered, plainText } from "../questBoard";
import {
  completedWhen,
  conditionsText,
  duplicateQuest,
  objectiveSentence,
  questActionCount,
  questIncomplete,
  questObjectives,
} from "../questList";
import { GroupChips } from "./GroupChips";
import { GroupSettings } from "./GroupSettings";

export function GroupView({
  ctx,
  group,
  onOpen,
}: { ctx: Ctx; group: QuestGroup; onOpen: (uid: string) => void }) {
  const { t, edit, project, lang } = ctx;
  // A group without quests is being set up: its rules come first.
  const [settingsOpen, setSettingsOpen] = useState(group.quests.length === 0);
  const [removing, setRemoving] = useState<string | null>(null);
  const ordered = isOrdered(group);
  const kept = Object.keys(group.rest).filter((k) => k !== "actions");

  const addQuest = () => {
    const titleKey = newTextKey();
    const uid = newUid();
    edit(
      (g) => {
        g.quests.push({
          key: freeKey(
            "quest",
            g.quests.map((q) => q.key),
          ),
          uid,
          oldKeys: [],
          oldPlaces: [],
          tier: "",
          title: { key: titleKey },
          description: { key: newTextKey() },
          duration: "",
          stages: [newStage(1)],
          rest: {},
        });
      },
      [{ key: titleKey, lang, value: t("newQuestTitle") }],
    );
    onOpen(uid);
  };

  const duplicate = (i: number) => {
    const texts: TextWrite[] = [];
    // The copy's texts are its own nodes, filled with the original's in every language.
    const copyText = (from: Text): Text => {
      const key = newTextKey();
      for (const [l, value] of Object.entries(textValues(project, from.key)))
        if (value !== "") texts.push({ key, lang: l, value });
      return { key };
    };
    edit((g) => {
      g.quests.splice(
        i + 1,
        0,
        duplicateQuest(
          g.quests[i]!,
          g.quests.map((q) => q.key),
          copyText,
        ),
      );
    }, texts);
  };

  return (
    <>
      <section className="aq-card">
        <button
          type="button"
          className="aq-fold-head"
          aria-expanded={settingsOpen}
          onClick={() => setSettingsOpen(!settingsOpen)}
        >
          <Chevron open={settingsOpen} />
          <span className="aq-h">{t("groupSettings")}</span>
          {!settingsOpen && <GroupChips ctx={ctx} group={group} />}
        </button>
        {settingsOpen && <GroupSettings ctx={ctx} group={group} />}
      </section>

      <section className="aq-card">
        <div className="aq-card-head">
          <span className="aq-h">{t("quests")}</span>
          <span className="aq-count">{group.quests.length}</span>
          <span className="aq-grow" />
          <Button size="sm" variant="primary" onClick={addQuest}>
            + {t("addQuest")}
          </Button>
        </div>
        {group.quests.length === 0 && <div className="aq-empty">{t("noQuests")}</div>}
        <SortableList
          ids={group.quests.map((q) => q.uid)}
          onMove={(from, to) => edit((g) => move(g.quests, from, to))}
          className="aq-quests"
          itemClassName="aq-quest"
        >
          {(i, handle) => {
            const q = group.quests[i]!;
            const title = plainText(textValue(project, q.title.key, lang)) || q.key;
            const objectives = questObjectives(q);
            const conditions = completedWhen(q.rest);
            const tier = group.tiers.find((x) => x.key === q.tier);
            const actions = questActionCount(q);
            return (
              <>
                {handle}
                {ordered && <span className="aq-n">{i + 1}</span>}
                <button type="button" className="aq-quest-main" onClick={() => onOpen(q.uid)}>
                  <span className="aq-quest-title">{title}</span>
                  <span className="aq-quest-sub">
                    {objectives.length === 0
                      ? t("noObjectivesShort")
                      : objectives.map((o) => objectiveSentence(t, o)).join("  ·  ")}
                  </span>
                </button>
                {removing === q.uid ? (
                  <span className="aq-confirm">
                    <span>{t("removeConfirm", { name: title })}</span>
                    <Button size="sm" variant="ghost" onClick={() => setRemoving(null)}>
                      {t("cancel")}
                    </Button>
                    <button
                      type="button"
                      className="aq-danger"
                      onClick={() => {
                        setRemoving(null);
                        edit((g) => {
                          g.quests.splice(i, 1);
                        });
                      }}
                    >
                      {t("remove")}
                    </button>
                  </span>
                ) : (
                  <>
                    <span className="aq-chips">
                      {questIncomplete(q) && <Chip tone="warn">{t("toComplete")}</Chip>}
                      {ordered && conditions.length > 0 && (
                        <Chip title={t("completedWhenHint")}>
                          {t("completedWhen")}{" "}
                          {conditionsText(conditions) !== null ? (
                            <span className="aq-mono">{conditionsText(conditions)}</span>
                          ) : (
                            t("conditionCount", { count: conditions.length })
                          )}
                        </Chip>
                      )}
                      {q.tier && (
                        <Chip>
                          {(tier && plainText(textValue(project, tier.title.key, lang))) || q.tier}
                        </Chip>
                      )}
                      {q.duration && <Chip>{q.duration}</Chip>}
                      {actions > 0 && (
                        <Chip>
                          {actions === 1 ? t("actionCountOne") : t("actionCount", { count: actions })}
                        </Chip>
                      )}
                    </span>
                    <RowMenu label={t("moreActions")}>
                      {(close) => (
                        <>
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              close();
                              duplicate(i);
                            }}
                          >
                            {t("duplicate")}
                          </button>
                          <button
                            type="button"
                            role="menuitem"
                            className="is-danger"
                            onClick={() => {
                              close();
                              setRemoving(q.uid);
                            }}
                          >
                            {t("remove")}…
                          </button>
                        </>
                      )}
                    </RowMenu>
                  </>
                )}
              </>
            );
          }}
        </SortableList>
        {kept.length > 0 && (
          <div className="aq-empty">{t("kept", { fields: kept.join(", ") })}</div>
        )}
      </section>
    </>
  );
}
