"use client";

import React from "react";

/**
 * 🧠 TrainingHUD v1.0.0 — Placeholder seguro
 * Permite verificar el flujo entre TrainingDashboard y el bucle de simulación.
 * Aún no muestra estadísticas, solo confirma conexión.
 */

export default function TrainingHUD({ snapshot, onTick }: any) {
  if (!snapshot) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-zinc-300">
        <p className="animate-pulse text-sm">Sincronizando con el Crisol...</p>
      </div>
    );
  }

  return (
    <div className="p-6 flex flex-col items-center justify-center min-h-screen text-center bg-zinc-900 text-zinc-100">
      <h1 className="text-2xl font-bold mb-4 text-emerald-400">
        🌌 HUD del Crisol Activo
      </h1>
      <p className="text-zinc-400 mb-2">
        Nombre: {snapshot.nombre ?? "Maniquí de Pruebas"}
      </p>
      <p className="text-zinc-400 mb-2">
        HP: {snapshot.statsDerivadas?.hpActual ?? 0} /{" "}
        {snapshot.statsDerivadas?.hpMax ?? 0}
      </p>
      <p className="text-zinc-400 mb-2">
        Fuerza: {snapshot.attributes?.strength ?? 0}
      </p>

      <button
        onClick={onTick}
        className="mt-6 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 rounded-xl text-sm font-semibold shadow-md"
      >
        ⚙️ Avanzar Tick
      </button>
    </div>
  );
}
