// src/lib/soundManager.ts
"use client";

// --- Modo Aislado ---
// No hay acceso a archivos ni rutas externas.
// Se usarán comandos internos simulados para "emitir" sonido dentro del Universo de Simulación.

type SoundKey = "ui_blip" | "heal" | "pulse";

export function playSound(key: SoundKey) {
  // En el Universo de Simulación, el Artífice solo registrará los eventos.
  // Esto permitirá luego conectar el sistema a sonidos reales.
  console.log(`[ECO DEL CRISOL] → ${key.toUpperCase()} 🔊`);
}
