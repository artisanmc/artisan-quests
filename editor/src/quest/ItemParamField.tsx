import { ItemInput, type ItemComparisonWire } from "@artisan/editor-sdk";
import { type T } from "../i18n";
import { type Raw } from "../model";
import { itemValue, type ParamSpec, writeItemParam } from "../objectives";
import { Field } from "../parts/Field";

/**
 * An objective's item: the whole item of menus (vanilla, custom or captured item, name, lore,
 * enchantments…) and the criteria a player's item is compared on (`match`), ticked by default
 * from the item. Empty: any item. Replaces the legacy bare material on the first edit.
 */
export function ItemParamField({
  t,
  projectId,
  spec,
  params,
  onChange,
}: {
  t: T;
  projectId: string;
  spec: ParamSpec;
  params: Raw;
  onChange: (recipe: (params: Raw) => void) => void;
}) {
  const item = itemValue(params, spec);
  const match = Array.isArray(params.match) ? (params.match as ItemComparisonWire[]) : undefined;
  const write = (next: Raw | undefined, nextMatch: ItemComparisonWire[] | undefined) =>
    onChange((p) => writeItemParam(p, spec, next, nextMatch));
  return (
    <Field label={t(`param.${spec.name}` as Parameters<T>[0])}>
      <ItemInput
        projectId={projectId}
        value={item}
        match={match}
        onChange={(next) => write(next, match)}
        onMatchChange={(next) => write(item, next)}
      />
    </Field>
  );
}
