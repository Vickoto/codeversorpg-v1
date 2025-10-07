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
  const [triggerSpark, setTriggerSpark] = useState(false);

  useEffect(() => {
    if (value > prevValue && showParticles) {
      setTriggerSpark(true);
      setTimeout(() => setTriggerSpark(false), 1500);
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
      : color === "yellow"
      ? "bg-yellow-400"
      : "bg-gray-400";

  const sparkleColor =
    color === "cyan"
      ? "bg-cyan-300 shadow-cyan-400/80"
      : color === "violet"
      ? "bg-violet-300 shadow-violet-400/80"
      : color === "yellow"
      ? "bg-yellow-300 shadow-yellow-400/80"
      : "";

  return (
    <div className="mb-3 relative">
      <p className="text-xs mb-1">{label}</p>
      <div className="relative h-4 bg-zinc-800 rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${barColor}`}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />

        {/* ✨ Efecto chispas SOLO cuando sube EXP */}
        {triggerSpark && (
          <motion.div
            className="absolute top-0 left-0 w-full h-full pointer-events-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0.3, 0.8, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            <div
              className={`absolute left-0 top-0 h-full w-2 ${sparkleColor} rounded-r-full blur-sm`}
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
