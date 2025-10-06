// src/lib/utils/deepCopy.ts
export function deepCopy<T>(obj: T): T {
  // Usa structuredClone si está disponible (navegador moderno / Node)
  if (typeof (globalThis as any).structuredClone === "function") {
    return (globalThis as any).structuredClone(obj);
  }

  // Fallback seguro (no maneja funciones ni referencias circulares)
  return JSON.parse(JSON.stringify(obj)) as T;
}
