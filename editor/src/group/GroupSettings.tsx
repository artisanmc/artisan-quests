import { useOptionList } from "@artisan/editor-sdk";
import { EventsSection } from "../chains/EventsSection";
import { type Ctx } from "../editing";
import { type QuestGroup, HOOKS, asMap } from "../model";
import { Seg } from "../parts/Seg";
import { TextField } from "../parts/TextField";
import { setOrDelete } from "../parts/lists";
import { actorChoices } from "../questList";
import { DistributionBlock } from "./DistributionBlock";
import { ResetField } from "./ResetField";
import { TiersBlock } from "./TiersBlock";
import { actorLabel, ACTOR_TYPES } from "./distribution";

export function GroupSettings({ ctx, group }: { ctx: Ctx; group: QuestGroup }) {
  const { t, edit, project } = ctx;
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

      <DistributionBlock ctx={ctx} group={group} />

      <div className="aq-block">
        <span className="aq-eyebrow">{t("reset")}</span>
        <ResetField ctx={ctx} group={group} />
      </div>

      <TiersBlock ctx={ctx} group={group} />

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
