"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { DiagnosticPanel } from "./DiagnosticPanel";

// ✅ Clon profundo local
function deepClone(obj: any) {
  try {
    return JSON.parse(JSON.stringify(obj));
  } catch {
    return obj;
  }
}

export function TrainingHUD({ externalSnapshot, cycle }: any) {
  const [local, setLocal] = useState<any>(null);
  const [diagnostico, setDiagnostico] = useState(false);

  useEffect(() => {
    if (externalSnapshot) setLocal(deepClone(externalSnapshot));
  }, [externalSnapshot]);

  if (!local || !local.stats)
    return (
      <div className="text-center text-white">
        <p>Cargando HUD...</p>
      </div>
    );

  const safe = (obj: any, path: string, fallback = 0) =>
    path.split(".").reduce((o, k) => (o && o[k] !== undefined ? o[k] : fallback), obj);

  const pct = (val: number, max: number) =>
    `${Math.min((val / (max || 1)) * 100, 100)}%`;

  return (
    <div className="relative w-full h-full text-white font-mono">
      {/* 🧩 Botón Diagnóstico */}
      <button
        onClick={() => setDiagnostico(!diagnostico)}
        className="absolute top-4 right-4 px-4 py-2 bg-gray-800/60 hover:bg-gray-700/80 text-sm rounded-lg shadow-lg border border-gray-600"
      >
        🧩 Diagnóstico
      </button>

      {/* HUD principal */}
      <div className="absolute bottom-6 left-6 space-y-3 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-gray-700 shadow-lg w-[320px]">
        <div className="text-lg font-semibold text-center">
          HUD del Crisol de Pruebas
        </div>

        {/* ❤️ HP */}
        <div>
          <div>HP</div>
          <div className="w-full bg-gray-700 h-4 rounded-xl overflow-hidden">
            <div
              className="h-full bg-red-500 transition-all duration-500"
              style={{
                width: pct(safe(local, "stats.hp"), safe(local, "stats.maxHp")),
              }}
            ></div>
          </div>
          <div className="text-sm">
            {safe(local, "stats.hp").toFixed(1)} / {safe(local, "stats.maxHp")}
          </div>
        </div>

        {/* 🔵 MP */}
        <div>
          <div>MP</div>
          <div className="w-full bg-gray-700 h-4 rounded-xl overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-500"
              style={{
                width: pct(safe(local, "stats.mp"), safe(local, "stats.maxMp")),
              }}
            ></div>
          </div>
          <div className="text-sm">
            {safe(local, "stats.mp").toFixed(1)} / {safe(local, "stats.maxMp")}
          </div>
        </div>

        {/* ⚡ Energía */}
        <div>
          <div>Energía</div>
          <div className="w-full bg-gray-700 h-4 rounded-xl overflow-hidden">
            <div
              className="h-full bg-yellow-400 transition-all duration-500"
              style={{
                width: pct(safe(local, "energia"), safe(local, "maxEnergia")),
              }}
            ></div>
          </div>
          <div className="text-sm">
            {safe(local, "energia").toFixed(1)} / {safe(local, "maxEnergia")}
          </div>
        </div>

        {/* 💚 Nivel de Vida */}
        <div>
          <div>Nivel de Vida: Lv. {safe(local, "vida.nivel", 1)}</div>
          <div className="w-full bg-gray-700 h-3 rounded-xl overflow-hidden">
            <div
              className="h-full bg-green-500 transition-all duration-500"
              style={{
                width: pct(safe(local, "vida.exp"), safe(local, "vida.maxExp")),
              }}
            ></div>
          </div>
          <div className="text-sm">
            {safe(local, "vida.exp").toFixed(1)} / {safe(local, "vida.maxExp")}
          </div>
        </div>

        {/* 💜 Alma (Job) */}
        <div>
          <div>Alma (Job): Lv. {safe(local, "alma.nivel", 1)}</div>
          <div className="w-full bg-gray-700 h-3 rounded-xl overflow-hidden">
            <div
              className="h-full bg-purple-500 transition-all duration-500"
              style={{
                width: pct(safe(local, "alma.exp"), safe(local, "alma.maxExp")),
              }}
            ></div>
          </div>
          <div className="text-sm">
            {safe(local, "alma.exp").toFixed(1)} / {safe(local, "alma.maxExp")}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {diagnostico && (
          <DiagnosticPanel
            snapshot={local}
            cycle={cycle}
            onClose={() => setDiagnostico(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
