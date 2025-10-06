// src/components/HUD/VitalBar.tsx
"use client";
import { motion } from "framer-motion";

type VitalBarProps = {
  label: string;
  percent: number;
  color: string;
  current: number;
  max: number;
};

export default function VitalBar({ label, percent, color, current, max }: VitalBarProps) {
  const isLow = percent < 30;
  const pulseScale = isLow ? [1, 1.05, 1] : [1];
  const glowOpacity = isLow ? [0.3, 1, 0.3] : [0];

  return (
    <div className="relative">
      <div className="flex justify-between text-xs mb-1">
        <span className={`text-${color}-300`}>{label}</span>
        <span>{current.toFixed(1)} / {max.toFixed(1)}</span>
      </div>
      <div className={`w-full h-2 bg-${color}-900/30 rounded-full overflow-hidden relative border border-${color}-500/30`}>
        <motion.div
          className={`absolute inset-0 h-full bg-gradient-to-r from-${color}-600 to-${color}-400`}
          style={{ width: `${percent}%`, boxShadow: `0 0 6px var(--glow-color)` }}
           animate={{ 
            width: `${percent}%`, 
            scale: pulseScale,
            '--glow-color': `hsl(var(--${color}-500) / ${glowOpacity})`
           }}
          transition={{
            duration: 0.6,
            repeat: isLow ? Infinity : 0,
            ease: "easeInOut",
          }}
        />
      </div>
    </div>
  );
}
