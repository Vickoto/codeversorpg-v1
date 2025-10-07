
"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Particle = {
  id: number;
  x: number;
  y: number;
  size: number;
  initialRotation: number;
  endRotation: number;
};

type Props = {
  label: string;
  value: number;
  max: number;
  color?: string;
  showPercent?: boolean;
  showParticles?: boolean;
};

export default function VitalBar({
  label,
  value,
  max,
  color = "green",
  showPercent = true,
  showParticles = false,
}: Props) {
  const [prevValue, setPrevValue] = useState(value);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (showParticles && value > prevValue) {
      const spawnParticles = () => {
        const newParticles = Array.from({ length: 5 }, (_, i) => ({
          id: Date.now() + i,
          x: Math.random() * 100,
          y: Math.random() * 20 - 10,
          size: 1 + Math.random() * 2,
          initialRotation: Math.random() * 360,
          endRotation: Math.random() * 720,
        }));
        setParticles((prev) => [...prev, ...newParticles].slice(-25));
      };
      spawnParticles();
    }
    setPrevValue(value);
  }, [value, prevValue, showParticles]);

  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  const barColor =
    color === "green"
      ? "bg-green-500"
      : color === "blue"
      ? "bg-blue-500"
      : color === "cyan" // EXP Vida
      ? "bg-gradient-to-r from-yellow-400 to-amber-500"
      : color === "violet" // EXP Alma
      ? "bg-violet-400"
      : "bg-gray-400";
      
  const particleBaseColor =
    color === "cyan"
      ? "#fef08a" // Tono dorado claro para partículas
      : color === "violet"
      ? "#c084fc"
      : "#facc15";

  return (
    <div className="mb-3 relative">
      <p className="text-xs mb-1">{label}</p>
      <div className="relative h-4 bg-zinc-800 rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${barColor}`}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
        
        <div className="absolute inset-0 pointer-events-none">
          {particles.map(p => (
            <motion.div
              key={p.id}
              className="absolute text-2xl"
              style={{
                left: `${p.x}%`,
                top: `${p.y + 8}px`,
                color: particleBaseColor,
                textShadow: `0 0 8px ${particleBaseColor}`
              }}
              initial={{ opacity: 1, scale: p.size / 2, rotate: p.initialRotation }}
              animate={{ y: p.y - 30, opacity: 0, scale: 0.5, rotate: p.endRotation }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              onAnimationComplete={() => setParticles(prev => prev.filter(pt => pt.id !== p.id))}
            >
              ✦
            </motion.div>
          ))}
        </div>
      </div>

      {showPercent && (
        <p className="text-right text-[10px] text-zinc-400 mt-0.5">
          {percent.toFixed(1)}%
        </p>
      )}
    </div>
  );
}
