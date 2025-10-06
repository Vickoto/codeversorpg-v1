"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSimulation } from "@/hooks/useSimulation";

export default function DiagnosticPanel() {
  const snapshot = useSimulation();
  const [expanded, setExpanded] = useState(false);

  if (!snapshot) return <div className="text-white">Cargando...</div>;

  const { stats, cycle, job, exp } = snapshot;
  const isIntSoul = job?.primary === "int";
  const isEnergySoul = job?.primary === "ene" || job?.primary === "str";

  const vida = Math.round(stats?.hp?.current ?? 0);
  const vidaMax = Math.round(stats?.hp?.max ?? 1);
  const vidaPct = (vida / vidaMax) * 100;

  const mana = stats?.mp?.current !== undefined ? Math.round(stats.mp.current) : null;
  const manaMax = stats?.mp?.max !== undefined ? Math.round(stats.mp.max) : null;
  const manaPct = mana !== null && manaMax !== null ? (mana / manaMax) * 100 : null;

  const energia = stats?.energy?.current !== undefined ? Math.round(stats.energy.current) : null;
  const energiaMax = stats?.energy?.max !== undefined ? Math.round(stats.energy.max) : null;
  const energiaPct = energia !== null && energiaMax !== null ? (energia / energiaMax) * 100 : null;
  
  const expVida = exp?.vida?.toFixed(1) ?? "0.0";
  const expAlma = exp?.alma?.toFixed(1) ?? "0.0";

  // Pulsos dinámicos
  const vidaPulse = useMemo(() => {
    if (vidaPct < 30) return { speed: 0.6, scale: 1.1, glow: "shadow-red-500" };
    if (vidaPct < 70) return { speed: 1.2, scale: 1.05, glow: "shadow-red-400" };
    return { speed: 2, scale: 1.02, glow: "shadow-red-300" };
  }, [vidaPct]);

  const manaPulse = useMemo(() => {
    if (!manaPct) return null;
    if (manaPct < 30) return { speed: 0.8, scale: 1.06, glow: "shadow-blue-500" };
    if (manaPct < 70) return { speed: 1.3, scale: 1.03, glow: "shadow-blue-400" };
    return { speed: 2, scale: 1.01, glow: "shadow-blue-300" };
  }, [manaPct]);

  const energiaPulse = useMemo(() => {
    if (!energiaPct) return null;
    if (energiaPct < 30) return { speed: 0.8, scale: 1.08, glow: "shadow-yellow-500" };
    if (energiaPct < 70) return { speed: 1.5, scale: 1.04, glow: "shadow-yellow-400" };
    return { speed: 2, scale: 1.02, glow: "shadow-yellow-300" };
  }, [energiaPct]);

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Botón compacto */}
      {!expanded && (
        <motion.button
          onClick={() => setExpanded(true)}
          className="relative bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white shadow-md hover:shadow-lg transition"
          animate={{
            scale: [1, vidaPulse.scale, 1],
            boxShadow: [`0 0 0px`, `0 0 16px ${vidaPulse.glow}`, `0 0 0px`],
          }}
          transition={{ duration: vidaPulse.speed, repeat: Infinity }}
        >
          <div className="font-bold text-red-400">
            ❤️ {vida}/{vidaMax}
          </div>
          <div className="text-xs text-gray-400 mt-1">Ciclo {snapshot.cycle ?? "?"}</div>
        </motion.button>
      )}

      {/* Panel expandido */}
      {expanded && (
        <motion.div
          className="bg-gray-900 border border-gray-700 rounded-2xl p-4 w-72 text-white shadow-xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-bold text-red-400">Panel de Diagnóstico</h2>
            <button
              onClick={() => setExpanded(false)}
              className="text-gray-400 hover:text-white text-lg"
            >
              ⤢
            </button>
          </div>

          {/* VIDA */}
          <motion.div
            className="mb-3"
            animate={{
              scale: [1, vidaPulse.scale, 1],
              boxShadow: [`0 0 0px`, `0 0 14px ${vidaPulse.glow}`, `0 0 0px`],
            }}
            transition={{ duration: vidaPulse.speed, repeat: Infinity }}
          >
            <div className="flex justify-between text-sm">
              <span>Vida</span>
              <span>{vida} / {vidaMax}</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className="h-2 bg-red-500 rounded-full"
                animate={{ width: `${vidaPct}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </motion.div>

          {/* MANA */}
          {mana !== null && manaPulse && (
            <motion.div
              className="mb-3"
              animate={{
                scale: [1, manaPulse.scale, 1],
                boxShadow: [`0 0 0px`, `0 0 10px ${manaPulse.glow}`, `0 0 0px`],
              }}
              transition={{ duration: manaPulse.speed, repeat: Infinity }}
            >
              <div className="flex justify-between text-sm">
                <span>Alma</span>
                <span>{mana} / {manaMax}</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-2 bg-blue-500 rounded-full"
                  animate={{ width: `${manaPct}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </motion.div>
          )}

          {/* ENERGÍA */}
          {energia !== null && energiaPulse && (
            <motion.div
              className="mb-3"
              animate={{
                scale: [1, energiaPulse.scale, 1],
                boxShadow: [`0 0 0px`, `0 0 10px ${energiaPulse.glow}`, `0 0 0px`],
              }}
              transition={{ duration: energiaPulse.speed, repeat: Infinity }}
            >
              <div className="flex justify-between text-sm">
                <span>Energía</span>
                <span>{energia} / {energiaMax}</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-2 bg-yellow-500 rounded-full"
                  animate={{ width: `${energiaPct}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </motion.div>
          )}

          {/* EXP */}
          <div className="text-xs text-gray-400 mt-3">
            <div>EXP Vida: {expVida}</div>
            <div>EXP Alma: {expAlma}</div>
          </div>

          <div className="text-xs text-gray-500 mt-2">
            Ciclo {snapshot.cycle ?? "?"}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}