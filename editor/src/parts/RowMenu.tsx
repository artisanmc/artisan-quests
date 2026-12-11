import { type ReactNode, useEffect, useRef, useState } from "react";
import { Dots } from "./Dots";
import { IconButton } from "./IconButton";

/** The "⋯" of a row: a few actions in a small menu, closed by a click outside or Escape. */
export function RowMenu({
  label,
  children,
}: { label: string; children: (close: () => void) => ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // The page's own Escape (back to the collection) must not fire for a menu closing.
      e.preventDefault();
      setOpen(false);
    };
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey, true);
    };
  }, [open]);
  return (
    <div className="aq-menu-anchor" ref={ref}>
      <IconButton label={label} expanded={open} onClick={() => setOpen(!open)}>
        <Dots />
      </IconButton>
      {open && (
        <div className="aq-menu" role="menu">
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}
