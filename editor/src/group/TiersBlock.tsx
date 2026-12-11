import { Button, newTextKey } from "@artisan/editor-sdk";
import { type Ctx } from "../editing";
import { type QuestGroup, type Raw, freeKey, slugKey } from "../model";
import { Field } from "../parts/Field";
import { NumberField } from "../parts/NumberField";
import { RemoveButton } from "../parts/RemoveButton";
import { TextField } from "../parts/TextField";
import { setOrDelete } from "../parts/lists";
import { strategyChoice } from "./distribution";

/** The tiers of the group: their titles, their keys, how many quests of each are handed out. */
export function TiersBlock({ ctx, group }: { ctx: Ctx; group: QuestGroup }) {
  const { t, edit } = ctx;
  const ordered = strategyChoice(group.distribution) === "ordered";
  const perTier = (group.distribution.tiers ?? {}) as Record<string, unknown>;
  return (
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
  );
}
