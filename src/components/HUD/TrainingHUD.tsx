/**
 * ────────────────────────────────────────────────
 *  🌌 Codeverso - HUD del Crisol de Pruebas
 *  Archivo: src/components/HUD/TrainingHUD.tsx
 * ────────────────────────────────────────────────
 *  Orquesta el panel de diagnóstico y los elementos
 *  visuales del HUD. Ahora se alimenta directamente
 *  desde el Corazón del Crisol (simulation-core) a
 *  través del hook useSimulation.
 */

"use client";

import DiagnosticPanel from "@/components/HUD/DiagnosticPanel";

export function TrainingHUD() {
  return (
    <div className="fixed bottom-4 right-4 flex flex-col items-end gap-4 z-50">
      <DiagnosticPanel />
    </div>
  );
}
