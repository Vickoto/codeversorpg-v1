"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import VitalBar from "../HUD/VitalBar";
import LevelUpEffect from "@/hooks/useLevelUpEffect";
import { playFanfare } from "@/lib/audio/fanfare";

interface RewardData {
  expVida: number;
  expAlma: number;
  codex: number;
  item: string;
  itemIcon?: string;
  prevLevelVida: number;
  newLevelVida: number;
  prevLevelAlma: number;
  newLevelAlma: number;
}

export default function VictoryScreen({
  visible,
  rewards,
  onComplete,
}: {
  visible: boolean;
  rewards: RewardData;
  onComplete?: () => void;
}) {
  const [internalVisible, setInternalVisible] = useState(visible);
  const [showParticlesCodex, setShowParticlesCodex] = useState(false);
  const [showParticlesItem, setShowParticlesItem] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setInternalVisible(true);
    setShowParticlesCodex(true);
    setShowParticlesItem(true);

    if (rewards.newLevelVida > rewards.prevLevelVida || rewards.newLevelAlma > rewards.prevLevelAlma) {
      playFanfare("levelup");
    }

    const timeout = setTimeout(() => {
      setShowParticlesCodex(false);
      setShowParticlesItem(false);
    }, 1800);

    return () => clearTimeout(timeout);
  }, [visible, rewards]);

  if (!internalVisible) return null;

  return (
    <AnimatePresence>
      {internalVisible && (
        <motion.div
          key="victory-screen"
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-[1000]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-zinc-900/90 text-white p-6 rounded-2xl border border-zinc-700 shadow-2xl w-[400px] text-center relative overflow-hidden"
            initial={{ scale: 0.5, opacity: 0, boxShadow: "0 0 0px #fff" }}
            animate={{
              scale: 1,
              opacity: 1,
              boxShadow: "0 0 24px #facc15, 0 0 48px #facc15 inset",
            }}
            exit={{ scale: 0.7, opacity: 0, boxShadow: "0 0 0px #fff" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="text-2xl font-bold text-yellow-300 mb-2 animate-pulse">
              🎖️ ¡Victoria!
            </h2>
            <p className="text-sm text-zinc-300 mb-4">
              El Crisol emite una resonancia de triunfo...
            </p>

            {/* Recompensas con partículas */}
            <div className="text-sm text-zinc-400 mb-2 space-y-2 flex flex-col items-center">
              <motion.div
                className="flex items-center gap-2"
                animate={showParticlesCodex ? { scale: [1, 1.4, 1], rotate: [0, 10, -10, 0] } : {}}
                transition={{ duration: 1 }}
              >
                📘
                <span className="text-cyan-300 font-semibold">+{rewards.codex}</span>
              </motion.div>
              <motion.div
                className="flex items-center gap-2"
                animate={showParticlesItem ? { scale: [1, 1.3, 1], rotate: [0, -10, 10, 0] } : {}}
                transition={{ duration: 1 }}
              >
                {rewards.itemIcon || "🗡️"} <span className="text-violet-300">{rewards.item}</span>
              </motion.div>
            </div>

            {/* Barras de EXP con LevelUpEffect */}
            <div className="space-y-2 mt-4 relative">
              {/* EXP Vida dorada */}
              <VitalBar
                label={`EXP Vida (Lv ${rewards.prevLevelVida} → ${rewards.newLevelVida})`}
                value={rewards.expVida}
                max={100}
                color="gold"       // <- cambio dorado
                showParticles={true}
              />
              <LevelUpEffect
                active={rewards.newLevelVida > rewards.prevLevelVida}
                color="#facc15"    // <- glow dorado
              />

              {/* EXP Alma mantiene violeta */}
              <VitalBar
                label={`EXP Alma (Lv ${rewards.prevLevelAlma} → ${rewards.newLevelAlma})`}
                value={rewards.expAlma}
                max={100}
                color="violet"
                showParticles={true}
              />
              <LevelUpEffect
                active={rewards.newLevelAlma > rewards.prevLevelAlma}
                color="#d8b4fe"
              />
            </div>

            {/* Botón Continuar */}
            <div className="mt-4">
              <button
                onClick={() => {
                  setInternalVisible(false);
                  if (onComplete) onComplete();
                }}
                className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg text-sm"
              >
                Continuar
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
