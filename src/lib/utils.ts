import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// 🔁 Nueva función esencial
export function deepCopy<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

export function getCurrentDate(): string {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}
