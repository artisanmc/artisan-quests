import { type T } from "../i18n";
import { type Raw } from "../model";

/** Whether the group hands quests out by itself: it names a strategy other than `none`. */
export function givesAlone(distribution: Raw): boolean {
  const strategy = strategyOf(distribution);
  return strategy !== "" && strategy !== "none";
}

export function strategyOf(distribution: Raw): string {
  return typeof distribution.strategy === "string" ? distribution.strategy.toLowerCase() : "";
}

export function actorLabel(t: T, actorType: string): string {
  return actorType === "player" || actorType === "global" || actorType === "guild"
    ? t(`actor.${actorType}`)
    : actorType;
}

/** The server's list of actor types, declared by the plugin (`MsQuestsArtisanModule.ACTOR_TYPES`). */
export const ACTOR_TYPES = "quests:actor_types";

/** The three ways a group hands its quests out; `sequential` and `ladder` are both "in order". */
export function strategyChoice(distribution: Raw): "" | "none" | "ordered" | "random" {
  const strategy = strategyOf(distribution);
  if (strategy === "sequential" || strategy === "ladder") return "ordered";
  return strategy === "none" || strategy === "random" ? strategy : "";
}
