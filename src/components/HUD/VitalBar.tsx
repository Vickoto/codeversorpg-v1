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
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  const barColor =
    color === "green"
      ? "bg-green-500"
      : color === "blue"
      ? "bg-blue-500"
      : color === "yellow"
      ? "bg-yellow-400"
      : color === "violet"
      ? "bg-violet-400"
      : "bg-gray-400";

  const particleColor =
    color === "yellow"
      ? "bg-yellow-200 shadow-yellow-400/80"
      : color === "violet"
      ? "bg-violet-300 shadow-violet-500/80"
      : "";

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

        {/* ✨ Chispas visibles solo cuando showParticles es true */}
        {showParticles && particleColor && (
          <motion.div
            className="absolute top-0 left-0 h-full pointer-events-none"
            animate={{
              opacity: [0.3, 0.9, 0.3],
              x: ["0%", "98%", "0%"],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className={`h-full w-2 ${particleColor} blur-sm rounded-r-full`} />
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
