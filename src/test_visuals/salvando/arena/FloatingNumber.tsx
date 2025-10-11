/**
 * @fileOverview El número flotante individual.
 * Muestra el valor de un efecto de combate.
 */
'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Effect, EffectType } from "./types";
import clsx from 'clsx';

export default function FloatingNumber({ effect }: { effect: Effect }) {
  const colorClass = 
    effect.type === EffectType.DAMAGE ? "text-red-400 drop-shadow-[0_0_8px_#ff0000]" :
    effect.type === EffectType.HEAL ? "text-green-400 drop-shadow-[0_0_8px_#00ff66]" :
    "text-white";

  return (
    <motion.div
      className={clsx(
        "absolute text-2xl font-bold transition-all duration-1000 ease-out pointer-events-none",
        colorClass
      )}
      style={{
        left: effect.position.x,
        top: effect.position.y,
        transform: "translate(-50%, -50%)",
      }}
      initial={{ opacity: 1, y: 0, scale: 1 }}
      animate={{ opacity: 0, y: -80, scale: 1.5 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      onAnimationComplete={() => {
        // La eliminación del DOM se gestiona en el componente padre
      }}
    >
      {effect.type === EffectType.DAMAGE ? effect.value : `+${effect.value}`}
    </motion.div>
  );
}
