import { type Ctx } from "../editing";
import { type QuestGroup } from "../model";
import { NumberField } from "../parts/NumberField";
import { Seg } from "../parts/Seg";
import { setOrDelete } from "../parts/lists";
import { strategyChoice } from "./distribution";

const TRIGGERS = ["actor_load", "period_reset", "quest_complete"] as const;

/** How the group hands its quests out: in order or at random, how many, when. */
export function DistributionBlock({ ctx: { t, edit }, group }: { ctx: Ctx; group: QuestGroup }) {
  const choice = strategyChoice(group.distribution);
  const ordered = choice === "ordered";
  const triggers = Array.isArray(group.distribution.triggers)
    ? (group.distribution.triggers as string[])
    : [];
  return (
    <div className="aq-block">
      <span className="aq-eyebrow">{t("distribution")}</span>
      <div className="aq-field">
        <span className="field-label">{t("strategy")}</span>
        <Seg
          label={t("strategy")}
          value={choice}
          options={(["none", "ordered", "random"] as const).map((s) => ({
            value: s,
            label: t(`strategy.${s}`),
          }))}
          onChange={(s) =>
            edit((g) => {
              // A group already in order keeps the name its file wrote.
              if (s === "ordered" && strategyChoice(g.distribution) === "ordered") return;
              g.distribution.strategy = s === "ordered" ? "sequential" : s;
            })
          }
        />
      </div>
      {!ordered && (
        <>
          <div className="aq-row">
            <NumberField
              label={t("amount")}
              value={group.distribution.amount}
              onChange={(v) => edit((g) => setOrDelete(g.distribution, "amount", v))}
            />
            <NumberField
              label={t("maxActive")}
              value={group.limits.max_active}
              onChange={(v) => edit((g) => setOrDelete(g.limits, "max_active", v))}
            />
          </div>
          <div className="aq-field">
            <span className="field-label">{t("triggers")}</span>
            {TRIGGERS.map((trigger) => (
              <label key={trigger} className="aq-check">
                <input
                  type="checkbox"
                  checked={triggers.includes(trigger)}
                  onChange={(e) =>
                    edit((g) => {
                      const list = (
                        Array.isArray(g.distribution.triggers) ? g.distribution.triggers : []
                      ) as string[];
                      const next = e.target.checked
                        ? [...list, trigger]
                        : list.filter((x) => x !== trigger);
                      setOrDelete(g.distribution, "triggers", next.length ? next : undefined);
                    })
                  }
                />
                {t(`trigger.${trigger}`)}
              </label>
            ))}
          </div>
        </>
      )}
      <NumberField
        label={t("questsPerPeriod")}
        placeholder={t("noLimit")}
        value={group.limits.max_per_period}
        onChange={(v) => edit((g) => setOrDelete(g.limits, "max_per_period", v))}
      />
      {!ordered && (
        <div className="aq-row">
          <label className="aq-check">
            <input
              type="checkbox"
              checked={group.rotation.enabled === true}
              onChange={(e) =>
                edit((g) => setOrDelete(g.rotation, "enabled", e.target.checked ? true : undefined))
              }
            />
            {t("rotationEnabled")}
          </label>
          {group.rotation.enabled === true ? (
            <NumberField
              label={t("rotationsPerPeriod")}
              placeholder={t("noLimit")}
              value={group.rotation.max_per_period}
              onChange={(v) => edit((g) => setOrDelete(g.rotation, "max_per_period", v))}
            />
          ) : null}
        </div>
      )}
    </div>
  );
}
