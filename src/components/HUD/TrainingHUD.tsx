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

import { DiagnosticPanel } from "@/components/HUD/DiagnosticPanel";
import { useSimulation } from "@/hooks/useSimulation";

export function TrainingHUD() {
  const { snapshot, cycle } = useSimulation();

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
      {/* Panel de diagnóstico translúcido */}
      <DiagnosticPanel />

      {/* Ciclo actual (lectura flotante minimalista) */}
      <div className="px-3 py-1 bg-black/40 rounded-xl text-xs text-amber-400 border border-amber-600/20 shadow-md">
        🔄 Ciclo activo: {cycle}
      </div>
    </div>
  );
}
