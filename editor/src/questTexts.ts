import { newTextKey, type DocumentParseContext } from "@artisan/editor-sdk";
import type { Raw, Text } from "./model";

export function asString(value: unknown): string {
  return typeof value === "string" || typeof value === "number" || typeof value === "boolean"
    ? String(value)
    : "";
}

export function questTexts(ctx: DocumentParseContext) {
  const translatableKeys: string[] = [];
  const mapsAsRead: Record<string, Record<string, string>> = {};
  const i18nKeys: Record<string, Record<string, string>> = {};

  // Same three shapes as every Artisan text site (ADR `field-local-translations`).
  function text(raw: unknown): Text {
    if (raw && typeof raw === "object" && !Array.isArray(raw)) {
      const key = newTextKey();
      const langs: Record<string, string> = {};
      for (const [lang, v] of Object.entries(raw as Raw)) langs[lang] = asString(v);
      i18nKeys[key] = langs;
      if (Object.keys(langs).some((lang) => lang !== ctx.lang)) {
        translatableKeys.push(key);
        mapsAsRead[key] = { ...langs };
      }
      return { key };
    }
    const ref = typeof raw === "string" ? /^\{i18n:(.+)\}$/.exec(raw) : null;
    if (ref) {
      translatableKeys.push(ref[1]!);
      const tr = ctx.translations?.[ref[1]!];
      if (tr) i18nKeys[ref[1]!] = { ...tr };
      return { key: ref[1]! };
    }
    const key = newTextKey();
    i18nKeys[key] = raw == null || raw === "" ? {} : { [ctx.lang]: asString(raw) };
    return { key };
  }

  return { text, i18nKeys, translatableKeys, mapsAsRead };
}
