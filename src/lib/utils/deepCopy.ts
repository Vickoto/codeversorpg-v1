// src/lib/utils/deepCopy.ts
// 🧠 Regla Sagrada: Nada entra, nada sale. Cada entidad debe clonarse antes de mutar.
// v3.0: Protección contra valores nulos o indefinidos.
export function deepClone<T>(obj: T): T {
  if (obj === null || obj === undefined) {
    // Si recibimos undefined o null, devolvemos el mismo valor sin intentar clonar
    return obj;
  }

  try {
    return JSON.parse(JSON.stringify(obj));
  } catch (e) {
    console.warn("⚠️ deepClone falló al intentar clonar:", e, obj);
    return obj; // fallback de seguridad
  }
}
