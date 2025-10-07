"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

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
  const [particles, setParticles] = useState<{id:number, x:number, y:number}[]>([]);

  const spawnParticles = () => {
    const newParticles = Array.from({length: 5}, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100, // posición horizontal inicial en %
      y: Math.random() * 20 - 10  // posición vertical inicial (alrededor de la barra)
    }));
    setParticles(prev => [...prev, ...newParticles].slice(-25)); // Limita el número de partículas en pantalla
  };

  useEffect(() => {
    if (showParticles && value > prevValue) {
      spawnParticles();
    }
    setPrevValue(value);
  }, [value, showParticles]);

  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  const barColor =
    color === "green"
      ? "bg-green-500"
      : color === "blue"
      ? "bg-blue-500"
      : color === "cyan"
      ? "bg-cyan-400"
      : color === "violet"
      ? "bg-violet-400"
      : "bg-gray-400";
  
  const particleBaseColor = 
      color === "cyan" ? "bg-cyan-300" :
      color === "violet" ? "bg-violet-300" : "bg-yellow-300";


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
              className={`absolute w-1.5 h-1.5 ${particleBaseColor} rounded-full`}
              style={{ left: `${p.x}%`, top: `${p.y + 8}px` }} // +8 para centrar verticalmente
              initial={{ opacity: 1, scale: 1 }}
              animate={{ y: p.y - 30, opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              onAnimationComplete={() => setParticles(prev => prev.filter(pt => pt.id !== p.id))}
            />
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
