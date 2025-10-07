import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * 🔹 Fusiona clases Tailwind de forma segura.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * 🔹 deepCopy
 * Clona profundamente cualquier objeto o arreglo,
 * preservando la regla sagrada “Nada entra, nada sale”.
 */
export function deepCopy<T>(obj: T): T {
  if (obj === null || typeof obj !== "object") return obj;

  // Si es un arreglo, clonamos elemento por elemento
  if (Array.isArray(obj)) {
    return obj.map((item) => deepCopy(item)) as T;
  }

  // Si es un objeto, clonamos cada propiedad
  const cloned: any = {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      cloned[key] = deepCopy((obj as any)[key]);
    }
  }
  return cloned;
}

// 📅 Fecha formateada (ES - Chile)
export function getCurrentDate() {
  const now = new Date();
  return now.toLocaleDateString("es-CL", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
