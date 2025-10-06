"use client";
import { motion } from "framer-motion";

type TrainingBarProps = {
  label: string;
  value: number;
  max: number;
  color?: string; // Tailwind color class or hex
  small?: boolean;
  showNumbers?: boolean;
};

export default function TrainingBar({
  label,
  value,
  max,
  color = "bg-emerald-400",
  small = false,
  showNumbers = true,
}: TrainingBarProps) {
  const ratio = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0;
  const height = small ? 8 : 12;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1">
        <span className={`text-xs ${small ? "text-zinc-300" : "text-zinc-200"}`}>{label}</span>
        {showNumbers && (
          <span className={`text-xs font-mono ${small ? "text-zinc-300" : "text-zinc-200"}`}>
            {Math.round(value)} / {Math.round(max)}
          </span>
        )}
      </div>

      <div className="w-full bg-zinc-800 rounded-full overflow-hidden" style={{ height }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${ratio * 100}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          className={`${color} h-full`}
        />
      </div>
    </div>
  );
}
