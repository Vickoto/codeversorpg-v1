
"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2 } from "lucide-react";
import VitalBar from "./VitalBar";
import LevelUpWatcher from "./LevelUpWatcher";
import { useTrainingLoop } from "@/hooks/useTrainingLoop";

export default function DiagnosticPanel() {
  const { stats } = useTrainingLoop();
  const [visible, setVisible] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [glowColor, setGlowColor] = useState<string | null>(null);

  // 🎵 Inicialización de sonido 8-bit
  const playSound = (frequency: number, duration = 150) => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.type = "square";
      oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      oscillator.connect(gain);
      gain.connect(ctx.destination);
      oscillator.start();
      oscillator.stop(ctx.currentTime + duration / 1000);
    } catch {
      /* ignore */
    }
  };

  // 💡 Efecto Glow dinámico
  const glowStyle = useMemo(() => {
    if (!glowColor) return {};
    return {
      boxShadow: `0 0 18px ${glowColor}, inset 0 0 10px ${glowColor}`,
    };
  }, [glowColor]);

  // 📱 Ocultar si se hace click/tap fuera
  useEffect(() => {
    const handleClick = (e: MouseEvent | TouchEvent) => {
      const panel = document.getElementById("diagnostic-panel");
      if (panel && !panel.contains(e.target as Node)) {
        setVisible(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("touchstart", handleClick);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("touchstart", handleClick);
    };
  }, []);

  if (!stats) {
     return <div className="text-white">Cargando simulación...</div>
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* 🔊 Botón sonido */}
      <button
        onClick={() => setSoundEnabled(!soundEnabled)}
        className="absolute -top-8 right-2 bg-gray-800 text-white p-1.5 rounded-full hover:bg-gray-700 transition"
      >
        <Volume2 className={`w-5 h-5 ${soundEnabled ? "text-green-400" : "text-gray-500"}`} />
      </button>

      {/* 🧩 Panel de Diagnóstico */}
      <AnimatePresence>
        {visible && (
          <motion.div
            id="diagnostic-panel"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.3 }}
            style={glowStyle}
            className="w-64 bg-gray-900/90 rounded-2xl p-4 text-sm text-white border border-gray-700 shadow-xl backdrop-blur-md"
          >
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-base font-bold">📊 Diagnóstico del Crisol</h2>
              <button
                onClick={() => setVisible(false)}
                className="text-gray-400 hover:text-red-400 transition"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-400 mb-2">🔁 Ciclo: {Math.floor(Math.random() * 100)}</p>

            {/* Barras principales */}
            <VitalBar label="Vida" value={stats.hp} max={stats.maxHp} color="bg-red-500" />
            <VitalBar label="Alma" value={stats.mp} max={stats.maxMp} color="bg-blue-500" />
            
            {/* Barras de experiencia */}
            <VitalBar
              label={`EXP Vida Lv.${stats.levelVida}`}
              value={stats.expVida}
              max={stats.expMaxVida}
              color="bg-green-400"
            />
            <VitalBar
              label={`EXP Alma Lv.${stats.levelAlma}`}
              value={stats.expAlma}
              max={stats.expMaxAlma}
              color="bg-purple-400"
            />

            {/* Glow + Sonidos */}
            <LevelUpWatcher
              levelVida={stats.levelVida}
              levelAlma={stats.levelAlma}
              expVida={stats.expVida}
              expAlma={stats.expAlma}
              onGlow={(color) => {
                setGlowColor(color);
                playSound(color === "green" ? 880 : 660, 250);
                setTimeout(() => setGlowColor(null), 400);
              }}
              onLevel={(which) => {
                if (which === "vida") playSound(1040, 300);
                if (which === "alma") playSound(760, 300);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🔘 Botón flotante para volver a mostrar */}
      {!visible && (
        <button
          onClick={() => setVisible(true)}
          className="mt-2 bg-gray-800/80 hover:bg-gray-700 text-white px-3 py-1 rounded-lg border border-gray-700 text-xs transition"
        >
          Mostrar Panel
        </button>
      )}
    </div>
  );
}
