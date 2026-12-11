import { textValue } from "@artisan/editor-sdk";
import { useState } from "react";
import { type Ctx, type EditQuest } from "../editing";
import { type Quest, type QuestGroup } from "../model";
import { Chevron } from "../parts/Chevron";
import { Chip } from "../parts/Chip";
import { Field } from "../parts/Field";
import { plainText } from "../questBoard";
import { GiverFields, giverNpcOf } from "./GiverFields";
import { QuestKeyField } from "./QuestKeyField";

const DURATION = /^(\d+|(\d+[dhms])+)$/;

/** The folded settings of a quest: its tier, duration, key and giver. */
export function QuestSettings({
  ctx,
  group,
  index,
  editQuest,
}: { ctx: Ctx; group: QuestGroup; index: number; editQuest: EditQuest }) {
  const { t, project, lang } = ctx;
  const quest: Quest = group.quests[index]!;
  const keyTaken = group.quests.some((q, i) => i !== index && q.key === quest.key);
  const durationBad =
    quest.duration !== "" && !DURATION.test(quest.duration.replace(/\s/g, "").toLowerCase());
  const giverNpc = giverNpcOf(quest);
  const tier = group.tiers.find((x) => x.key === quest.tier);
  // A problem in the settings shows them: the fold never hides an error.
  const [settingsOpen, setSettingsOpen] = useState(false);
  const showSettings = settingsOpen || keyTaken || durationBad;
  return (
    <>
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
            <QuestKeyField ctx={ctx} group={group} quest={quest} keyTaken={keyTaken} editQuest={editQuest} />
          </div>
          <GiverFields ctx={ctx} group={group} quest={quest} editQuest={editQuest} />
        </div>
      )}
    </>
  );
}
