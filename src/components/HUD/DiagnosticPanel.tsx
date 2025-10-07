"use client";

import React, { useEffect, useState, useMemo } from "react";
import VitalBar from "./VitalBar";
import LevelUpWatcher from "./LevelUpWatcher";
import { motion } from "framer-motion";

type Props = {
  snapshot: any;
  cycle: number;
};

export default function DiagnosticPanel({ snapshot, cycle }: Props) {
  const [glowColor, setGlowColor] = useState<string | null>(null);

  const glowStyle = useMemo(() => {
    if (!glowColor) return {};
    return {
      boxShadow: `0 0 18px ${glowColor}, inset 0 0 10px ${glowColor}`,
      transition: "box-shadow 0.4s ease-in-out",
    };
  }, [glowColor]);

  const Particle = ({ color }: { color: string }) => (
    <motion.span
      className="absolute w-1 h-1 rounded-full"
      style={{
        backgroundColor: color,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 5}%`,
        filter: "blur(1px)",
      }}
      animate={{ x: [0, 150], y: [0, -30], opacity: [1, 0] }}
      transition={{ duration: 1.2 + Math.random() * 0.6, ease: "easeOut", repeat: Infinity }}
    />
  );

  const EnergyParticles = ({ color }: { color: string }) => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 8 }).map((_, i) => (
        <Particle key={i} color={color} />
      ))}
    </div>
  );

  return (
    <div
      className="relative p-4 bg-neutral-900/80 text-white rounded-2xl shadow-lg w-[420px]"
      style={glowStyle}
    >
      <h2 className="text-center text-lg font-semibold mb-3 text-amber-400">
        Panel de Diagnóstico ⚙️
      </h2>
      <p className="text-sm mb-2 text-gray-400">Ciclo: {cycle}</p>

      <div className="relative mb-4">
        <VitalBar label="HP" value={snapshot.hp} max={snapshot.maxHp} color="bg-green-500" />
        <EnergyParticles color="#4ade80" />
      </div>

      <div className="relative mb-4">
        <VitalBar label="MP" value={snapshot.mp} max={snapshot.maxMp} color="bg-blue-500" />
        <EnergyParticles color="#60a5fa" />
      </div>

      <div className="relative mb-4">
        <VitalBar
          label={`EXP Vida (Lv ${snapshot.levelVida ?? 1})`}
          value={snapshot.expVida ?? 0}
          max={100}
          color="bg-yellow-400"
        />
        <EnergyParticles color="#facc15" />
      </div>

      <div className="relative mb-2">
        <VitalBar
          label={`EXP Alma (Lv ${snapshot.levelAlma ?? 1})`}
          value={snapshot.expAlma ?? 0}
          max={100}
          color="bg-purple-500"
        />
        <EnergyParticles color="#c084fc" />
      </div>

      <LevelUpWatcher
        levelVida={snapshot.levelVida}
        levelAlma={snapshot.levelAlma}
        expVida={snapshot.expVida}
        expAlma={snapshot.expAlma}
        onGlow={setGlowColor}
      />
    </div>
  );
}
