"use client";

import { useEffect, useState } from "react";
import DiagnosticPanel from "./DiagnosticPanel";
import { AnimatePresence } from "framer-motion";

// ✅ Clon profundo local (ya no se importa desde utils)
function deepClone(obj: any) {
  return JSON.parse(JSON.stringify(obj));
}

function StatBar({ label, value, max, color }: any) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div>
      <div className="text-sm mb-1">{label}</div>
      <div className="w-full h-3 bg-zinc-700 rounded-full overflow-hidden">
        <div
          className={`h-full bg-${color}-500 transition-all`}
          style={{ width: `${pct}%` }}
        ></div>
      </div>
      <div className="text-xs mt-1">{value.toFixed(1)} / {max}</div>
    </div>
  );
}


export function TrainingHUD({ externalSnapshot, ciclo: loopCount }: { externalSnapshot: any, ciclo: number }) {
  const [local, setLocal] = useState<any>(null);
  const [showDiagnostics, setShowDiagnostics] = useState(false);


  // 🧩 Actualizar local si cambia snapshot externo
  useEffect(() => {
    setLocal(deepClone(externalSnapshot));
  }, [externalSnapshot]);

  if (!local) {
    return (
      <div className="text-center">
        <p>Sincronizando con el Crisol...</p>
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-md mx-auto bg-zinc-900/80 p-4 rounded-2xl text-zinc-100 shadow-lg">
      <h2 className="text-xl font-bold text-center mb-4">HUD del Crisol de Pruebas</h2>

      {/* 🔸 Barras principales */}
      <div className="space-y-2">
        <StatBar label="HP" value={local.stats.hp} max={local.stats.maxHp} color="red" />
        <StatBar label="MP" value={local.stats.mp} max={local.stats.maxMp} color="blue" />

        <div className="text-sm">
          <strong>Nivel de Vida</strong> Lv. {local.vida.nivel}
          <div>{local.vida?.exp?.toFixed(1) ?? 0} / {local.vida?.maxExp ?? 100}</div>
        </div>

        <div className="text-sm">
          <strong>Alma (Job)</strong> Lv. {local.alma.nivel}
          <div>{local.alma?.exp?.toFixed(1) ?? 0} / {local.alma?.maxExp ?? 100}</div>
        </div>
      </div>

      {/* 🧠 Botones de control */}
      <div className="mt-4 flex gap-2 justify-center">
        <button
          onClick={() => setShowDiagnostics(!showDiagnostics)}
          className="px-3 py-1 bg-zinc-700 rounded-xl hover:bg-zinc-600"
        >
          🧩 Diagnóstico
        </button>
        <button onClick={() => setLocal(deepClone(externalSnapshot))} className="px-3 py-1 bg-zinc-700 rounded-xl">
          Reset Demo
        </button>
      </div>

      {/* 🧩 Panel de Diagnóstico */}
      <AnimatePresence>
        {showDiagnostics && (
          <DiagnosticPanel
            snapshot={local}
            cycle={loopCount}
            onClose={() => setShowDiagnostics(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}