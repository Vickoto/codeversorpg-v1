

'use client';

import { motion } from 'framer-motion';
import type { DamageType } from '@/lib/types';

type DamageNumberProps = {
  amount: number;
  type: DamageType;
};

export function DamageNumber({ amount, type }: DamageNumberProps) {
  const colorClasses = {
    'damage-min': 'text-white',
    'damage-max': 'text-yellow-400',
    'damage-crit': 'text-red-500 font-black text-6xl',
    'heal': 'text-green-400',
    'heal-crit': 'text-lime-300 font-black text-6xl',
    'miss': 'text-gray-400',
  };
  
  const color = colorClasses[type] || 'text-white';
  const isCrit = type.includes('crit');

  let text: string;
    if (type.startsWith('damage')) {
        text = `-${amount}`;
    } else if (type.startsWith('heal')) {
        text = `+${amount}`;
    } else {
        text = 'Fallo';
    }


  return (
    <motion.div
      initial={{ y: 0, opacity: 1, scale: 1 }}
      animate={{ y: -150, opacity: 0, scale: 1.5 }}
      transition={{ duration: 2, ease: "easeOut" }}
      className={`absolute top-1/4 left-1/2 -translate-x-1/2 text-5xl font-bold stroke-black [text-shadow:_3px_3px_3px_rgb(0_0_0_/_80%)] ${color}`}
      onAnimationComplete={(definition) => {
        // This is a bit of a hack to remove the element from the DOM after the animation
        // A more robust solution might involve a parent component managing the state
      }}
    >
      {text} {isCrit && <span className="text-2xl align-top">CRÍTICO</span>}
    </motion.div>
  );
}
