"use client";

import React, { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";

type Props = {
  label: string;
  value: number;
  max: number;
  color?: string;
  showPercent?: boolean;
};

export default function VitalBar({ label, value, max, color = "bg-green-500", showPercent = true }: Props) {
  const percent = Math.max(0, Math.min(100, (max === 0 ? 0 : (value / max) * 100)));
  const controls = useAnimation();
  const [displayValue, setDisplayValue] = useState<number>(value);

  // 🎚️ Animar el valor numérico (interpolación suave)
  useEffect(() => {
    const start = displayValue;
    const end = value;
    const diff = end - start;
    const duration = 250; // ms
    const startTime = performance.now();
    let raf = 0;

    function step(now: number) {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      setDisplayValue(start + diff * ease);
      if (t < 1) raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  // 🩸 Animar ancho de barra
  useEffect(() => {
    controls.start({ width: `${percent}%` });
  }, [percent, controls]);

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1 text-xs">
        <div className="font-medium">{label}</div>
        <div className="text-neutral-300">
          {Math.round(displayValue)} / {max}
          {showPercent && <span className="ml-2 text-neutral-400">({Math.round(percent)}%)</span>}
        </div>
      </div>

      <div className="w-full h-3 bg-neutral-700 rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${color}`}
          initial={{ width: 0 }}
          animate={controls}
          transition={{ duration: 0.35, ease: "easeOut" }}
          style={{ boxShadow: "inset 0 -2px 6px rgba(0,0,0,0.4)" }}
        />
      </div>
    </div>
  );
}
