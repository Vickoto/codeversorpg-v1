// src/lib/utils/deepCopy.ts
// 🧠 Regla Sagrada: Nada entra, nada sale. Cada entidad debe clonarse antes de mutar.
// v2.0: Simplificado por orden del Arquitecto para máxima robustez.
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}
