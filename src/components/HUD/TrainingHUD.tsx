
"use client";
import React, { useEffect, useState } from "react";
import { deepClone } from "@/lib/utils/deepCopy";
import { Progress } from "@/components/ui/progress";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";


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
      <div className="text-xs mt-1">{(value || 0).toFixed(1)} / {max}</div>
    </div>
  );
}

export default function TrainingHUD({ snapshot: externalSnapshot, onUpdate }: any) {
  const [local, setLocal] = useState(externalSnapshot);
  const [diagnostic, setDiagnostic] = useState(false);

  // 🧩 Actualizar local si cambia snapshot externo
  useEffect(() => {
    if(externalSnapshot) {
      setLocal(deepClone(externalSnapshot));
    }
  }, [externalSnapshot]);

  // 🧠 Auto-level logic
  useEffect(() => {
    if (!local) return;
    
    const clone = deepClone(local);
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
     return (
      <div className="flex flex-col items-center justify-center h-full text-zinc-400">
        <p>Cargando alma del maniquí...</p>
      </div>
    );
  }
  
    const vida = local.stats?.hp ?? 0;
    const vidaMax = local.stats?.maxHp ?? 100;
    const mana = local.stats?.mp ?? 0;
    const manaMax = local.stats?.maxMp ?? 100;
    const expVida = local.vida?.exp ?? 0;
    const expVidaMax = local.vida?.maxExp ?? 100;
    const expAlma = local.alma?.exp ?? 0;
    const expAlmaMax = local.alma?.maxExp ?? 100;
    const nivelVida = local.vida?.nivel ?? 1;
    const nivelAlma = local.alma?.nivel ?? 1;

  return (
    <div className="relative w-full max-w-md mx-auto bg-zinc-900/80 p-4 rounded-2xl text-zinc-100 shadow-lg">
      <h2 className="text-xl font-bold text-center mb-4">HUD del Crisol de Pruebas</h2>

      {/* 🔸 Barras principales */}
      <div className="space-y-4">
        <StatBar label="HP" value={vida} max={vidaMax} color="red" />
        <StatBar label="MP" value={mana} max={manaMax} color="blue" />

        <div>
          <div className="text-sm">
            <strong>Nivel de Vida</strong> Lv. {nivelVida}
          </div>
          <div>{expVida.toFixed(1)} / {expVidaMax}</div>
        </div>

        <div>
           <div className="text-sm">
            <strong>Alma (Job)</strong> Lv. {nivelAlma}
          </div>
          <div>{expAlma.toFixed(1)} / {expAlmaMax}</div>
        </div>
      </div>

      {/* 🧠 Botones de control */}
      <div className="mt-4 flex gap-2 justify-center">
        <button onClick={() => setDiagnostic((d) => !d)} className="px-3 py-1 bg-purple-700 rounded-xl">
          {diagnostic ? "Ocultar Diagnóstico" : "🧠 Diagnóstico"}
        </button>
        <button onClick={() => setLocal((s: any) => deepClone(externalSnapshot))} className="px-3 py-1 bg-zinc-700 rounded-xl">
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
