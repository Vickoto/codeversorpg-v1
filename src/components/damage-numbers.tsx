

'use client';

import { motion } from 'framer-motion';

type DamageNumberProps = {
  amount: number;
  type: 'damage' | 'heal' | 'miss';
};

export function DamageNumber({ amount, type }: DamageNumberProps) {
  const color = {
    damage: 'text-red-500',
    heal: 'text-green-400',
    miss: 'text-gray-400',
  }[type];

  const text = type === 'miss' ? 'Fallo' : `+${amount}`;

  return (
    <motion.div
      initial={{ y: 0, opacity: 1, scale: 1 }}
      animate={{ y: -100, opacity: 0, scale: 1.3 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className={`absolute top-1/4 left-1/2 -translate-x-1/2 text-5xl font-bold stroke-black [text-shadow:_2px_2px_2px_rgb(0_0_0_/_80%)] ${color}`}
      onAnimationComplete={(definition) => {
        // This is a bit of a hack to remove the element from the DOM after the animation
        // A more robust solution might involve a parent component managing the state
      }}
    >
      {type === 'damage' ? `-${amount}` : `+${amount}`}
    </motion.div>
  );
}
