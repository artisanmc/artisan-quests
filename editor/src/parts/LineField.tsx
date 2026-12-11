import { LocalizedField, MiniMessageInput, projectLangs } from "@artisan/editor-sdk";
import { type Ctx } from "../editing";
import { lineValues, withLine } from "../questList";

/**
 * What an NPC says, written where it is said (a giver, a `talk_npc`, a delivery): one text per
 * language, kept in the quest itself and not in the project's translations.
 */
export function LineField({
  ctx,
  label,
  value,
  onChange,
}: {
  ctx: Ctx;
  label: string;
  value: unknown;
  onChange: (next: Record<string, string> | undefined) => void;
}) {
  const langs = projectLangs(ctx.project);
  const defaultLang = langs[0] ?? ctx.lang;
  return (
    <span title={ctx.t("lineHint")} className="aq-grow">
      <LocalizedField
        className="aq-field"
        label={label}
        langs={langs}
        activeLang={ctx.lang}
        defaultLang={defaultLang}
        values={lineValues(value, defaultLang)}
        onChange={(lang, text) => onChange(withLine(value, defaultLang, lang, text))}
        renderEditor={(e) => (
          <MiniMessageInput
            value={e.value}
            onChange={e.onChange}
            placeholder={e.fallback}
            aria-label={e.label}
          />
        )}
      />
    </span>
  );
}
