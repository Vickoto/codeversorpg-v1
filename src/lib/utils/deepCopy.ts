
// src/lib/utils/deepCopy.ts
export function deepCopy<T>(obj: T): T {
  if (typeof (globalThis as any).structuredClone === "function") {
    return (globalThis as any).structuredClone(obj);
  }
  // fallback seguro
  return JSON.parse(JSON.stringify(obj)) as T;
}
