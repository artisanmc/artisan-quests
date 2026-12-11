import { McText, mcWrap, textValue } from "@artisan/editor-sdk";
import { type Ctx } from "../editing";
import { type Quest } from "../model";
import { objectiveLine } from "../questBoard";

/** The tooltip's width in Minecraft pixels: lines wrap there, as lore does in game. */
const PREVIEW_WIDTH = 170;

const PREVIEW_GRAY = { color: "#aaaaaa", italic: false };
const PREVIEW_WHITE = { color: "#ffffff", italic: false };

/**
 * The quest as an item tooltip draws it in game: its title, its description line by line with
 * its colours, then each stage's objectives at 0. A menu may lay a quest out otherwise; this
 * shows the texts as the client renders them.
 */
export function Preview({ ctx, quest }: { ctx: Ctx; quest: Quest }) {
  const { t, project, lang } = ctx;
  const wrap = (source: string) =>
    source.split("\n").flatMap((line) => (line === "" ? [""] : mcWrap(line, PREVIEW_WIDTH)));
  const title = textValue(project, quest.title.key, lang) || quest.key;
  const description = textValue(project, quest.description.key, lang);
  const staged = quest.stages.length > 1;
  return (
    <div className="aq-preview">
      <div className="aq-preview-frame">
        <McText source={wrap(title).join("\n")} defaults={PREVIEW_WHITE} scale={2} />
        {description && (
          <McText source={wrap(description).join("\n")} defaults={PREVIEW_GRAY} scale={2} />
        )}
        {quest.stages.map((s, si) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: stages are listed in order
          <div key={si} className="aq-preview-stage">
            {staged && (
              <McText
                source={wrap(textValue(project, s.title.key, lang) || t("stage", { n: si + 1 })).join("\n")}
                defaults={PREVIEW_WHITE}
                scale={2}
              />
            )}
            {s.objectives.length > 0 && (
              <McText
                source={s.objectives.flatMap((o) => wrap(`• ${objectiveLine(t, o)}`)).join("\n")}
                defaults={PREVIEW_GRAY}
                scale={2}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
