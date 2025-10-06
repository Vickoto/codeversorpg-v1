/**
 * ────────────────────────────────────────────────
 *  🌌 Codeverso - Panel de Diagnóstico del Crisol
 *  Archivo: src/components/HUD/DiagnosticPanel.tsx
 * ────────────────────────────────────────────────
 *  Muestra los datos vitales (vida, alma, energía)
 *  y el Mini Log Temporal con estilo translúcido.
 *  v3.0: Se añade pulso adaptativo y sección colapsable.
 */

"use client";

import { useSimulation } from "@/hooks/useSimulation";
import { SimulationLog } from "@/components/HUD/SimulationLog";
import { motion } from "framer-motion";
import { useState } from "react";

export function DiagnosticPanel() {
  const { snapshot, cycle } = useSimulation();
  const [open, setOpen] = useState(true);

  if (!snapshot) {
    return (
      <div className="p-4 rounded-2xl bg-black/30 text-center text-amber-200">
        Cargando...
        <p className="text-xs opacity-70">Ciclo: {cycle}</p>
      </div>
    );
  }

  const vidaPercent = (snapshot.vida.hp / snapshot.vida.maxHp) * 100;
  const almaPercent = (snapshot.alma.mp / snapshot.alma.maxMp) * 100;
  const energiaPercent =
    ((snapshot.energia?.value ?? 0) / (snapshot.energia?.max ?? 1)) * 100;

  // 🔥 Pulso adaptativo por nivel vital
  const getPulseConfig = (percent: number, base: number) => {
    if (percent < 30)
      return { duration: base * 0.6, scale: 1.08, glow: 1 }; // rápido, fuerte
    if (percent < 70)
      return { duration: base, scale: 1.04, glow: 0.8 }; // ritmo medio
    return { duration: base * 1.4, scale: 1.02, glow: 0.5 }; // sereno
  };

  const vida = getPulseConfig(vidaPercent, 1.2);
  const alma = getPulseConfig(almaPercent, 1.5);
  const energia = getPulseConfig(energiaPercent, 1.8);

  return (
    <div className="w-80 backdrop-blur-md bg-black/40 rounded-3xl p-4 shadow-xl border border-amber-500/20 text-amber-100 space-y-3">
      <div className="flex justify-between items-center">
        <h2 className="text-amber-300 font-semibold text-sm tracking-wide">
          📊 Panel de Diagnóstico
        </h2>
        <button
          onClick={() => setOpen(!open)}
          className="text-amber-400 hover:text-amber-200 transition text-xs"
        >
          {open ? "▲" : "▼"}
        </button>
      </div>

      {open && (
        <div className="space-y-4">
          {/* VIDA */}
          <div>
            <p className="text-xs mb-1 text-rose-400">
              Vida: {snapshot.vida.hp.toFixed(1)} /{" "}
              {snapshot.vida.maxHp.toFixed(1)}
            </p>
            <div className="h-2 bg-rose-800/40 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-rose-600 to-rose-400 shadow-[0_0_6px_#fb7185]"
                animate={{
                  width: `${vidaPercent}%`,
                  opacity: [0.85, 1, 0.85],
                  scaleY: [1, vida.scale, 1],
                  boxShadow: [
                    `0 0 ${vida.glow * 8}px #fb7185`,
                    `0 0 ${vida.glow * 16}px #fb7185`,
                    `0 0 ${vida.glow * 8}px #fb7185`,
                  ],
                }}
                transition={{
                  duration: vida.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </div>

          {/* ALMA */}
          <div>
            <p className="text-xs mb-1 text-sky-400">
              Alma: {snapshot.alma.mp.toFixed(1)} /{" "}
              {snapshot.alma.maxMp.toFixed(1)}
            </p>
            <div className="h-2 bg-sky-900/40 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-sky-600 to-sky-300 shadow-[0_0_6px_#38bdf8]"
                animate={{
                  width: `${almaPercent}%`,
                  opacity: [0.8, 1, 0.8],
                  scaleY: [1, alma.scale, 1],
                  boxShadow: [
                    `0 0 ${alma.glow * 6}px #38bdf8`,
                    `0 0 ${alma.glow * 14}px #38bdf8`,
                    `0 0 ${alma.glow * 6}px #38bdf8`,
                  ],
                }}
                transition={{
                  duration: alma.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </div>

          {/* ENERGÍA */}
          <div>
            <p className="text-xs mb-1 text-amber-400">
              Energía: {(snapshot.energia?.value ?? 0).toFixed(1)} /{" "}
              {(snapshot.energia?.max ?? 0).toFixed(1)}
            </p>
            <div className="h-2 bg-amber-800/40 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-400 to-yellow-200 shadow-[0_0_6px_#facc15]"
                animate={{
                  width: `${energiaPercent}%`,
                  opacity: [0.8, 1, 0.8],
                  scaleY: [1, energia.scale, 1],
                  boxShadow: [
                    `0 0 ${energia.glow * 5}px #facc15`,
                    `0 0 ${energia.glow * 12}px #facc15`,
                    `0 0 ${energia.glow * 5}px #facc15`,
                  ],
                }}
                transition={{
                  duration: energia.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </div>

          {/* EXP (sin pulso) */}
          <div className="text-xs text-center text-amber-300 mt-2 space-y-0.5">
            <p>Ciclo: {cycle}</p>
            <p>
              EXP Vida: {snapshot.vida.exp.toFixed(2)} /{" "}
              {snapshot.vida.maxExp.toFixed(2)}
            </p>
            <p>
              EXP Alma: {snapshot.alma.exp.toFixed(2)} /{" "}
              {snapshot.alma.maxExp.toFixed(2)}
            </p>
          </div>
        </div>
      )}

      {/* MINI LOG siempre visible */}
      <div className="pt-2 border-t border-amber-500/10">
        <SimulationLog />
      </div>
    </div>
  );
}
