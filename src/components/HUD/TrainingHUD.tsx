
/**
 * ────────────────────────────────────────────────
 *  🌌 Codeverso - HUD del Crisol de Pruebas
 *  Archivo: src/components/HUD/TrainingHUD.tsx
 * ────────────────────────────────────────────────
 *  Orquesta el panel de diagnóstico y los elementos
 *  visuales del HUD. Ahora se alimenta directamente
 *  desde el Corazón del Crisol (simulation-core) a
 *  través del hook useSimulation.
 *  v2.0: Se purga el contador de ciclo para evitar duplicados.
 */

"use client";

import { DiagnosticPanel } from "@/components/HUD/DiagnosticPanel";
import { useSimulation } from "@/hooks/useSimulation";

export function TrainingHUD() {
  const { snapshot } = useSimulation();

  // Protección ante carga inicial
  if (!snapshot) {
    return (
      <div className="fixed bottom-4 right-4 p-4 rounded-2xl bg-black/40 text-amber-200 text-sm">
        Sincronizando con el Crisol...
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 flex flex-col items-end gap-4 z-50">
      {/* Panel de diagnóstico plegable */}
      <DiagnosticPanel />
    </div>
  );
}
