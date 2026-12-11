import { Button, newTextKey, useOptionList } from "@artisan/editor-sdk";
import { EventsSection } from "../chains/EventsSection";
import { type Ctx } from "../editing";
import { type QuestGroup, type Raw, HOOKS, asMap, freeKey, slugKey } from "../model";
import { Field } from "../parts/Field";
import { NumberField } from "../parts/NumberField";
import { RemoveButton } from "../parts/RemoveButton";
import { Seg } from "../parts/Seg";
import { TextField } from "../parts/TextField";
import { setOrDelete } from "../parts/lists";
import { actorChoices } from "../questList";
import { ResetField } from "./ResetField";
import { actorLabel, ACTOR_TYPES, strategyChoice } from "./distribution";

const TRIGGERS = ["actor_load", "period_reset", "quest_complete"] as const;

export function GroupSettings({ ctx, group }: { ctx: Ctx; group: QuestGroup }) {
  const { t, edit, project, lang } = ctx;
  const choice = strategyChoice(group.distribution);
  const ordered = choice === "ordered";
  const triggers = Array.isArray(group.distribution.triggers)
    ? (group.distribution.triggers as string[])
    : [];
  const perTier = (group.distribution.tiers ?? {}) as Record<string, unknown>;
  const declaredActors = useOptionList(ACTOR_TYPES)?.map((o) => o.value);
  const actors = actorChoices(project, group.actorType, declaredActors);
  const unknownActor =
    !!declaredActors?.length && !!group.actorType && !declaredActors.includes(group.actorType);

  return (
    <div className="aq-settings">
      <div className="aq-block">
        <span className="aq-eyebrow">{t("identity")}</span>
        <TextField ctx={ctx} label={t("title")} node={group.title} />
        <TextField ctx={ctx} label={t("description")} node={group.description} multiline />
        <div className="aq-field">
          <span className="field-label">{t("actorType")}</span>
          <Seg
            label={t("actorType")}
            value={group.actorType}
            options={actors.map((a) => ({ value: a, label: actorLabel(t, a) }))}
            onChange={(a) =>
              edit((g) => {
                g.actorType = a;
              })
            }
          />
          {unknownActor && (
            <span className="aq-warn">{t("actorUnknown", { type: group.actorType })}</span>
          )}
        </div>
      </div>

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

      <div className="aq-block">
        <span className="aq-eyebrow">{t("reset")}</span>
        <ResetField ctx={ctx} group={group} />
      </div>

      <div className="aq-block">
        <div className="aq-block-head">
          <span className="aq-eyebrow">{t("tiers")}</span>
          <Button
            size="sm"
            variant="ghost"
            onClick={() =>
              edit((g) => {
                g.tiers.push({
                  key: freeKey(
                    "tier",
                    g.tiers.map((x) => x.key),
                  ),
                  title: { key: newTextKey() },
                  rest: {},
                });
              })
            }
          >
            + {t("addTier")}
          </Button>
        </div>
        {group.tiers.map((tier, i) => (
          <div key={tier.key} className="aq-tier">
            <TextField ctx={ctx} label={t("title")} node={tier.title} />
            <Field label={t("tierKey")}>
              <input
                className="input aq-mono"
                defaultValue={tier.key}
                onBlur={(e) => {
                  const next = slugKey(e.target.value);
                  if (next === tier.key) return;
                  edit((g) => {
                    const key = freeKey(
                      next,
                      g.tiers.map((x) => x.key),
                    );
                    g.tiers[i]!.key = key;
                    for (const q of g.quests) if (q.tier === tier.key) q.tier = key;
                    const map = g.distribution.tiers as Raw | undefined;
                    if (map && tier.key in map) {
                      map[key] = map[tier.key];
                      delete map[tier.key];
                    }
                  });
                }}
              />
            </Field>
            {!ordered && (
              <NumberField
                label={t("perTier")}
                value={perTier[tier.key]}
                onChange={(v) =>
                  edit((g) => {
                    const map = { ...((g.distribution.tiers ?? {}) as Raw) };
                    setOrDelete(map, tier.key, v);
                    setOrDelete(g.distribution, "tiers", Object.keys(map).length ? map : undefined);
                  })
                }
              />
            )}
            <RemoveButton
              t={t}
              label={t("remove")}
              sure={!group.quests.some((q) => q.tier === tier.key)}
              onRemove={() =>
                edit((g) => {
                  g.tiers.splice(i, 1);
                })
              }
            />
          </div>
        ))}
        {group.tiers.length === 0 && <span className="aq-mut">{t("noTier")}</span>}
      </div>

      <div className="aq-block is-wide">
        <EventsSection
          key={group.id}
          ctx={ctx}
          title={t("hooks")}
          hooks={HOOKS}
          label={(hook) => t(`hook.${hook}`)}
          value={group.rest.actions}
          onChange={(hook, next) =>
            edit((g) => {
              const map = { ...asMap(g.rest.actions) };
              setOrDelete(map, hook, next);
              setOrDelete(g.rest, "actions", Object.keys(map).length ? map : undefined);
            })
          }
        />
      </div>
    </div>
  );
}
