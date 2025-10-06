// src/components/HUD/VitalBar.tsx
"use client";
import { motion } from "framer-motion";
import { usePulse } from "@/hooks/usePulse";

interface VitalBarProps {
  label: string;
  value: number;
  max: number;
  color: string;
}

export default function VitalBar({ label, value, max, color }: VitalBarProps) {
  const { intensity } = usePulse();
  const pct = Math.min((value / max) * 100, 100);
  const scale = 1 + 0.015 * intensity;

  return (
    <div className="w-full mb-1">
      <div className="flex justify-between text-xs text-gray-300">
        <span>{label}</span>
        <span>{Math.round(value)} / {Math.round(max)}</span>
      </div>
      <motion.div
        animate={{ scale }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        className="w-full bg-gray-800 rounded-md h-3 overflow-hidden"
      >
        <motion.div
          style={{ width: `${pct}%` }}
          className={`h-full ${color} shadow-inner`}
        />
      </motion.div>
    </div>
  );
}
