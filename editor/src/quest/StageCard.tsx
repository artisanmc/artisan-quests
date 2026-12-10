import { Button, SortableList, type TextWrite } from "@artisan/editor-sdk";
import { type ReactElement, useState } from "react";
import { type Ctx } from "../editing";
import { type T } from "../i18n";
import { type Quest, type Stage, newObjectiveKey } from "../model";
import { OBJECTIVE_TYPES, defaultParams } from "../objectives";
import { RemoveButton } from "../parts/RemoveButton";
import { Seg } from "../parts/Seg";
import { TextField } from "../parts/TextField";
import { move, rowIds } from "../parts/lists";
import { ObjectiveRow } from "./ObjectiveRow";

export function StageCard({
  ctx,
  quest,
  stage,
  si,
  handle,
  editQuest,
}: {
  ctx: Ctx;
  quest: Quest;
  stage: Stage;
  si: number;
  handle: ReactElement;
  editQuest: (recipe: (q: Quest) => void, texts?: TextWrite[]) => void;
}) {
  const { t } = ctx;
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [picking, setPicking] = useState(false);
  const editStage = (recipe: (s: Stage) => void) => editQuest((q) => recipe(q.stages[si]!));
  // A stage without `flow` reads as parallel (QuestStageConfig).
  const flow = stage.flow || "parallel";
  const allKeys = quest.stages.flatMap((s) => s.objectives.map((o) => o.key));
  // An empty stage asks for its first objective straight away.
  const showTypes = picking || stage.objectives.length === 0;

  const add = (type: string) => {
    // Objective keys are unique within a quest: the database keys progress by them.
    const key = newObjectiveKey(type, allKeys);
    editQuest((q) => {
      q.stages[si]!.objectives.push({ key, type, params: defaultParams(type) });
    });
    setOpenKey(key);
    setPicking(false);
  };

  return (
    <div className="aq-card aq-stage">
      <div className="aq-stage-head">
        {handle}
        <span className="aq-eyebrow aq-stage-label">{t("stage", { n: si + 1 })}</span>
        <div className="aq-stage-title">
          <TextField
            ctx={ctx}
            bare
            label={t("stageName")}
            node={stage.title}
            placeholder={t("stageNameDefault", { n: si + 1 })}
          />
        </div>
        {stage.objectives.length > 1 && (
          <Seg
            label={t("flow")}
            value={flow}
            options={(["parallel", "sequential"] as const).map((f) => ({
              value: f,
              label: t(`flow.${f}`),
            }))}
            onChange={(f) =>
              editStage((s) => {
                s.flow = f;
              })
            }
          />
        )}
        <RemoveButton
          t={t}
          label={t("remove")}
          sure={stage.objectives.length === 0}
          onRemove={() =>
            editQuest((q) => {
              q.stages.splice(si, 1);
            })
          }
        />
      </div>
      <span className="aq-eyebrow">
        {t("objectives")} <span className="aq-count">{stage.objectives.length}</span>
      </span>
      <SortableList
        ids={rowIds(stage.objectives.map((o) => o.key))}
        onMove={(from, to) => editStage((s) => move(s.objectives, from, to))}
        className="aq-objectives"
      >
        {(oi, handle) => {
          const objective = stage.objectives[oi]!;
          return (
            <ObjectiveRow
              ctx={ctx}
              t={t}
              projectId={ctx.projectId}
              n={flow === "sequential" ? `${si + 1}.${oi + 1}` : ""}
              objective={objective}
              open={openKey === objective.key}
              onToggle={() => setOpenKey(openKey === objective.key ? null : objective.key)}
              keyTaken={allKeys.filter((k) => k === objective.key).length > 1}
              handle={handle}
              onChange={(recipe) => editStage((s) => recipe(s.objectives[oi]!))}
              onRename={(key) => {
                if (openKey === objective.key) setOpenKey(key);
              }}
              onRemove={() =>
                editStage((s) => {
                  s.objectives.splice(oi, 1);
                })
              }
            />
          );
        }}
      </SortableList>
      {showTypes ? (
        <div className="aq-types">
          <span className="aq-eyebrow">{t("addObjective")}</span>
          <div className="aq-seg">
            {OBJECTIVE_TYPES.map((s) => (
              <button key={s.type} type="button" className="aq-opt" onClick={() => add(s.type)}>
                <span aria-hidden>{s.icon}</span> {t(`objective.${s.type}` as Parameters<T>[0])}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <Button size="sm" variant="ghost" className="aq-add" onClick={() => setPicking(true)}>
          + {t("addObjective")}
        </Button>
      )}
    </div>
  );
}
