/**
 * Merges registry layers left to right (later layer wins, same as object spread).
 * Returns a plain object on purpose: callers use `key in registry` and `registry[key]`.
 * In development a key present in more than one layer throws, unless it is listed in
 * `allowOverrides`. Production builds skip the check.
 */
export function mergeRegistries<V>(
  name: string,
  layers: ReadonlyArray<Readonly<Record<string, V>>>,
  options?: { allowOverrides?: ReadonlyArray<string> },
): Record<string, V> {
  if (process.env.NODE_ENV !== "production") {
    const allowed = new Set(options?.allowOverrides ?? []);
    const seen = new Map<string, number>();
    const duplicates = new Map<string, number[]>();
    layers.forEach((layer, index) => {
      for (const key of Object.keys(layer)) {
        const first = seen.get(key);
        if (first === undefined) {
          seen.set(key, index);
        } else if (!allowed.has(key)) {
          const found = duplicates.get(key) ?? [first];
          found.push(index);
          duplicates.set(key, found);
        }
      }
    });
    if (duplicates.size > 0) {
      const keys = [...duplicates.keys()].join(", ");
      const indexes = [...new Set([...duplicates.values()].flat())].sort((a, b) => a - b).join(", ");
      throw new Error(`[visuals] duplicate key(s) in ${name}: ${keys} (layers ${indexes})`);
    }
  }

  const merged: Record<string, V> = {};
  for (const layer of layers) Object.assign(merged, layer);
  return merged;
}
