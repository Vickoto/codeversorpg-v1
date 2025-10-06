
"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useSimulation } from "@/hooks/useSimulation";
import { SimulationLog } from "@/components/HUD/SimulationLog";
import CrisolButton from "./CrisolButton";

export function DiagnosticPanel() {
  const { snapshot, cycle } = useSimulation();
  const [minimized, setMinimized] = useState(false);

  const togglePanel = () => setMinimized((prev) => !prev);

  // Valores seguros aunque snapshot sea nulo
  const vidaPct =
    snapshot?.vida && snapshot.vida.max > 0
      ? (snapshot.vida.current / snapshot.vida.max) * 100
      : 0;

  const almaPct =
    snapshot?.alma && snapshot.alma.max > 0
      ? (snapshot.alma.current / snapshot.alma.max) * 100
      : 0;

  const energiaPct =
    snapshot?.energia && snapshot.energia.max > 0
      ? (snapshot.energia.current / snapshot.energia.max) * 100
      : 0;

  // ─────────────────────────────
  // 🔴 Ritmos de pulso dinámico
  // ─────────────────────────────
  const vidaPulse = useMemo(() => {
    if (vidaPct < 30) return { speed: 0.6, scale: 1.1, glow: "shadow-red-500" };
    if (vidaPct < 70) return { speed: 1.2, scale: 1.05, glow: "shadow-red-400" };
    return { speed: 2, scale: 1.02, glow: "shadow-red-300" };
  }, [vidaPct]);

  const almaPulse = useMemo(() => {
    if (almaPct < 30) return { speed: 0.8, scale: 1.08, glow: "shadow-blue-500" };
    if (almaPct < 70) return { speed: 1.5, scale: 1.04, glow: "shadow-blue-400" };
    return { speed: 2.4, scale: 1.02, glow: "shadow-blue-300" };
  }, [almaPct]);

  const energiaPulse = useMemo(() => {
    if (energiaPct < 30)
      return { speed: 0.7, scale: 1.06, glow: "shadow-yellow-500" };
    if (energiaPct < 70)
      return { speed: 1.3, scale: 1.03, glow: "shadow-yellow-400" };
    return { speed: 2, scale: 1.01, glow: "shadow-yellow-300" };
  }, [energiaPct]);


  if (!snapshot) {
    return (
      <div className="p-4 rounded-xl bg-black/40 text-amber-300 text-xs">
        Sincronizando con el Crisol...
      </div>
    );
  }

  if (minimized) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <CrisolButton onToggle={togglePanel} />
      </div>
    );
  }

  return (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.3 }}
        className="relative text-xs text-white w-64"
    >
        <div className="bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden shadow-lg p-4 space-y-4 relative">
          <button
            onClick={togglePanel}
            className="absolute top-2 right-2 bg-white/10 hover:bg-white/20 text-white px-2 py-1 rounded-md text-[10px]"
          >
            Minimizar
          </button>

          <p className="text-amber-300 font-semibold">📊 Panel de Diagnóstico</p>
          <p className="text-xs opacity-75">Ciclo: {cycle}</p>

          {/* 🔴 Vida */}
          <div>
            <label className="text-red-300 text-xs">Vida</label>
            <motion.div
              className={`w-full h-3 bg-red-900/30 rounded-full overflow-hidden mt-1 border border-red-500/30`}
              animate={{ scale: [1, vidaPulse.scale, 1] }}
              transition={{ duration: vidaPulse.speed, repeat: Infinity }}
            >
              <div
                className={`h-full bg-gradient-to-r from-red-600 to-red-400 ${vidaPulse.glow}`}
                style={{ width: `${vidaPct}%` }}
              ></div>
            </motion.div>
            <p className="text-[10px] mt-1">
              {snapshot.vida?.current.toFixed(1)} / {snapshot.vida?.max.toFixed(1)}
            </p>
          </div>

          {/* 🔵 Alma */}
          <div>
            <label className="text-blue-300 text-xs">Alma</label>
            <motion.div
              className={`w-full h-3 bg-blue-900/30 rounded-full overflow-hidden mt-1 border border-blue-500/30`}
              animate={{ scale: [1, almaPulse.scale, 1] }}
              transition={{ duration: almaPulse.speed, repeat: Infinity }}
            >
              <div
                className={`h-full bg-gradient-to-r from-blue-600 to-blue-400 ${almaPulse.glow}`}
                style={{ width: `${almaPct}%` }}
              ></div>
            </motion.div>
            <p className="text-[10px] mt-1">
              {snapshot.alma?.current.toFixed(1)} / {snapshot.alma?.max.toFixed(1)}
            </p>
          </div>

          {/* 🟡 Energía */}
          <div>
            <label className="text-yellow-300 text-xs">Energía</label>
            <motion.div
              className={`w-full h-3 bg-yellow-900/30 rounded-full overflow-hidden mt-1 border border-yellow-500/30`}
              animate={{ scale: [1, energiaPulse.scale, 1] }}
              transition={{ duration: energiaPulse.speed, repeat: Infinity }}
            >
              <div
                className={`h-full bg-gradient-to-r from-yellow-500 to-yellow-300 ${energiaPulse.glow}`}
                style={{ width: `${energiaPct}%` }}
              ></div>
            </motion.div>
            <p className="text-[10px] mt-1">
              {snapshot.energia?.current.toFixed(1)} /{" "}
              {snapshot.energia?.max.toFixed(1)}
            </p>
          </div>

          {/* 📜 Registro del Crisol */}
          <div className="pt-3 border-t border-white/10">
            <SimulationLog />
          </div>
        </div>
    </motion.div>
  );
}

