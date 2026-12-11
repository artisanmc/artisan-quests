import { Button, ConditionsEditor, SortableList } from "@artisan/editor-sdk";
import { EventsSection } from "../chains/EventsSection";
import { type Ctx, type EditQuest } from "../editing";
import { type QuestGroup, QUEST_HOOKS, asMap, freeKey } from "../model";
import { TextField } from "../parts/TextField";
import { setOrDelete, move, rowIds } from "../parts/lists";
import { isOrdered } from "../questBoard";
import { completedWhen } from "../questList";
import { Preview } from "./Preview";
import { QuestSettings } from "./QuestSettings";
import { StageCard } from "./StageCard";
import { newStage } from "./stages";
import { useLeaveOnEscape } from "./useLeaveOnEscape";

export function QuestView({
  ctx,
  group,
  index,
  onLeave,
}: { ctx: Ctx; group: QuestGroup; index: number; onLeave: () => void }) {
  const { t, edit } = ctx;
  const quest = group.quests[index]!;
  const editQuest: EditQuest = (recipe, texts) => edit((g) => recipe(g.quests[index]!), texts);
  const kept = Object.keys(quest.rest).filter(
    (k) => k !== "actions" && k !== "giver" && k !== "completed_when",
  );
  // In an ordered group, the current quest is the first one not done: each may say when it is.
  const ordered = isOrdered(group);
  useLeaveOnEscape(onLeave);

  return (
    <div className="aq-quest-page">
      <div className="aq-quest-col">
        <section className="aq-card">
          <div className="aq-quest-head">
            <div className="aq-quest-name">
              <TextField ctx={ctx} label={t("questName")} node={quest.title} />
            </div>
            <TextField
              ctx={ctx}
              multiline
              rows={2}
              label={t("questDescription")}
              node={quest.description}
            />
          </div>
          <QuestSettings ctx={ctx} group={group} index={index} editQuest={editQuest} />
        </section>

        <SortableList
          ids={rowIds(quest.stages.map((s) => s.key))}
          onMove={(from, to) => editQuest((q) => move(q.stages, from, to))}
          className="aq-stages"
        >
          {(si, handle) => (
            <StageCard
              ctx={ctx}
              quest={quest}
              stage={quest.stages[si]!}
              si={si}
              handle={handle}
              editQuest={editQuest}
            />
          )}
        </SortableList>
        <Button
          size="sm"
          variant="ghost"
          className="aq-add"
          onClick={() =>
            editQuest((q) => {
              const key = freeKey(
                `stage_${q.stages.length + 1}`,
                q.stages.map((s) => s.key),
              );
              q.stages.push({ ...newStage(q.stages.length + 1), key });
            })
          }
        >
          + {t("addStage")}
        </Button>

        {ordered && (
          <section className="aq-card aq-pad">
            <span className="aq-h aq-h-row">
              {t("completedWhen")}
              <span className="aq-help" tabIndex={0} role="note" aria-label={t("completedWhenHint")} data-tip={t("completedWhenHint")}>
                ?
              </span>
            </span>
            <ConditionsEditor
              key={quest.uid}
              projectId={ctx.projectId}
              value={completedWhen(quest.rest)}
              emptyHint={t("completedWhenEmpty")}
              onChange={(next) =>
                editQuest((q) => setOrDelete(q.rest, "completed_when", next.length > 0 ? next : undefined))
              }
            />
          </section>
        )}

        <section className="aq-card aq-pad">
          <EventsSection
            key={quest.uid}
            ctx={ctx}
            title={t("questEvents")}
            hooks={QUEST_HOOKS}
            label={(hook) => t(`questHook.${hook}`)}
            value={quest.rest.actions}
            onChange={(hook, next) =>
              editQuest((q) => {
                const actions = { ...asMap(q.rest.actions) };
                setOrDelete(actions, hook, next);
                setOrDelete(q.rest, "actions", Object.keys(actions).length > 0 ? actions : undefined);
              })
            }
          />
          {kept.length > 0 && <span className="aq-mut">{t("kept", { fields: kept.join(", ") })}</span>}
        </section>
      </div>

      <aside className="aq-card aq-pad aq-aside">
        <span className="aq-eyebrow">{t("preview")}</span>
        <Preview ctx={ctx} quest={quest} />
      </aside>
    </div>
  );
}
