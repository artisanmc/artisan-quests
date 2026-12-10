import { type Raw } from "../model";

export function setOrDelete(map: Raw, key: string, value: unknown) {
  if (value === undefined || value === "") delete map[key];
  else map[key] = value;
}

export function move<X>(list: X[], from: number, to: number) {
  if (to < 0 || to >= list.length) return;
  const [item] = list.splice(from, 1);
  list.splice(to, 0, item!);
}

/**
 * Row ids for a SortableList: a row's own key, suffixed by its index only when an earlier
 * row already holds that key (a hand-written file may repeat one).
 */
export function rowIds(keys: string[]): string[] {
  const seen = new Set<string>();
  return keys.map((key, i) => {
    const id = seen.has(key) ? `${key}#${i}` : key;
    seen.add(key);
    return id;
  });
}
