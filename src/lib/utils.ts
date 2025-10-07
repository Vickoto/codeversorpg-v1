import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// 🔧 Fusión de clases Tailwind
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// 🧬 Clon profundo seguro
export function deepCopy<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}
