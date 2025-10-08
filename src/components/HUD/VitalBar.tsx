import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface VitalBarProps {
  label: string;
  value: number;
  max: number;
  color?: "green" | "blue" | "cyan" | "violet" | "gold";
  showParticles?: boolean;
}

interface Spark {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  opacity: number;
}

export default function VitalBar({
  label,
  value,
  max,
  color = "green",
  showParticles = false,
}: VitalBarProps) {
  const [prevValue, setPrevValue] = useState(value);
  const [sparks, setSparks] = useState<Spark[]>([]);

  useEffect(() => {
    if (value > prevValue && showParticles) {
      // Generar varias chispas al crecer la barra
      const newSparks: Spark[] = Array.from({ length: 6 }).map((_, i) => ({
        id: Date.now() + i,
        x: 0,
        y: 0,
        rotation: Math.random() * 360,
        scale: 1 + Math.random() * 0.5,
        opacity: 1,
      }));
      setSparks(newSparks);

      // Limpiar chispas después de 0.6s
      const timeout = setTimeout(() => setSparks([]), 600);
      return () => clearTimeout(timeout);
    }
    setPrevValue(value);
  }, [value, prevValue, showParticles]);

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
      : color === "gold"
      ? "bg-yellow-400"
      : "bg-gray-400";

  const sparkColor =
    color === "cyan"
      ? "bg-cyan-300 shadow-cyan-400/80"
      : color === "violet"
      ? "bg-violet-300 shadow-violet-500/80"
      : color === "gold"
      ? "bg-yellow-300 shadow-yellow-400/80"
      : "bg-white";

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

        {/* Chispas dinámicas saliendo desde abajo */}
        {sparks.map((spark) => (
          <motion.div
            key={spark.id}
            className={`absolute bottom-0 h-1 w-1 rounded-full ${sparkColor} pointer-events-none`}
            style={{ left: `${percent}%` }}
            initial={{ x: 0, y: 0, scale: 1, opacity: 1, rotate: spark.rotation }}
            animate={{
              x: [0, (Math.random() - 0.5) * 20],
              y: [0, -15 - Math.random() * 15], // suben hacia arriba
              scale: [spark.scale, 0.3],
              opacity: [1, 0],
              rotate: [spark.rotation, spark.rotation + 360],
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        ))}
      </div>
      <p className="text-right text-[10px] text-zinc-400 mt-0.5">{percent.toFixed(1)}%</p>
    </div>
  );
}
