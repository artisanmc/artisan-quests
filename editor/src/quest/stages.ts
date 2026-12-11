import { newTextKey } from "@artisan/editor-sdk";
import { type Stage } from "../model";

export function newStage(n: number): Stage {
  // `flow` written: a stage without it had no active objective before QuestStage read it as parallel.
  return {
    key: `stage_${n}`,
    title: { key: newTextKey() },
    flow: "parallel",
    objectives: [],
    rest: {},
  };
}
