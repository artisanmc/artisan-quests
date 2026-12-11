import { type ReactNode } from "react";

export function Field({
  label,
  children,
  hint,
  title,
}: { label: string; children: ReactNode; hint?: ReactNode; title?: string }) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: the control is the child
    <label className="aq-field" title={title}>
      <span className="field-label">{label}</span>
      {children}
      {hint}
    </label>
  );
}
