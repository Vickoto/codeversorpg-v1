"use client";
import { useState, useEffect } from "react";
import LevelUpEffect from "@/components/HUD/LevelUpEffect";

export default function LevelUpTestPage() {
  const [trigger, setTrigger] = useState(false);

  // 🔊 Generador de sonido 8-bit al subir nivel
  function playLevelUpSound() {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "square"; // sonido tipo 8-bit
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.2);

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } catch (err) {
      console.warn("No se pudo reproducir el sonido:", err);
    }
  }

  function handleLevelUp() {
    setTrigger(true);
    playLevelUpSound();
    setTimeout(() => setTrigger(false), 300);
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-neutral-900 text-white">
      <h1 className="text-2xl font-bold mb-6">🎮 Prueba de Efecto de Subida de Nivel</h1>

      <button
        onClick={handleLevelUp}
        className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 active:bg-cyan-700 rounded-xl text-lg font-semibold transition"
      >
        Subir Nivel ✨
      </button>

      <div className="relative w-96 h-24 mt-10 bg-neutral-800 rounded-2xl flex items-center justify-center overflow-hidden border border-cyan-400">
        <p className="text-cyan-300 font-medium">Área de prueba del efecto</p>
        <LevelUpEffect trigger={trigger} color="#00ffff" />
      </div>

      <p className="mt-6 text-sm text-neutral-400">
        (Pulsa el botón para ver el destello y escuchar el sonido retro)
      </p>
    </main>
  );
}