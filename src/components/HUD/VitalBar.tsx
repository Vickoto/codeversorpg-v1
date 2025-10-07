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
  const percent = Math.max(0, Math.min(100, (max === 0 ? 0 : (value / max) * 100)));

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs mb-1 text-gray-300">
        <span>{label}</span>
        {showPercent && <span>{percent.toFixed(1)}%</span>}
      </div>
      <div className="relative w-full h-4 bg-neutral-700 rounded-full overflow-hidden">
        <motion.div
          className={`absolute h-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
