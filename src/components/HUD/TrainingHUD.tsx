
"use client";
import React, { useEffect, useState } from "react";
import { deepCopy } from "@/lib/utils/deepCopy";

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

export default function TrainingHUD({ snapshot, onUpdate }: {snapshot: any, onUpdate: (newState: any) => void}) {
  const [local, setLocal] = useState(snapshot);
  const [diagnostic, setDiagnostic] = useState(false);

  // 🧩 Actualizar local si cambia snapshot externo
  useEffect(() => {
    setLocal(deepCopy(snapshot));
  }, [snapshot]);

  // 🧠 Auto-level logic
  useEffect(() => {
    if (!local) return;
    
    const clone = deepCopy(local);
    let changed = false;

    if (clone.experience?.vidaExp >= clone.experience?.vidaMax) {
      clone.stats.nivelVida = (clone.stats.nivelVida || 1) + 1;
      clone.experience.vidaExp = 0;
      clone.experience.vidaMax = Math.round(clone.experience.vidaMax * 1.25);
      changed = true;
      if (diagnostic) console.log("🧩 Subió nivel de vida:", clone.stats.nivelVida);
    }

    if (clone.experience?.almaExp >= clone.experience?.almaMax) {
      clone.stats.nivelJob = (clone.stats.nivelJob || 1) + 1;
      clone.experience.almaExp = 0;
      clone.experience.almaMax = Math.round(clone.experience.almaMax * 1.35);
      changed = true;
      if (diagnostic) console.log("✨ Subió nivel de alma:", clone.stats.nivelJob);
    }

    if (changed) {
      setLocal(clone);
      if(onUpdate) {
        onUpdate(clone);
      }
    }
  }, [local, diagnostic, onUpdate]);

  if (!local) {
    return <div>Cargando...</div>;
  }

  return (
    <div className="relative w-full max-w-md mx-auto bg-zinc-900/80 p-4 rounded-2xl text-zinc-100 shadow-lg">
      <h2 className="text-xl font-bold text-center mb-4">HUD del Crisol de Pruebas</h2>

      {/* 🔸 Barras principales */}
      <div className="space-y-2">
        <StatBar label="HP" value={local.combat?.hpActual || 0} max={local.combat?.hpMax || 100} color="red" />
        <StatBar label="MP" value={local.combat?.mpActual || 0} max={local.combat?.mpMax || 100} color="blue" />

        <div className="text-sm pt-2">
          <strong>Nivel de Vida</strong> Lv. {local.stats?.nivelVida || 1}
          <div>
            {(local.experience?.vidaExp || 0).toFixed(1)} / {local.experience?.vidaMax || 100}
          </div>
        </div>

        <div className="text-sm pt-2">
          <strong>Alma (Job)</strong> Lv. {local.stats?.nivelJob || 1}
          <div>
            {(local.experience?.almaExp || 0).toFixed(1)} / {local.experience?.almaMax || 100}
          </div>
        </div>
      </div>

      {/* 🧠 Botones de control */}
      <div className="mt-4 flex gap-2 justify-center">
        <button onClick={() => setDiagnostic((d) => !d)} className="px-3 py-1 bg-purple-700 rounded-xl">
          {diagnostic ? "Ocultar Diagnóstico" : "🧠 Diagnóstico"}
        </button>
        <button onClick={() => setLocal((s: any) => deepCopy(snapshot))} className="px-3 py-1 bg-zinc-700 rounded-xl">
          Reset Demo
        </button>
      </div>

      {/* 🧩 Panel de Diagnóstico */}
      {diagnostic && (
        <div
          className="absolute top-0 left-0 w-full h-full bg-black/80 backdrop-blur-md rounded-2xl p-4 overflow-y-auto text-xs text-green-400 z-50"
          onClick={() => setDiagnostic(false)}
        >
          <pre>{JSON.stringify(local, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
