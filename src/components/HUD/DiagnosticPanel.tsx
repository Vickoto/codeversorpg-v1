"use client";
import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSimulation } from "@/hooks/useSimulation";
import { useSoundEvent } from "@/hooks/useSoundEvent";
import VitalBar from "./VitalBar";

export default function DiagnosticPanel({ snapshot: initialSnapshot }: any) {
  const liveSnapshot = useSimulation();
  const snapshot = initialSnapshot || liveSnapshot;
  const [isExpanded, setIsExpanded] = useState(false);
  const [prevSnapshot, setPrevSnapshot] = useState<any>(null);

  useEffect(() => {
    setPrevSnapshot(snapshot);
  }, [snapshot]);
  
  const cycle = snapshot?.cycle ?? 0;
  useSoundEvent(snapshot?.stats, prevSnapshot?.stats, cycle);

  if (!snapshot) return <div className="text-white">Cargando...</div>;

  const { stats } = snapshot;
  const vida = Math.round(stats.vida);
  const vidaMax = Math.round(stats.vidaMax);
  const vidaPct = (vida / vidaMax) * 100;

  const mana = stats.mana !== undefined ? Math.round(stats.mana) : null;
  const manaMax = stats.manaMax !== undefined ? Math.round(stats.manaMax) : null;
  const manaPct = mana !== null && manaMax !== null ? (mana / manaMax) * 100 : null;

  const energia = stats.energia !== undefined ? Math.round(stats.energia) : null;
  const energiaMax = stats.energiaMax !== undefined ? Math.round(stats.energiaMax) : null;
  const energiaPct = energia !== null && energiaMax !== null ? (energia / energiaMax) * 100 : null;

  const isIntSoul = manaMax > 0;
  const isEnergySoul = energiaMax > 0;
  
  const expVida = snapshot.vida.exp?.toFixed(1) ?? "0.0";
  const expAlma = snapshot.alma.exp?.toFixed(1) ?? "0.0";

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
      {!isExpanded && (
        <motion.button
          onClick={() => setIsExpanded(true)}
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
          <div className="text-xs text-gray-400 mt-1">Ciclo {cycle ?? "?"}</div>
        </motion.button>
      )}

      {/* Panel expandido */}
      {isExpanded && (
        <motion.div
          className="bg-gray-900 border border-gray-700 rounded-2xl p-4 w-72 text-white shadow-xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-bold text-red-400">Panel de Diagnóstico</h2>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-gray-400 hover:text-white text-lg"
            >
              ⤢
            </button>
          </div>

          <motion.div
            className="mb-3"
            animate={{
              scale: [1, vidaPulse.scale, 1],
              boxShadow: [`0 0 0px`, `0 0 14px ${vidaPulse.glow}`, `0 0 0px`],
            }}
            transition={{ duration: vidaPulse.speed, repeat: Infinity }}
          >
            <VitalBar label="Vida" value={vida} max={vidaMax} color="bg-red-500" />
          </motion.div>
          
          {isIntSoul && mana !== null && manaMax !== null && manaPulse !== null && (
            <motion.div
              className="mb-3"
              animate={{
                scale: [1, manaPulse.scale, 1],
                boxShadow: [`0 0 0px`, `0 0 10px ${manaPulse.glow}`, `0 0 0px`],
              }}
              transition={{ duration: manaPulse.speed, repeat: Infinity }}
            >
              <VitalBar label="Alma" value={mana} max={manaMax} color="bg-blue-500" />
            </motion.div>
          )}

          {isEnergySoul && energia !== null && energiaMax !== null && energiaPulse !== null && (
            <motion.div
              className="mb-3"
              animate={{
                scale: [1, energiaPulse.scale, 1],
                boxShadow: [`0 0 0px`, `0 0 10px ${energiaPulse.glow}`, `0 0 0px`],
              }}
              transition={{ duration: energiaPulse.speed, repeat: Infinity }}
            >
              <VitalBar label="Energía" value={energia} max={energiaMax} color="bg-yellow-500" />
            </motion.div>
          )}

          <div className="text-xs text-gray-400 mt-3">
            <div>EXP Vida: {expVida}</div>
            <div>EXP Alma: {expAlma}</div>
          </div>

          <div className="text-xs text-gray-500 mt-2">
            Ciclo {cycle ?? "?"}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
