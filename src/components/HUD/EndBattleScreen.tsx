'use client';

import React from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";

interface EndBattleScreenProps {
  show: boolean;
  expVidaGained: number;
  expAlmaGained: number;
  levelUpVida?: boolean;
  levelUpAlma?: boolean;
  onClose: () => void;
}

export default function EndBattleScreen({
  show, expVidaGained, expAlmaGained, levelUpVida, levelUpAlma, onClose
}: EndBattleScreenProps) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <motion.div
        className="bg-zinc-900/90 p-6 rounded-2xl shadow-2xl border border-zinc-700 text-white w-96"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <h2 className="text-2xl font-bold mb-4 text-center">🏆 Fin de Batalla</h2>

        <div className="space-y-3 text-center">
          <div>EXP Vida Ganada: <span className="font-semibold text-yellow-400">{expVidaGained.toFixed(2)}</span></div>
          <div>EXP Alma Ganada: <span className="font-semibold text-violet-400">{expAlmaGained.toFixed(2)}</span></div>
          {levelUpVida && <div className="text-lg text-yellow-300 font-bold animate-pulse">¡Nivel Vida Subido!</div>}
          {levelUpAlma && <div className="text-lg text-violet-300 font-bold animate-pulse">¡Nivel Alma Subido!</div>}
        </div>

        <Button
          className="mt-6 w-full bg-green-500 hover:bg-green-600 py-2 rounded-xl font-semibold"
          onClick={onClose}
        >
          Continuar
        </Button>
      </motion.div>
    </div>
  );
}
