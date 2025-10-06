"use client";

import { useEffect, useState } from "react";
import DiagnosticPanel from "./DiagnosticPanel";
import { AnimatePresence } from "framer-motion";
import { useSimulation } from "@/hooks/useSimulation"; // Importamos el Corazón

// ✅ Clon profundo local
function deepClone(obj: any) {
  try {
    if (obj === null || obj === undefined) return obj;
    return JSON.parse(JSON.stringify(obj));
  } catch {
    return obj;
  }
}

// 🧱 Función de acceso seguro con conversión numérica
function safeNum(obj: any, path: string, def: number = 0): number {
  try {
    const val = path.split(".").reduce((acc, key) => acc?.[key], obj);
    const num = Number(val);
    return isNaN(num) ? def : num;
  } catch {
    return def;
  }
}

export function TrainingHUD() {
  const { snapshot, cycle } = useSimulation(); // El HUD ahora escucha directamente al Corazón.
  const [local, setLocal] = useState<any>(null);
  const [diagnostico, setDiagnostico] = useState(false);

  useEffect(() => {
    if (snapshot) {
      setLocal(deepClone(snapshot));
    }
  }, [snapshot]);

  if (!local) return <div className="text-center">Cargando HUD...</div>;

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
                width: pct(
                  safeNum(local, "stats.hp", 0),
                  safeNum(local, "stats.maxHp", 100)
                ),
              }}
            ></div>
          </div>
          <div className="text-sm">
            {safeNum(local, "stats.hp", 0).toFixed(1)} /{" "}
            {safeNum(local, "stats.maxHp", 100)}
          </div>
        </div>

        {/* 🔵 MP */}
        <div>
          <div>MP</div>
          <div className="w-full bg-gray-700 h-4 rounded-xl overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-500"
              style={{
                width: pct(
                  safeNum(local, "stats.mp", 0),
                  safeNum(local, "stats.maxMp", 100)
                ),
              }}
            ></div>
          </div>
          <div className="text-sm">
            {safeNum(local, "stats.mp", 0).toFixed(1)} /{" "}
            {safeNum(local, "stats.maxMp", 100)}
          </div>
        </div>

        {/* ⚡ Energía */}
        <div>
          <div>Energía</div>
          <div className="w-full bg-gray-700 h-4 rounded-xl overflow-hidden">
            <div
              className="h-full bg-yellow-400 transition-all duration-500"
              style={{
                width: pct(
                  safeNum(local, "energia", 0),
                  safeNum(local, "maxEnergia", 100)
                ),
              }}
            ></div>
          </div>
          <div className="text-sm">
            {safeNum(local, "energia", 0).toFixed(1)} /{" "}
            {safeNum(local, "maxEnergia", 100)}
          </div>
        </div>

        {/* 💚 Nivel de Vida */}
        <div>
          <div>Nivel de Vida: Lv. {safeNum(local, "vida.nivel", 1)}</div>
          <div className="w-full bg-gray-700 h-3 rounded-xl overflow-hidden">
            <div
              className="h-full bg-green-500 transition-all duration-500"
              style={{
                width: pct(
                  safeNum(local, "vida.exp", 0),
                  safeNum(local, "vida.maxExp", 1)
                ),
              }}
            ></div>
          </div>
          <div className="text-sm">
            {safeNum(local, "vida.exp", 0).toFixed(1)} /{" "}
            {safeNum(local, "vida.maxExp", 1).toFixed(1)}
          </div>
        </div>

        {/* 💜 Alma (Job) */}
        <div>
          <div>Alma (Job): Lv. {safeNum(local, "alma.nivel", 1)}</div>
          <div className="w-full bg-gray-700 h-3 rounded-xl overflow-hidden">
            <div
              className="h-full bg-purple-500 transition-all duration-500"
              style={{
                width: pct(
                  safeNum(local, "alma.exp", 0),
                  safeNum(local, "alma.maxExp", 1)
                ),
              }}
            ></div>
          </div>
          <div className="text-sm">
            {safeNum(local, "alma.exp", 0).toFixed(1)} /{" "}
            {safeNum(local, "alma.maxExp", 1).toFixed(1)}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {diagnostico && (
          <DiagnosticPanel />
        )}
      </AnimatePresence>
    </div>
  );
}
