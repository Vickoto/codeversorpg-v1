
"use client";

import { Effect, EffectType } from "@/lib/types/effects";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props {
  effect: Omit<Effect, 'id'>;
  onAnimationComplete?: () => void;
}

export default function FloatingNumber({ effect, onAnimationComplete }: Props) {
  const colorClass = {
    [EffectType.DAMAGE]: "text-red-500 [text-shadow:_0_0_8px_#ef4444]",
    [EffectType.HEAL]: "text-green-400 [text-shadow:_0_0_8px_#22c55e]",
    [EffectType.HOT]: "text-yellow-400 [text-shadow:_0_0_8px_#facc15]",
    [EffectType.DOT]: "text-red-700 [text-shadow:_0_0_8px_#b91c1c]",
    [EffectType.BUFF]: "text-blue-400 [text-shadow:_0_0_8px_#3b82f6]",
    [EffectType.DEBUFF]: "text-purple-500 [text-shadow:_0_0_8px_#a855f7]",
  }[effect.type];

  const critClass = effect.crit ? "font-black text-2xl" : "font-bold text-xl";
  const displayText = `${effect.type === EffectType.HEAL || effect.type === EffectType.HOT ? '+' : ''}${effect.value}`;

  return (
    <motion.span
      initial={{ y: 0, opacity: 1, scale: 1 }}
      animate={{ y: -80, opacity: 0, scale: effect.crit ? 1.5 : 1 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      onAnimationComplete={onAnimationComplete}
      className={cn(
        "absolute whitespace-nowrap pointer-events-none",
        colorClass,
        critClass
      )}
       style={{ left: effect.position.x, top: effect.position.y, transform: 'translateX(-50%)' }}
    >
      {displayText}
    </motion.span>
  );
}
