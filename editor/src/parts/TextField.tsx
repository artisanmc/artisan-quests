import { LocalizedField, MiniMessageInput, projectLangs, textValues } from "@artisan/editor-sdk";
import { type Ctx } from "../editing";
import { type Text } from "../model";

/**
 * A translatable text, the way Artisan edits every one (`LocalizedField`): the content
 * language's text, the default language's as a placeholder when it has none, and the
 * translations toggle unfolding every language in place.
 */
export function TextField({
  ctx,
  label,
  node,
  multiline,
  rows,
  bare,
  placeholder,
}: {
  ctx: Ctx;
  label: string;
  node: Text;
  multiline?: boolean;
  rows?: number;
  /** No label row: the text is written where it reads (a quest's title, a stage's). */
  bare?: boolean;
  placeholder?: string;
}) {
  const langs = projectLangs(ctx.project);
  return (
    <LocalizedField
      className="aq-field"
      label={label}
      langs={langs}
      activeLang={ctx.lang}
      defaultLang={langs[0] ?? ctx.lang}
      values={textValues(ctx.project, node.key)}
      onChange={(lang, value) => ctx.edit(() => {}, [{ key: node.key, lang, value }])}
      inline={bare}
      renderEditor={(e) => (
        <MiniMessageInput
          value={e.value}
          onChange={e.onChange}
          placeholder={e.fallback ?? placeholder}
          multiline={multiline}
          rows={multiline ? rows : undefined}
          aria-label={e.label}
        />
      )}
    />
  );
}
