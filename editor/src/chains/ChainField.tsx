import { ActionChainEditor } from "@artisan/editor-sdk";
import { type Ctx } from "../editing";
import { joinChain, legacyLabel, splitChain } from "../model";
import { IconButton } from "../parts/IconButton";

/**
 * An action chain of the group (a hook, a quest's rewards) in the editor's chain editor.
 * Steps still in the MSQuests format stay apart, listed as they are (see `splitChain`).
 */
export function ChainField({
  ctx,
  value,
  onChange,
}: { ctx: Ctx; value: unknown; onChange: (next: unknown[] | undefined) => void }) {
  const { chain, legacy } = splitChain(value);
  return (
    <div className="aq-chain">
      <ActionChainEditor
        projectId={ctx.projectId}
        value={chain}
        onChange={(next) => onChange(joinChain(next, legacy))}
      />
      {legacy.length > 0 && (
        <div className="aq-legacy" title={ctx.t("legacySteps")}>
          {legacy.map((step, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: a step has no identity
            <div key={i} className="aq-legacy-row">
              <code>{legacyLabel(step)}</code>
              <IconButton
                label={ctx.t("remove")}
                onClick={() => onChange(joinChain(chain, legacy.filter((_, j) => j !== i)))}
              >
                ×
              </IconButton>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
