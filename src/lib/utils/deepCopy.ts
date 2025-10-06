// src/lib/utils/deepCopy.ts
// 🧠 Regla Sagrada: Nada entra, nada sale. Cada entidad debe clonarse antes de mutar.

export function deepCopy<T>(obj: T): T {
  if (obj === null || typeof obj !== "object") return obj;
  // @ts-ignore
  if (Array.isArray(obj)) return obj.map((i) => deepCopy(i)) as T;
  const cloned: any = {};
  for (const key in obj) {
    cloned[key] = deepCopy((obj as any)[key]);
  }
  return cloned;
}
