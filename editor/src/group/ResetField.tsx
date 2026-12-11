import { useUiLang } from "@artisan/editor-sdk";
import { useState } from "react";
import { type ResetPreset, isCronShape, nextCronRun, presetCron, readPreset, weekdays } from "../cron";
import { type Ctx } from "../editing";
import { type QuestGroup } from "../model";
import { Field } from "../parts/Field";
import { NumberField } from "../parts/NumberField";
import { Seg } from "../parts/Seg";
import { setOrDelete } from "../parts/lists";

const BROWSER_ZONE = (() => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return "";
  }
})();

/** When the cron next fires, in the browser's clock: "Sun 19 Oct, 04:00". */
function nextRunLabel(cron: string, lang: string): string | null {
  const next = nextCronRun(cron, new Date());
  if (!next) return null;
  try {
    return new Intl.DateTimeFormat(lang, {
      weekday: "short",
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(next);
  } catch {
    return next.toLocaleString();
  }
}

/**
 * When the period resets: never, every day, week or month at a time, or a cron written by
 * hand. The file only ever holds the cron; a preset is the cron it writes.
 */
export function ResetField({ ctx, group }: { ctx: Ctx; group: QuestGroup }) {
  const { t, edit } = ctx;
  const uiLang = useUiLang();
  const cron = typeof group.reset.cron === "string" ? group.reset.cron : "";
  const read = readPreset(cron);
  // "Cron…" picked on an expression a preset also says: stays in hand-written mode.
  const [byHand, setByHand] = useState(false);
  const preset: ResetPreset = byHand && cron !== "" ? { kind: "custom" } : read;
  const timezone = typeof group.reset.timezone === "string" ? group.reset.timezone : "";
  const nextRun = cron && isCronShape(cron) ? nextRunLabel(cron, uiLang) : null;
  const write = (next: ResetPreset) => {
    const value = presetCron(next);
    if (value !== null) edit((g) => setOrDelete(g.reset, "cron", value));
  };
  const time = "time" in preset ? preset.time : "04:00";
  const pick = (kind: ResetPreset["kind"]) => {
    setByHand(kind === "custom");
    if (kind === "never") write({ kind });
    else if (kind === "daily") write({ kind, time });
    else if (kind === "weekly") write({ kind, time, day: 1 });
    else if (kind === "monthly") write({ kind, time, day: 1 });
    else if (cron === "") edit((g) => setOrDelete(g.reset, "cron", "0 4 * * *"));
  };

  return (
    <>
      <Seg
        label={t("reset")}
        value={preset.kind}
        options={(["never", "daily", "weekly", "monthly", "custom"] as const).map((kind) => ({
          value: kind,
          label: t(`reset.${kind}`),
        }))}
        onChange={pick}
      />
      {preset.kind !== "never" && (
        <div className="aq-row aq-reset">
          {preset.kind === "weekly" && (
            <Field label={t("resetDay")}>
              <select
                className="select"
                value={preset.day}
                onChange={(e) => write({ ...preset, day: Number(e.target.value) })}
              >
                {[1, 2, 3, 4, 5, 6, 0].map((d) => (
                  <option key={d} value={d}>
                    {weekdays(uiLang)[d]}
                  </option>
                ))}
              </select>
            </Field>
          )}
          {preset.kind === "monthly" && (
            <NumberField
              label={t("resetDayOfMonth")}
              value={preset.day}
              onChange={(v) => write({ ...preset, day: v ?? 1 })}
            />
          )}
          {preset.kind === "custom" ? (
            <Field
              label={t("cron")}
              hint={
                isCronShape(cron) ? undefined : <span className="aq-err">{t("cronInvalid")}</span>
              }
            >
              <input
                className="input aq-mono"
                value={cron}
                placeholder="0 4 * * *"
                onChange={(e) => edit((g) => setOrDelete(g.reset, "cron", e.target.value))}
              />
            </Field>
          ) : (
            <Field label={t("resetTime")}>
              <input
                className="input"
                type="time"
                value={preset.time}
                onChange={(e) => e.target.value && write({ ...preset, time: e.target.value })}
              />
            </Field>
          )}
        </div>
      )}
      {/* A zone written in the file (the editor does not set one) still applies. */}
      {cron && isCronShape(cron) && (timezone || nextRun) && (
        <span className="aq-ok">
          {timezone && timezone !== BROWSER_ZONE ? timezone : nextRun ? t("nextRun", { when: nextRun }) : ""}
        </span>
      )}
    </>
  );
}
