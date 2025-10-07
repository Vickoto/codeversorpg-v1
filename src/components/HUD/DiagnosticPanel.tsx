"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { LevelUpWatcher } from "@/components/HUD/LevelUpWatcher";
import VitalBar from "./VitalBar";

// 🧪 Panel de Diagnóstico del Crisol v16.2
export default function DiagnosticPanel({ snapshot, cycle }: { snapshot: any; cycle: number }) {
  const [expanded, setExpanded] = useState(false);
  const [glowColor, setGlowColor] = useState<string | null>(null);

  // 🔦 Cerrar el panel al tocar fuera (modo móvil)
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      const panel = document.getElementById("diagnostic-panel");
      if (panel && !panel.contains(event.target as Node)) setExpanded(false);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, []);

  // ⏳ Efecto Glow (luz temporal)
  useEffect(() => {
    if (glowColor) {
      const timer = setTimeout(() => setGlowColor(null), 600);
      return () => clearTimeout(timer);
    }
  }, [glowColor]);

  // 💡 Optimización del estilo de brillo
  const glowStyle = useMemo(() => {
    if (!glowColor) return {};
    return {
      boxShadow: `0 0 18px ${glowColor}, inset 0 0 10px ${glowColor}`,
      transition: "box-shadow 0.4s ease-in-out",
    };
  }, [glowColor]);

  if (!snapshot) return null;

  const { vida, alma, energia } = snapshot;

  return (
    <motion.div
      id="diagnostic-panel"
      style={glowStyle}
      className={`p-4 bg-neutral-800 rounded-2xl shadow-md w-80 border border-gray-700 select-none`}
      animate={{
        scale: expanded ? 1.02 : 1,
      }}
      transition={{ duration: 0.3 }}
    >
      {/* 👁️ Watcher que detecta subida de nivel */}
      <LevelUpWatcher
        levelVida={vida?.nivel ?? 1}
        levelAlma={alma?.nivel ?? 1}
        expVida={vida?.exp ?? 0}
        expAlma={alma?.exp ?? 0}
        onGlow={setGlowColor}
      />

      {/* 🔘 Encabezado */}
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-bold">📊 Diagnóstico del Crisol</h2>
        <button
          onClick={() => setExpanded(!expanded)}
          className="px-2 py-1 bg-neutral-700 rounded-md hover:bg-neutral-600 transition"
        >
          {expanded ? "✕" : "⚙️"}
        </button>
      </div>

      {/* 🔁 Ciclo activo */}
      <div className="space-y-2 text-sm">
        <p>🔁 Ciclo: {cycle}</p>

        {/* 🩸 Vida */}
        {vida && (
          <>
            <VitalBar label="Vida" value={vida.hp} max={vida.maxHP} color="bg-red-500" />
            <VitalBar label="EXP Vida" value={vida.exp} max={vida.expMax} color="bg-green-400" />
          </>
        )}

        {/* 🔮 Alma */}
        {alma && (
          <>
            <VitalBar label="Alma" value={alma.mp} max={alma.maxMP} color="bg-blue-500" />
            <VitalBar label="EXP Alma" value={alma.exp} max={alma.expMax} color="bg-purple-400" />
          </>
        )}

        {/* ⚡ Energía */}
        {energia && (
          <VitalBar label="Energía" value={energia.valor} max={energia.maxValor} color="bg-yellow-400" />
        )}
      </div>

      {/* ⚙️ Zona expandible */}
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
