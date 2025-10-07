import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// 🔁 Copia profunda para preservar inmutabilidad
export function deepCopy<T>(obj: T): T {
  if (obj === null || typeof obj !== "object") return obj;
  try {
    return JSON.parse(JSON.stringify(obj));
  } catch {
    if (Array.isArray(obj)) {
      return (obj.map((i) => deepCopy(i)) as unknown) as T;
    }
    const out: any = {};
    for (const k of Object.keys(obj as any)) {
      out[k] = deepCopy((obj as any)[k]);
    }
    return out;
  }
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