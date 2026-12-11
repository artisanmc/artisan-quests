/** One choice among a few, all visible: the buttons of a radio group. */
export function Seg<V extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: V | "";
  options: readonly { value: V; label: string }[];
  onChange: (value: V) => void;
}) {
  return (
    <div className="aq-seg" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          className={`aq-opt${value === o.value ? " is-on" : ""}`}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
