"use client";
import React from "react";
import { motion } from "framer-motion";

type Props = {
  label: string;
  value: number;
  max: number;
  color?: string;
  showPercent?: boolean;
};

export default function VitalBar({ label, value, max, color = "bg-green-500", showPercent = true }: Props) {
  const percent = Math.min(100, Math.max(0, (max === 0 ? 0 : (value / max) * 100)));

  return (
    <div className="flex flex-col gap-1 w-full">
      <div className="flex justify-between text-xs text-gray-300">
        <span className="uppercase">{label}</span>
        {showPercent ? <span className="font-mono text-[11px]">{value.toFixed(1)} / {max}</span> : null}
      </div>

      <div className="w-full h-3 bg-gray-800 rounded-lg overflow-hidden relative">
        <motion.div
          className={`${color} h-full`}
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
