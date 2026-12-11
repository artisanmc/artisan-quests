import { Button } from "@artisan/editor-sdk";
import { useState } from "react";
import { type T } from "../i18n";
import { IconButton } from "./IconButton";

/**
 * Removes something that holds work (a quest, a stage with objectives): the first click asks,
 * the second removes. Something empty goes at once (`sure`).
 */
export function RemoveButton({
  t,
  label,
  sure,
  onRemove,
}: { t: T; label: string; sure?: boolean; onRemove: () => void }) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <IconButton label={label} onClick={() => (sure ? onRemove() : setAsking(true))}>
        ×
      </IconButton>
    );
  }
  return (
    <span className="aq-confirm">
      <Button size="sm" variant="ghost" onClick={() => setAsking(false)}>
        {t("cancel")}
      </Button>
      <button type="button" className="aq-danger" onClick={onRemove}>
        {t("remove")}
      </button>
    </span>
  );
}
