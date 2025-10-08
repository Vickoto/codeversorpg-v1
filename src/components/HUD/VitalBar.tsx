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
  const [triggerSpark, setTriggerSpark] = useState(false);

  useEffect(() => {
    if (value > prevValue && showParticles) {
      setTriggerSpark(true);
      setTimeout(() => setTriggerSpark(false), 500); // duración chispa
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

        {/* Partículas en la punta derecha */}
        {triggerSpark && showParticles && (
          <motion.div
            className="absolute top-0 h-full pointer-events-none flex items-center"
            style={{ left: `${percent}%` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 0.9, 0.3], x: [0, 6, -4], scale: [1, 1.2, 1] }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <div className={`h-full w-2 ${sparkColor} blur-sm rounded-r-full`} />
          </motion.div>
        )}
      </div>
      <p className="text-right text-[10px] text-muted-foreground mt-0.5">{percent.toFixed(1)}%</p>
    </div>
  );
}
