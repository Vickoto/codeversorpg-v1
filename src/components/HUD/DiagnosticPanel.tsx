
"use client";
import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import LevelUpWatcher from "@/components/HUD/LevelUpWatcher";
import VitalBar from "./VitalBar";

// 🧪 Panel de Diagnóstico del Crisol v16.2
export default function DiagnosticPanel({ snapshot, cycle }: { snapshot: any; cycle: number }) {
  const [expanded, setExpanded] = useState(false);
  const [glowColor, setGlowColor] = useState<string | null>(null);

  useEffect(() => {
    if (glowColor) {
      const timer = setTimeout(() => setGlowColor(null), 600);
      return () => clearTimeout(timer);
    }
  }, [glowColor]);

  if (!snapshot) return null;

  const { vida, alma, energia, levelVida, levelAlma, expVida, expAlma } = snapshot;

  const glowStyle = useMemo(() => {
    if (!glowColor) return {};
    return {
      boxShadow: `0 0 18px ${glowColor}, inset 0 0 10px ${glowColor}`,
      transition: "box-shadow 0.4s ease-in-out",
    };
  }, [glowColor]);

  return (
    <motion.div
      style={glowStyle}
      animate={{ scale: glowColor ? 1.02 : 1 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="p-4 bg-neutral-800 rounded-2xl shadow-md w-80 border border-gray-700 text-sm"
    >
      <LevelUpWatcher
        levelVida={levelVida}
        levelAlma={levelAlma}
        expVida={expVida}
        expAlma={expAlma}
        onGlow={setGlowColor}
      />

      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-bold">📊 Diagnóstico del Crisol</h2>
        <button
          onClick={() => setExpanded(!expanded)}
          className="px-2 py-1 bg-neutral-700 rounded-md hover:bg-neutral-600 transition"
        >
          {expanded ? "✕" : "⚙️"}
        </button>
      </div>

      <div className="space-y-2">
        <p>🔁 Ciclo: {cycle}</p>
        {vida && <VitalBar label="Vida" value={vida.hp} max={vida.maxHP} color="bg-red-500" />}
        {alma && <VitalBar label="Energía" value={alma.mp} max={alma.maxMP} color="bg-blue-500" />}
        {energia && <VitalBar label="Fuerza" value={energia.valor} max={energia.maxValor} color="bg-yellow-400" />}
        <VitalBar label="EXP Vida" value={expVida} max={100} color="bg-green-400" />
        <VitalBar label="EXP Alma" value={expAlma} max={100} color="bg-purple-400" />
      </div>

      {expanded && (
        <div className="mt-3 border-t border-neutral-600 pt-2 space-y-1">
          <p>🧬 Nivel de Vida: {levelVida}</p>
          <p>✨ EXP Vida: {expVida?.toFixed(1)} / 100</p>
          <p>🔮 Nivel de Alma: {levelAlma}</p>
          <p>✨ EXP Alma: {expAlma?.toFixed(1)} / 100</p>
        </div>
      )}
    </motion.div>
  );
}
