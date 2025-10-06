"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSimulation } from "@/hooks/useSimulation";

export default function DiagnosticPanel() {
  const snapshot = useSimulation();
  const [isExpanded, setIsExpanded] = useState(false);

  if (!snapshot) return null;

  const { stats, cycle, job } = snapshot;
  const isIntSoul = job?.primary === "int";
  const isEnergySoul = job?.primary === "ene";

  // Redondeos
  const fmt = (n: number, exp = false) =>
    exp ? n.toFixed(1) : Math.round(n);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="bg-gray-900 text-white px-3 py-2 rounded-lg text-sm shadow-lg hover:bg-gray-800 transition"
      >
        🔮 Ciclo: {cycle}
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="mt-2 bg-gray-900/90 p-3 rounded-xl w-64 shadow-lg space-y-2"
          >
            {/* VIDA */}
            <Bar label="Vida" current={fmt(stats.hp.current)} max={fmt(stats.hp.max)} color="bg-red-500" />

            {/* MANÁ (solo si el alma usa INT) */}
            {isIntSoul && (
              <Bar label="Maná" current={fmt(stats.mp.current)} max={fmt(stats.mp.max)} color="bg-blue-500" />
            )}

            {/* ENERGÍA (solo si el alma usa ENE) */}
            {isEnergySoul && (
              <Bar label="Energía" current={fmt(stats.energy.current)} max={fmt(stats.energy.max)} color="bg-yellow-400" />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Bar({ label, current, max, color }: any) {
  const percent = Math.min((current / max) * 100, 100);

  return (
    <div>
      <div className="flex justify-between text-xs text-white/80 mb-1">
        <span>{label}</span>
        <span>{current} / {max}</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.3 }}
          className={`${color} h-2 rounded-full`}
        />
      </div>
    </div>
  );
}
