import { type Ctx, type EditQuest } from "../editing";
import { givesAlone } from "../group/distribution";
import { type Quest, type QuestGroup, type Raw } from "../model";
import { Field } from "../parts/Field";
import { LineField } from "../parts/LineField";
import { setOrDelete } from "../parts/lists";

/** The NPC a quest is given by, as the quest's file holds it. */
export function giverOf(quest: Quest): Raw {
  return (
    quest.rest.giver && typeof quest.rest.giver === "object" ? quest.rest.giver : {}
  ) as Raw;
}

export function giverNpcOf(quest: Quest): string {
  const giver = giverOf(quest);
  return typeof giver.npc === "string" ? giver.npc : "";
}

export function GiverFields({
  ctx,
  group,
  quest,
  editQuest,
}: { ctx: Ctx; group: QuestGroup; quest: Quest; editQuest: EditQuest }) {
  const { t } = ctx;
  const giver = giverOf(quest);
  const setGiver = (field: "npc" | "conversation", value: string) =>
    editQuest((q) => {
      const next = { ...giver };
      setOrDelete(next, field, value.trim());
      if (typeof next.npc === "string" && next.npc !== "") q.rest.giver = next;
      else delete q.rest.giver;
    });
  const giverNpc = giverNpcOf(quest);
  const distributed = givesAlone(group.distribution);
  return (
    <>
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
    </>
  );
}
