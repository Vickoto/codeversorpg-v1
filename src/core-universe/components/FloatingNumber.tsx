/**
 * @fileOverview El Sello Flotante.
 * Muestra números de daño/curación en la Arena.
 */
"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Effect, EffectType } from "../types";
import clsx from 'clsx';

export default function FloatingNumber({ effect }: { effect: Effect }) {
  const colorClass = 
    effect.type === EffectType.DAMAGE ? "text-red-400 drop-shadow-[0_0_8px_#ff0000]" :
    effect.type === EffectType.HEAL ? "text-green-400 drop-shadow-[0_0_8px_#00ff66]" :
    "text-white";

  return (
    <>
      <style jsx>{`
        @keyframes floatUp {
          0% { opacity: 1; transform: translate(-50%, 0); }
          100% { opacity: 0; transform: translate(-50%, -80px); }
        }
        .animate-float-up { animation: floatUp 1.5s ease-out forwards; }
      `}</style>
      <div
        className={clsx(
          "absolute text-xl font-bold transition-all duration-1000 ease-out pointer-events-none animate-float-up",
          colorClass
        )}
        style={{
          left: effect.position.x,
          top: effect.position.y,
          transform: "translate(-50%, -50%)",
        }}
      >
        {effect.type === "DAMAGE" ? effect.value : `+${effect.value}`}
      </div>
    </>
  );
}
