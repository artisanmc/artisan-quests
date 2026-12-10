import { type ReactNode } from "react";

export function Chip({ tone, title, children }: { tone?: "ok" | "warn"; title?: string; children: ReactNode }) {
  return (
    <span className={`aq-chip${tone ? ` is-${tone}` : ""}`} title={title}>
      {children}
    </span>
  );
}
