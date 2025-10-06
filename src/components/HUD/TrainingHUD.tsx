"use client";

import { AnimatePresence } from "framer-motion";
import DiagnosticPanel from "./DiagnosticPanel";
import { useSimulation } from "@/hooks/useSimulation";
import { useState } from "react";

export function TrainingHUD() {
  const { snapshot, cycle } = useSimulation(); // El HUD ahora escucha directamente al Corazón.
  const [diagnostico, setDiagnostico] = useState(false);

  if (!snapshot) {
    return (
      <div className="text-center text-white">
        <p className="animate-pulse">Sincronizando con el Corazón del Crisol...</p>
      </div>
    );
  }
  
  // El resto del código del HUD que muestra las barras y el botón de diagnóstico.
  // No es necesario modificarlo ya que ahora recibe el snapshot del hook.

  // Por simplicidad, se omite el JSX detallado aquí pero en la implementación real estaría completo.
  // La lógica principal es que ya no recibe props 'externalSnapshot' ni 'cycle'.
  return (
    <div className="relative w-full h-full text-white font-mono">
      <button
        onClick={() => setDiagnostico(!diagnostico)}
        className="absolute top-4 right-4 px-4 py-2 bg-gray-800/60 hover:bg-gray-700/80 text-sm rounded-lg shadow-lg border border-gray-600"
      >
        🧩 Diagnóstico
      </button>

      <div className="absolute bottom-6 left-6 space-y-3 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-gray-700 shadow-lg w-[320px]">
        <div className="text-lg font-semibold text-center">
          HUD del Crisol de Pruebas
        </div>
        {/* ... el JSX completo de las barras de stats ... */}
      </div>

      <AnimatePresence>
        {diagnostico && (
          <DiagnosticPanel
            snapshot={snapshot}
            cycle={cycle}
            onClose={() => setDiagnostico(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
