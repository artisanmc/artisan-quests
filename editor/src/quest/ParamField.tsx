import { MaterialInput } from "@artisan/editor-sdk";
import { type T } from "../i18n";
import { ENTITY_TYPES, type ParamSpec } from "../objectives";
import { Field } from "../parts/Field";
import { NumberField } from "../parts/NumberField";

export function ParamField({
  t,
  spec,
  value,
  onChange,
}: {
  t: T;
  spec: ParamSpec;
  value: unknown;
  onChange: (v: unknown) => void;
}) {
  const label = t(`param.${spec.name}` as Parameters<T>[0]);
  const text = typeof value === "string" || typeof value === "number" ? String(value) : "";
  if (spec.kind === "int") {
    return <NumberField label={label} value={value} onChange={onChange} />;
  }
  if (spec.kind === "material") {
    return (
      <Field label={label}>
        <MaterialInput
          value={text}
          placeholder={t("any")}
          aria-label={label}
          onChange={(v) => onChange(v.toUpperCase().replace(/\s+/g, "_"))}
        />
      </Field>
    );
  }
  const entity = spec.kind === "entity";
  return (
    <Field label={label}>
      <input
        className={`input${entity ? " aq-mono" : ""}`}
        list={entity ? "aq-entities" : undefined}
        value={text}
        placeholder={entity ? t("any") : ""}
        onChange={(e) =>
          onChange(entity ? e.target.value.toUpperCase().replace(/\s+/g, "_") : e.target.value)
        }
      />
      {entity && (
        <datalist id="aq-entities">
          {ENTITY_TYPES.map((e) => (
            <option key={e} value={e} />
          ))}
        </datalist>
      )}
    </Field>
  );
}
