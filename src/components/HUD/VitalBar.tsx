"use client";
import React from "react";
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
  const percent = Math.min(100, Math.max(0, (max === 0 ? 0 : (value / max) * 100)));

  // 🎨 Colores dinámicos
  const barColor =
    label.includes("EXP Vida")
      ? "bg-gradient-to-r from-yellow-400 to-amber-500 shadow-yellow-500/50"
      : label.includes("EXP Alma")
      ? "bg-gradient-to-r from-violet-400 to-fuchsia-500 shadow-violet-500/50"
      : color === "green"
      ? "bg-green-500"
      : color === "blue"
      ? "bg-blue-500"
      : "bg-gray-400";

  const enableParticles = showParticles || label.includes("EXP");

  return (
    <div className="mb-3 relative">
      <p className="text-xs mb-1">{label}</p>
      <div className="relative h-4 bg-zinc-800 rounded-full overflow-hidden shadow-inner">
        <motion.div
          key={percent.toFixed(1)}
          className={`h-full ${barColor}`}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        {enableParticles && (
          <motion.div
            className="absolute top-0 left-0 w-full h-full pointer-events-none"
            animate={{
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.04, 1],
            }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div
              className={`absolute left-0 top-0 h-full w-1 ${
                label.includes("EXP Vida")
                  ? "bg-yellow-300 shadow-yellow-500/60"
                  : label.includes("EXP Alma")
                  ? "bg-violet-300 shadow-violet-500/60"
                  : ""
              } rounded-r-full blur-sm`}
            />
          </motion.div>
        )}
      </div>

      {showPercent && (
        <p className="text-right text-[10px] text-zinc-400 mt-0.5">
          {percent.toFixed(1)}%
        </p>
      )}
    </div>
  );
}
