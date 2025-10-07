"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import VitalBar from "./VitalBar";
import LevelUpWatcher from "./LevelUpWatcher";
import { useTrainingLoop } from "@/hooks/useTrainingLoop";

export default function DiagnosticPanel() {
  const { snapshot, cycle } = useTrainingLoop();
  const [visible, setVisible] = useState(true);
  const [glowColor, setGlowColor] = useState<string | null>(null);
  const [expGain, setExpGain] = useState<{ vida: number; alma: number } | null>(null);
  const [showExpPopup, setShowExpPopup] = useState(false);

  if (!snapshot) return null;

  const {
    vida = 100,
    energia = 100,
    expVida = 0,
    expAlma = 0,
    levelVida = 1,
    levelAlma = 1,
  } = snapshot;

  const handleGlow = (color: string) => {
    setGlowColor(color);
    setTimeout(() => setGlowColor(null), 1200);
  };

  useEffect(() => {
    const gain = {
      vida: (Math.random() * 2.5).toFixed(1),
      alma: (Math.random() * 1.8).toFixed(1),
    };
    setExpGain({ vida: parseFloat(gain.vida), alma: parseFloat(gain.alma) });
    setShowExpPopup(true);
    const t = setTimeout(() => setShowExpPopup(false), 1200);
    return () => clearTimeout(t);
  }, [cycle]);

  const playBeep = (freq = 220, duration = 200) => {
    const audio = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = "square";
    osc.frequency.value = freq;
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start();
    gain.gain.setValueAtTime(0.2, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + duration / 1000);
    osc.stop(audio.currentTime + duration / 1000);
  };

  const glowStyle = useMemo(() => {
    if (!glowColor) return {};
    return { boxShadow: `0 0 20px ${glowColor}, inset 0 0 10px ${glowColor}` };
  }, [glowColor]);

  useEffect(() => {
    const handler = () => setVisible(false);
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      className="fixed bottom-6 right-6 w-80 bg-zinc-900/90 backdrop-blur-md rounded-2xl border border-zinc-700 p-4 text-white shadow-lg"
      style={glowStyle}
      animate={{ opacity: 1, scale: 1 }}
      initial={{ opacity: 0, scale: 0.9 }}
    >
      <h2 className="text-lg font-bold mb-3 text-center">📊 Diagnóstico del Crisol</h2>

      <VitalBar label="Vida" value={vida} max={100} color="bg-red-500" />
      <VitalBar label="Energía" value={energia} max={100} color="bg-yellow-400" />

      <div className="mt-3">
        <VitalBar label={`EXP Vida Lv.${levelVida}`} value={expVida} max={100} color="bg-green-500" />
        <VitalBar label={`EXP Alma Lv.${levelAlma}`} value={expAlma} max={100} color="bg-indigo-500" />
      </div>

      <AnimatePresence>
        {showExpPopup && expGain && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: -10 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 bg-zinc-800/80 text-xs px-3 py-1 rounded-lg border border-zinc-700"
          >
            +{expGain.vida} EXP Vida / +{expGain.alma} EXP Alma
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={(e) => {
          e.stopPropagation();
          playBeep(440, 150);
        }}
        className="absolute top-2 right-2 text-sm bg-zinc-700/60 hover:bg-zinc-600 rounded-lg px-2 py-1"
      >
        🔊
      </button>

      <LevelUpWatcher
        levelVida={levelVida}
        levelAlma={levelAlma}
        expVida={expVida}
        expAlma={expAlma}
        onGlow={(color) => {
          handleGlow(color);
          playBeep(880, 250);
        }}
      />
    </motion.div>
  );
}
