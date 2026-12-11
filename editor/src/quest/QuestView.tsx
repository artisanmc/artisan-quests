import { Button, ConditionsEditor, SortableList, type TextWrite, textValue } from "@artisan/editor-sdk";
import { useEffect, useRef, useState } from "react";
import { EventsSection } from "../chains/EventsSection";
import { type Ctx } from "../editing";
import { givesAlone } from "../group/distribution";
import {
  type Quest,
  type QuestGroup,
  type Raw,
  QUEST_HOOKS,
  asMap,
  freeKey,
  keepOldKey,
  chooseKeyChange,
  oldKeysOf,
  undecidedKey,
  slugKey,
  typedKey,
} from "../model";
import { Chevron } from "../parts/Chevron";
import { Chip } from "../parts/Chip";
import { Field } from "../parts/Field";
import { LineField } from "../parts/LineField";
import { TextField } from "../parts/TextField";
import { setOrDelete, move, rowIds } from "../parts/lists";
import { isOrdered, plainText } from "../questBoard";
import { completedWhen } from "../questList";
import { Preview } from "./Preview";
import { StageCard } from "./StageCard";
import { newStage } from "./stages";

const DURATION = /^(\d+|(\d+[dhms])+)$/;

export function QuestView({
  ctx,
  group,
  index,
  onLeave,
}: { ctx: Ctx; group: QuestGroup; index: number; onLeave: () => void }) {
  const { t, edit, project, lang } = ctx;
  const quest = group.quests[index]!;
  const editQuest = (recipe: (q: Quest) => void, texts?: TextWrite[]) =>
    edit((g) => recipe(g.quests[index]!), texts);
  const keyTaken = group.quests.some((q, i) => i !== index && q.key === quest.key);
  // The key the field had when it took the focus: the key the quest is leaving.
  const keyBefore = useRef(quest.key);
  const undecided = keyTaken ? null : undecidedKey(quest);
  const formerKeys = oldKeysOf(quest, new Set(group.quests.map((q) => q.key)));
  const durationBad =
    quest.duration !== "" && !DURATION.test(quest.duration.replace(/\s/g, "").toLowerCase());
  const kept = Object.keys(quest.rest).filter(
    (k) => k !== "actions" && k !== "giver" && k !== "completed_when",
  );
  // In an ordered group, the current quest is the first one not done: each may say when it is.
  const ordered = isOrdered(group);
  const giver = (
    quest.rest.giver && typeof quest.rest.giver === "object" ? quest.rest.giver : {}
  ) as Raw;
  const setGiver = (field: "npc" | "conversation", value: string) =>
    editQuest((q) => {
      const next = { ...giver };
      setOrDelete(next, field, value.trim());
      if (typeof next.npc === "string" && next.npc !== "") q.rest.giver = next;
      else delete q.rest.giver;
    });
  const giverNpc = typeof giver.npc === "string" ? giver.npc : "";
  const distributed = givesAlone(group.distribution);
  const tier = group.tiers.find((x) => x.key === quest.tier);
  // A problem in the settings shows them: the fold never hides an error.
  const [settingsOpen, setSettingsOpen] = useState(false);
  const showSettings = settingsOpen || keyTaken || durationBad;
  // Escape leaves the quest for its group, as the breadcrumb's group level does; the page's own
  // Escape (back to the collection) then applies from the group.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      if (window.document.querySelector('[role="dialog"], [role="menu"], [role="listbox"]')) return;
      e.preventDefault();
      onLeave();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onLeave]);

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
          <button
            type="button"
            className="aq-fold-head is-inner"
            aria-expanded={showSettings}
            onClick={() => setSettingsOpen(!showSettings)}
          >
            <Chevron open={showSettings} />
            <span className="aq-fold-title">{t("questSettings")}</span>
            {!showSettings && (
              <span className="aq-chips">
                {quest.tier && (
                  <Chip>
                    {(tier && plainText(textValue(project, tier.title.key, lang))) || quest.tier}
                  </Chip>
                )}
                <Chip>{quest.duration || t("noTimeLimit")}</Chip>
                {giverNpc && <Chip>{t("givenBy", { npc: giverNpc })}</Chip>}
                <Chip>
                  <span className="aq-mono">{quest.key}</span>
                </Chip>
              </span>
            )}
          </button>
          {showSettings && (
            <div className="aq-fold-body">
              <div className="aq-row aq-top aq-wrap">
                {group.tiers.length > 0 || quest.tier ? (
                  <Field label={t("tier")}>
                    <select
                      className="select"
                      value={quest.tier}
                      onChange={(e) =>
                        editQuest((q) => {
                          q.tier = e.target.value;
                        })
                      }
                    >
                      <option value="">{t("noTier")}</option>
                      {group.tiers.map((x) => (
                        <option key={x.key} value={x.key}>
                          {plainText(textValue(project, x.title.key, lang)) || x.key}
                        </option>
                      ))}
                      {quest.tier && !tier && <option value={quest.tier}>{quest.tier}</option>}
                    </select>
                  </Field>
                ) : null}
                <Field
                  label={t("duration")}
                  hint={durationBad ? <span className="aq-err">{t("durationInvalid")}</span> : undefined}
                >
                  <input
                    className="input"
                    value={quest.duration}
                    placeholder="24h"
                    onChange={(e) =>
                      editQuest((q) => {
                        q.duration = e.target.value.trim();
                      })
                    }
                  />
                </Field>
                <Field
                  label={t("key")}
                  hint={
                    keyTaken ? (
                      <span className="aq-err">{t("keyTaken")}</span>
                    ) : undecided ? (
                      <span className="aq-keychange" role="group" aria-label={t("keyChangeAsk")}>
                        <span className="aq-warn">
                          {t("keyChanged", { from: undecided, to: quest.key })} {t("keyChangeAsk")}
                        </span>
                        <span className="aq-row aq-wrap">
                          <button
                            type="button"
                            className="btn btn-sm"
                            title={t("keyChangeKeepHint", { from: undecided })}
                            onClick={() => editQuest((q) => chooseKeyChange(q, "keep"))}
                          >
                            {t("keyChangeKeep")}
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm"
                            title={t("keyChangeResetHint", { from: undecided })}
                            onClick={() => editQuest((q) => chooseKeyChange(q, "reset"))}
                          >
                            {t("keyChangeReset")}
                          </button>
                        </span>
                        <span>{t("keyChangeUnanswered")}</span>
                      </span>
                    ) : formerKeys.length > 0 ? (
                      <span>
                        {t("formerKeys", { keys: formerKeys.join(", ") })}{" "}
                        <button
                          type="button"
                          className="aq-forget"
                          title={t("keyChangeResetHint", { from: formerKeys.join(", ") })}
                          onClick={() => editQuest((q) => chooseKeyChange(q, "reset"))}
                        >
                          {t("forgetFormerKeys")}
                        </button>
                      </span>
                    ) : undefined
                  }
                >
                  <input
                    className="input aq-mono"
                    value={quest.key}
                    onFocus={() => {
                      keyBefore.current = quest.key;
                    }}
                    onChange={(e) =>
                      editQuest((q) => {
                        q.key = typedKey(e.target.value);
                      })
                    }
                    onBlur={() => {
                      const final = slugKey(quest.key);
                      const from = keyBefore.current;
                      if (final !== quest.key || from !== final)
                        editQuest((q) => {
                          q.key = final;
                          // The key the file has: the view asks what becomes of its progress
                          // (`undecidedKey`). One left while open may have been published.
                          if (from !== q.savedKey) keepOldKey(q, from);
                        });
                    }}
                  />
                </Field>
              </div>
              <div className="aq-row aq-top aq-wrap">
                <Field label={t("giverNpc")}>
                  <input
                    className="input aq-mono"
                    value={giverNpc}
                    onChange={(e) => setGiver("npc", e.target.value)}
                  />
                </Field>
                {giverNpc && (
                  <Field label={t("giverConversation")}>
                    <input
                      className="input aq-mono"
                      value={typeof giver.conversation === "string" ? giver.conversation : ""}
                      onChange={(e) => setGiver("conversation", e.target.value)}
                    />
                  </Field>
                )}
              </div>
              {giverNpc && (
                <LineField
                  ctx={ctx}
                  label={t("giverLine")}
                  value={giver.line}
                  onChange={(next) =>
                    editQuest((q) => {
                      const g = { ...giver };
                      setOrDelete(g, "line", next);
                      q.rest.giver = g;
                    })
                  }
                />
              )}
              {giverNpc && distributed && <span className="aq-warn">{t("giverDistributed")}</span>}
            </div>
          )}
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
