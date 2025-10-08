"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface VitalBarProps {
  label: string;
  value: number;
  max: number;
  color?: "green" | "blue" | "cyan" | "violet" | "gold";
  showParticles?: boolean;
}

export default function VitalBar({
  label,
  value,
  max,
  color = "green",
  showParticles = false,
}: VitalBarProps) {
  const [prevValue, setPrevValue] = useState(value);
  const [sparks, setSparks] = useState<number[]>([]);

  useEffect(() => {
    if (value > prevValue && showParticles) {
      // Crear varias partículas cada vez que sube
      const newSparks = Array.from({ length: 5 }, () => Math.random());
      setSparks(newSparks);
      const timer = setTimeout(() => setSparks([]), 400);
      return () => clearTimeout(timer);
    }
    setPrevValue(value);
  }, [value, prevValue, showParticles]);

  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  const barColor =
    color === "green" ? "bg-green-500" :
    color === "blue" ? "bg-blue-500" :
    color === "cyan" ? "bg-cyan-400" :
    color === "violet" ? "bg-violet-400" :
    color === "gold" ? "bg-yellow-400" :
    "bg-gray-400";

  const sparkleColor =
    color === "cyan" ? "bg-cyan-300 shadow-cyan-400/80" :
    color === "violet" ? "bg-violet-300 shadow-violet-500/80" :
    color === "gold" ? "bg-yellow-300 shadow-yellow-500/80" :
    "";

  return (
    <div className="mb-3 relative">
      <p className="text-xs mb-1">{label}</p>
      <div className="relative h-4 bg-zinc-800 rounded-full overflow-hidden">
        {/* Barra principal */}
        <motion.div
          className={`h-full ${barColor}`}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />

        {/* Partículas tipo estrella */}
        {sparks.map((s, idx) => (
          <motion.div
            key={idx}
            className={`absolute top-0 h-1 w-1 rounded-full ${sparkleColor}`}
            style={{ left: `${s * percent}%` }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: [0, 1, 0], scale: [1, 1.5, 0.5] }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        ))}
      </div>
      <p className="text-right text-[10px] text-zinc-400 mt-0.5">{percent.toFixed(1)}%</p>
    </div>
  );
}
