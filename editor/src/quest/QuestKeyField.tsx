import { useRef } from "react";
import { type Ctx, type EditQuest } from "../editing";
import {
  type Quest,
  type QuestGroup,
  chooseKeyChange,
  keepOldKey,
  oldKeysOf,
  slugKey,
  typedKey,
  undecidedKey,
} from "../model";
import { Field } from "../parts/Field";

export function QuestKeyField({
  ctx: { t },
  group,
  quest,
  keyTaken,
  editQuest,
}: { ctx: Ctx; group: QuestGroup; quest: Quest; keyTaken: boolean; editQuest: EditQuest }) {
  // The key the field had when it took the focus: the key the quest is leaving.
  const keyBefore = useRef(quest.key);
  const undecided = keyTaken ? null : undecidedKey(quest);
  const formerKeys = oldKeysOf(quest, new Set(group.quests.map((q) => q.key)));
  return (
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
  );
}
