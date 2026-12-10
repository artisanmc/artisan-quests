import { type ReactElement, useState } from "react";
import { type Ctx } from "../editing";
import { type T } from "../i18n";
import { type Objective, slugKey, typedKey } from "../model";
import {
  OBJECTIVE_TYPES,
  type ParamSpec,
  defaultParams,
  missingParams,
  objectiveSpec,
  objectiveSubject,
  objectiveTarget,
} from "../objectives";
import { Chevron } from "../parts/Chevron";
import { Chip } from "../parts/Chip";
import { Field } from "../parts/Field";
import { IconButton } from "../parts/IconButton";
import { LineField } from "../parts/LineField";
import { setOrDelete } from "../parts/lists";
import { typeLabel } from "../questBoard";
import { ItemParamField } from "./ItemParamField";
import { ParamField } from "./ParamField";

/**
 * One objective: a line saying what it asks (`⛏ Break blocks · 64 × STONE`), which opens
 * its form. Its key, generated from the type, waits under the form's own chevron.
 */
export function ObjectiveRow({
  ctx,
  t,
  projectId,
  n,
  objective,
  open,
  onToggle,
  keyTaken,
  handle,
  onChange,
  onRename,
  onRemove,
}: {
  ctx: Ctx;
  t: T;
  projectId: string;
  n: string;
  objective: Objective;
  open: boolean;
  onToggle: () => void;
  keyTaken: boolean;
  handle: ReactElement;
  onChange: (recipe: (o: Objective) => void) => void;
  onRename: (key: string) => void;
  onRemove: () => void;
}) {
  const spec = objectiveSpec(objective.type);
  const params: ParamSpec[] = spec
    ? spec.params
    : Object.keys(objective.params).map((name) => ({ name, kind: "text" as const }));
  const target = objectiveTarget(objective.params);
  const subject = objectiveSubject(objective.type, objective.params);
  const missing = missingParams(objective.type, objective.params);
  const problem = keyTaken || missing.length > 0;
  const advanced = params.filter((p) => p.advanced);
  const [moreOpen, setMoreOpen] = useState(false);
  const showMore = moreOpen || keyTaken;
  const field = (p: ParamSpec) =>
    p.kind === "item" ? (
      <ItemParamField
        key={p.name}
        t={t}
        projectId={projectId}
        spec={p}
        params={objective.params}
        onChange={(recipe) => onChange((o) => recipe(o.params))}
      />
    ) : p.kind === "line" ? (
      <LineField
        key={p.name}
        ctx={ctx}
        label={t(`param.${p.name}` as Parameters<T>[0])}
        value={objective.params[p.name]}
        onChange={(v) => onChange((o) => setOrDelete(o.params, p.name, v))}
      />
    ) : (
      <ParamField
        key={p.name}
        t={t}
        spec={p}
        value={objective.params[p.name]}
        onChange={(v) => onChange((o) => setOrDelete(o.params, p.name, v))}
      />
    );

  return (
    <div className={`aq-obj${open ? " is-open" : ""}${problem ? " has-problem" : ""}`}>
      <div className="aq-obj-line">
        {handle}
        <button type="button" className="aq-obj-main" onClick={onToggle} aria-expanded={open}>
          {n && <span className="aq-obj-n">{n}</span>}
          <span className="aq-obj-icon" aria-hidden>
            {spec?.icon ?? "?"}
          </span>
          <span className="aq-obj-text">
            {typeLabel(t, objective.type)}
            {target !== undefined && <strong> · {String(target)}</strong>}
            {subject ? ` × ${subject}` : target !== undefined && spec ? ` × ${t("any")}` : ""}
          </span>
          {problem && (
            <Chip tone="warn">
              {keyTaken
                ? t("objectiveKeyTaken")
                : t("missing", {
                    fields: missing.map((m) => t(`param.${m}` as Parameters<T>[0])).join(", "),
                  })}
            </Chip>
          )}
          <Chevron open={open} />
        </button>
        <IconButton label={t("remove")} onClick={onRemove}>
          ×
        </IconButton>
      </div>
      {open && (
        <div className="aq-obj-form">
          <div className="aq-row aq-top aq-wrap">
            <Field label={t("type")}>
              <select
                className="select"
                value={objective.type}
                onChange={(e) =>
                  onChange((o) => {
                    o.type = e.target.value;
                    o.params = defaultParams(o.type);
                  })
                }
              >
                {OBJECTIVE_TYPES.map((s) => (
                  <option key={s.type} value={s.type}>
                    {s.icon} {t(`objective.${s.type}` as Parameters<T>[0])}
                  </option>
                ))}
                {!spec && <option value={objective.type}>{objective.type}</option>}
              </select>
            </Field>
            {params.filter((p) => !p.advanced).map(field)}
          </div>
          <button
            type="button"
            className="aq-fold-head is-inner"
            aria-expanded={showMore}
            onClick={() => setMoreOpen(!showMore)}
          >
            <Chevron open={showMore} />
            <span className="aq-fold-title">{t("more")}</span>
            {!showMore && (
              <Chip>
                <span className="aq-mono">{objective.key}</span>
              </Chip>
            )}
          </button>
          {showMore && (
            <div className="aq-row aq-top aq-wrap">
              {advanced.map(field)}
              <Field
                label={t("key")}
                title={t("objectiveKeyHint")}
                hint={keyTaken ? <span className="aq-err">{t("objectiveKeyTaken")}</span> : undefined}
              >
                <input
                  className="input aq-mono"
                  value={objective.key}
                  onChange={(e) => {
                    const key = typedKey(e.target.value);
                    onChange((o) => {
                      o.key = key;
                    });
                    onRename(key);
                  }}
                  onBlur={() => {
                    const final = slugKey(objective.key);
                    if (final !== objective.key) {
                      onChange((o) => {
                        o.key = final;
                      });
                      onRename(final);
                    }
                  }}
                />
              </Field>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
