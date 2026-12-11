import { Field } from "./Field";

function asNumber(value: unknown): string {
  return typeof value === "number" ? String(value) : typeof value === "string" ? value : "";
}

/** A whole number written into `map[key]`; cleared, the key leaves the map. */
export function NumberField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: unknown;
  onChange: (v: number | undefined) => void;
  placeholder?: string;
}) {
  return (
    <Field label={label}>
      <input
        className="input"
        type="number"
        min={0}
        step={1}
        value={asNumber(value)}
        placeholder={placeholder}
        onChange={(e) => {
          const raw = e.target.value.trim();
          onChange(raw === "" ? undefined : Math.max(0, Math.trunc(Number(raw))));
        }}
      />
    </Field>
  );
}
