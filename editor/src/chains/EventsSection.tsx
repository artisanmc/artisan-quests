import { useState } from "react";
import { type Ctx } from "../editing";
import { asMap } from "../model";
import { Chevron } from "../parts/Chevron";
import { Chip } from "../parts/Chip";
import { RemoveButton } from "../parts/RemoveButton";
import { ChainField } from "./ChainField";

/**
 * The events of a group or a quest: only those with actions (or just added) are listed, each a
 * line that unfolds its chain; a select adds one of the others, which then leaves the select.
 */
export function EventsSection<H extends string>({
  ctx,
  title,
  hooks,
  label,
  value,
  onChange,
}: {
  ctx: Ctx;
  title: string;
  hooks: readonly H[];
  label: (hook: H) => string;
  value: unknown;
  onChange: (hook: H, next: unknown[] | undefined) => void;
}) {
  const { t } = ctx;
  const map = asMap(value);
  // Added but still without actions: kept on screen, absent from the file until a step is added.
  const [added, setAdded] = useState<H[]>([]);
  const [openHook, setOpenHook] = useState<H | null>(null);
  const shown = hooks.filter((hook) => map[hook] != null || added.includes(hook));
  const free = hooks.filter((hook) => !shown.includes(hook));
  return (
    <>
      <div className="aq-block-head">
        <span className="aq-eyebrow">{title}</span>
        {free.length > 0 && (
          <select
            className="select aq-event-add"
            aria-label={t("addEvent")}
            value=""
            onChange={(e) => {
              const hook = free.find((h) => h === e.target.value);
              if (!hook) return;
              setAdded((list) => [...list, hook]);
              setOpenHook(hook);
            }}
          >
            <option value="">+ {t("addEvent")}</option>
            {free.map((hook) => (
              <option key={hook} value={hook}>
                {label(hook)}
              </option>
            ))}
          </select>
        )}
      </div>
      {shown.map((hook) => {
        const open = openHook === hook;
        const steps = Array.isArray(map[hook]) ? (map[hook] as unknown[]).length : map[hook] ? 1 : 0;
        return (
          <div key={hook} className={`aq-line${open ? " is-open" : ""}`}>
            <div className="aq-line-head">
              <button
                type="button"
                className="aq-line-main"
                aria-expanded={open}
                onClick={() => setOpenHook(open ? null : hook)}
              >
                <Chevron open={open} />
                <span className="aq-line-text">{label(hook)}</span>
                {steps > 0 && (
                  <Chip>{steps === 1 ? t("actionCountOne") : t("actionCount", { count: steps })}</Chip>
                )}
              </button>
              <RemoveButton
                t={t}
                label={t("removeEvent")}
                sure={steps === 0}
                onRemove={() => {
                  setAdded((list) => list.filter((h) => h !== hook));
                  onChange(hook, undefined);
                }}
              />
            </div>
            {open && (
              <div className="aq-line-body">
                <ChainField ctx={ctx} value={map[hook]} onChange={(next) => onChange(hook, next)} />
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}
