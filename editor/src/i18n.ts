import { createModuleI18n } from "@artisan/editor-sdk";
import { de } from "./locales/de";
import { en, type Key } from "./locales/en";
import { es } from "./locales/es";
import { fr } from "./locales/fr";
import { pl } from "./locales/pl";
import { pt } from "./locales/pt";
import { ru } from "./locales/ru";
import { zh } from "./locales/zh";

export type { Key } from "./locales/en";

export const dictionaries: Record<string, Partial<Record<Key, string>>> = { en, fr, es, pt, de, ru, pl, zh };

function labelsOf(key: Key): { en: string } & Record<string, string> {
  const labels = Object.fromEntries(Object.entries(dictionaries).map(([lang, dict]) => [lang, dict[key] ?? en[key]]));
  return { ...labels, en: en[key] };
}

export const LABELS = labelsOf("kindLabel");
export const COLLECTION_LABELS = labelsOf("collection");

export const useT = createModuleI18n<Key>({ en, fr, es, pt, de, ru, pl, zh });
export type T = ReturnType<typeof useT>;

/** The same strings outside a component (the board's callbacks), in `lang`. */
export function translator(lang: string): T {
  const dict = dictionaries[lang] ?? en;
  return (key, vars) => {
    const raw = dict[key] ?? en[key] ?? key;
    return vars ? raw.replace(/\{\{(\w+)\}\}/g, (all, name) => String(vars[name] ?? all)) : raw;
  };
}
