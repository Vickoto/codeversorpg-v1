// src/lib/utils/deepCopy.ts
export function deepCopy<T>(obj: T): T {
  try {
    // @ts-ignore - structuredClone available in modern browsers/node 17+
    if (typeof structuredClone === "function") return structuredClone(obj);
  } catch {}
  // Fallback safe clone (no functions, no circular refs expected in game data)
  return JSON.parse(JSON.stringify(obj));
}
