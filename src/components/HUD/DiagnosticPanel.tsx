"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import LevelUpWatcher from "@/components/HUD/LevelUpWatcher"; // ✅ export default
import VitalBar from "./VitalBar";

// 🎛️ Panel de Diagnóstico del Crisol v15.15 — con barras de EXP
export default function DiagnosticPanel({ snapshot, cycle }: { snapshot: any, cycle: number }) {
  const [expanded, setExpanded] = useState(false);
  const [glowColor, setGlowColor] = useState<string | null>(null);

  // 🔁 Temporizador del resplandor
  useEffect(() => {
    if (glowColor) {
      const timer = setTimeout(() => setGlowColor(null), 500);
      return () => clearTimeout(timer);
    }
  }, [glowColor]);

  if (!snapshot) return null;

  const { vida, alma, energia } = snapshot;

  // 💡 Efecto Glow dinámico
  const glowStyle = useMemo(() => {
    if (!glowColor) return {};
    return {
      boxShadow: `0 0 18px ${glowColor}, inset 0 0 10px ${glowColor}`,
      borderColor: glowColor,
    };
  }, [glowColor]);

  return (
    <motion.div
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      style={glowStyle}
      className="p-4 bg-neutral-800 rounded-2xl shadow-md w-80 border border-gray-700"
    >
      {/* 👁️ Observador de subidas de nivel */}
      <LevelUpWatcher
        levelVida={vida?.nivel ?? 1}
        levelAlma={alma?.nivel ?? 1}
        expVida={vida?.exp ?? 0}
        expAlma={alma?.exp ?? 0}
        onGlow={setGlowColor}
      />

      {/* 🔖 Encabezado */}
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-bold">📊 Diagnóstico del Crisol</h2>
        <button
          onClick={() => setExpanded(!expanded)}
          className="px-2 py-1 bg-neutral-700 rounded-md hover:bg-neutral-600 transition"
        >
          {expanded ? "✕" : "⚙️"}
        </button>
      </div>

      {/* 💫 Barras principales */}
      <div className="space-y-2 text-sm">
        <p>🔁 Ciclo: {cycle}</p>

        {vida && <VitalBar label="Vida" value={vida.hp} max={vida.maxHP} color="bg-red-500" />}
        {alma && <VitalBar label="Alma" value={alma.mp} max={alma.maxMP} color="bg-blue-500" />}
        {energia && <VitalBar label="Energía" value={energia.valor} max={energia.maxValor} color="bg-yellow-400" />}

        {/* 🧬 Nuevas barras de experiencia */}
        {vida && (
          <VitalBar
            label={`EXP Vida Lv.${vida.nivel}`}
            value={vida.exp}
            max={vida.expMax || 100}
            color="bg-rose-400"
            showPercent={true}
          />
        )}
        {alma && (
          <VitalBar
            label={`EXP Alma Lv.${alma.nivel}`}
            value={alma.exp}
            max={alma.expMax || 100}
            color="bg-indigo-400"
            showPercent={true}
          />
        )}
      </div>

      {/* ⚙️ Sección expandible */}
      {expanded && (
        <div className="mt-3 border-t border-neutral-600 pt-2 space-y-1 text-sm">
          <p>🧬 Nivel de Vida: {vida?.nivel}</p>
          <p>✨ EXP Vida: {vida?.exp?.toFixed(1)} / {vida?.expMax}</p>
          <p>🔮 Nivel de Alma: {alma?.nivel}</p>
          <p>✨ EXP Alma: {alma?.exp?.toFixed(1)} / {alma?.expMax}</p>
        </div>
      )}
    </motion.div>
  );
}
