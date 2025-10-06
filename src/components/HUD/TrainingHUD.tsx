"use client";

import { useState } from "react";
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
  const [diagnostico, setDiagnostico] = useState(false);

  if (!snapshot) {
    return (
      <div className="text-center text-white">
        <p className="animate-pulse">Sincronizando con el Corazón del Crisol...</p>
      </div>
    );
  }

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
                  safeNum(snapshot, "stats.hp"),
                  safeNum(snapshot, "stats.maxHp")
                ),
              }}
            ></div>
          </div>
          <div className="text-sm">
            {safeNum(snapshot, "stats.hp").toFixed(1)} /{" "}
            {safeNum(snapshot, "stats.maxHp")}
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
                  safeNum(snapshot, "stats.mp"),
                  safeNum(snapshot, "stats.maxMp")
                ),
              }}
            ></div>
          </div>
          <div className="text-sm">
            {safeNum(snapshot, "stats.mp").toFixed(1)} /{" "}
            {safeNum(snapshot, "stats.maxMp")}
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
                  safeNum(snapshot, "energia"),
                  safeNum(snapshot, "maxEnergia")
                ),
              }}
            ></div>
          </div>
          <div className="text-sm">
            {safeNum(snapshot, "energia").toFixed(1)} /{" "}
            {safeNum(snapshot, "maxEnergia")}
          </div>
        </div>

        {/* 💚 Nivel de Vida */}
        <div>
          <div>Nivel de Vida: Lv. {safeNum(snapshot, "vida.nivel")}</div>
          <div className="w-full bg-gray-700 h-3 rounded-xl overflow-hidden">
            <div
              className="h-full bg-green-500 transition-all duration-500"
              style={{
                width: pct(
                  safeNum(snapshot, "vida.exp"),
                  safeNum(snapshot, "vida.maxExp")
                ),
              }}
            ></div>
          </div>
          <div className="text-sm">
            {safeNum(snapshot, "vida.exp").toFixed(1)} /{" "}
            {safeNum(snapshot, "vida.maxExp").toFixed(1)}
          </div>
        </div>

        {/* 💜 Alma (Job) */}
        <div>
          <div>Alma (Job): Lv. {safeNum(snapshot, "alma.nivel")}</div>
          <div className="w-full bg-gray-700 h-3 rounded-xl overflow-hidden">
            <div
              className="h-full bg-purple-500 transition-all duration-500"
              style={{
                width: pct(
                  safeNum(snapshot, "alma.exp"),
                  safeNum(snapshot, "alma.maxExp")
                ),
              }}
            ></div>
          </div>
          <div className="text-sm">
            {safeNum(snapshot, "alma.exp").toFixed(1)} /{" "}
            {safeNum(snapshot, "alma.maxExp").toFixed(1)}
          </div>
        </div>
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
