import { useUiLang } from "@artisan/editor-sdk";
import { describeCron } from "../cron";
import { type Ctx } from "../editing";
import { type QuestGroup, asMap } from "../model";
import { Chip } from "../parts/Chip";
import { actorLabel, strategyChoice } from "./distribution";

/** The folded settings said in a few chips: who plays, how quests come, when they reset. */
export function GroupChips({ ctx, group }: { ctx: Ctx; group: QuestGroup }) {
  const { t } = ctx;
  const uiLang = useUiLang();
  const cron = typeof group.reset.cron === "string" ? group.reset.cron : "";
  const choice = strategyChoice(group.distribution);
  const events = Object.keys(asMap(group.rest.actions)).length;
  const words = cron ? (describeCron(cron, uiLang) ?? cron) : t("noReset");
  return (
    <span className="aq-chips">
      <Chip>{actorLabel(t, group.actorType)}</Chip>
      {choice && <Chip>{t(`strategy.${choice}`)}</Chip>}
      <Chip>{words.charAt(0).toUpperCase() + words.slice(1)}</Chip>
      {group.tiers.length > 0 && <Chip>{t("tierCount", { count: group.tiers.length })}</Chip>}
      {events > 0 && <Chip>{t("eventCount", { count: events })}</Chip>}
    </span>
  );
}
