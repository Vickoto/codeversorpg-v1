
'use client';

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";

interface LootItem {
  name: string;
  icon: string; // URL o emoji
}

interface EndBattleScreenProps {
  show: boolean;
  expVidaGained: number;
  expAlmaGained: number;
  loot?: { codex: number; items: LootItem[] };
  levelUpVida?: boolean;
  levelUpAlma?: boolean;
  onClose: () => void;
}

export default function EndBattleScreen({
  show, expVidaGained, expAlmaGained, loot, levelUpVida, levelUpAlma, onClose
}: EndBattleScreenProps) {
  const [displayExpVida, setDisplayExpVida] = useState(0);
  const [displayExpAlma, setDisplayExpAlma] = useState(0);

  useEffect(() => {
    if (!show) {
        // Resetear al cerrar
        setDisplayExpVida(0);
        setDisplayExpAlma(0);
        return;
    };

    let vida = 0;
    const vidaInterval = setInterval(() => {
      const increment = Math.ceil(expVidaGained / 20) || 1;
      vida += increment;
      if (vida >= expVidaGained) {
        vida = expVidaGained;
        clearInterval(vidaInterval);
      }
      setDisplayExpVida(vida);
    }, 50);

    let alma = 0;
    const almaInterval = setInterval(() => {
      const increment = Math.ceil(expAlmaGained / 20) || 1;
      alma += increment;
      if (alma >= expAlmaGained) {
        alma = expAlmaGained;
        clearInterval(almaInterval);
      }
      setDisplayExpAlma(alma);
    }, 50);

    return () => {
        clearInterval(vidaInterval);
        clearInterval(almaInterval);
    }

  }, [show, expVidaGained, expAlmaGained]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <motion.div
        className="bg-zinc-900/90 p-6 rounded-2xl shadow-2xl border border-zinc-700 text-white w-96"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
      >
        <h2 className="text-2xl font-bold mb-4 text-center">🏆 Fin de Batalla</h2>

        {/* Barras de EXP */}
        <div className="space-y-3 mb-4">
          <div>
            <p className="text-sm">EXP Vida: +{displayExpVida.toFixed(0)}</p>
            <div className="w-full bg-zinc-800 h-4 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-yellow-400"
                initial={{ width: 0 }}
                animate={{ width: `${(displayExpVida / (expVidaGained || 1)) * 100}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </div>
          <div>
            <p className="text-sm">EXP Alma: +{displayExpAlma.toFixed(0)}</p>
            <div className="w-full bg-zinc-800 h-4 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-violet-400"
                initial={{ width: 0 }}
                animate={{ width: `${(displayExpAlma / (expAlmaGained || 1)) * 100}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </div>
        </div>

         <div className="text-center my-4 space-y-1">
             {levelUpVida && <div className="text-lg text-yellow-300 font-bold animate-pulse">¡Nivel Vida Subido!</div>}
             {levelUpAlma && <div className="text-lg text-violet-300 font-bold animate-pulse">¡Nivel Alma Subido!</div>}
         </div>

        {/* Loot / Recompensas */}
        {loot && (
          <div className="space-y-2 text-center mt-4">
            <p className="text-lg font-semibold">💰 Codex: {loot.codex}</p>
            <div className="flex justify-center flex-wrap gap-2 mt-2">
              {loot.items.map((item, i) => (
                <motion.div
                  key={i}
                  className="flex flex-col items-center bg-zinc-800/70 p-2 rounded-lg w-20"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.2, type: 'spring', stiffness: 300, damping: 15 }}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-xs mt-1 text-center">{item.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        )}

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
