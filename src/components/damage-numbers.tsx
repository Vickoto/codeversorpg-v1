/**
 * @fileOverview El Sello del Crítico.
 * Este componente ahora entiende la diferencia entre golpes mínimos, máximos
 * y críticos, y muestra la marca "CRÍTICO" cuando es necesario.
 */
'use client';

import { motion } from 'framer-motion';
import type { DamageType } from '@/lib/types';

type DamageNumberProps = {
  amount: number;
  type: DamageType;
};

export function DamageNumber({ amount, type }: DamageNumberProps) {
  const colorClasses: Record<DamageType, string> = {
    'damage-min': 'text-white',
    'damage-max': 'text-yellow-300',
    'damage-crit': 'text-red-500 font-black text-6xl',
    'heal': 'text-green-400',
    'heal-crit': 'text-lime-300 font-black text-6xl',
    'miss': 'text-gray-400',
  };
  
  const color = colorClasses[type] || 'text-white';
  const isCrit = type.includes('crit');

  let text: string;
    if (type.startsWith('damage')) {
        text = `-${Math.round(amount)}`;
    } else if (type.startsWith('heal')) {
        text = `+${Math.round(amount)}`;
    } else {
        text = 'Fallo';
    }


  return (
    <motion.div
      initial={{ y: 0, opacity: 1, scale: isCrit ? 1.5 : 1 }}
      animate={{ y: -150, opacity: 0, scale: isCrit ? 2.5 : 1.5 }}
      transition={{ duration: 2, ease: "easeOut" }}
      className={`absolute top-1/4 left-1/2 -translate-x-1/2 text-5xl font-bold stroke-black [text-shadow:_3px_3px_3px_rgb(0_0_0_/_80%)] ${color}`}
      onAnimationComplete={(definition) => {
        // La gestión del estado de los eventos de daño se maneja en el componente padre.
      }}
    >
      {text} {isCrit && <span className="text-2xl align-top ml-2">¡CRÍTICO!</span>}
    </motion.div>
  );
}
