"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import VitalBar from "../HUD/VitalBar";
import { LevelUpEffect } from "@/hooks/useLevelUpEffect";
import { playFanfare } from "@/lib/audio/fanfare";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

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
  const [expVidaAnim, setExpVidaAnim] = useState(0);
  const [expAlmaAnim, setExpAlmaAnim] = useState(0);
  const [sparkVida, setSparkVida] = useState(false);
  const [sparkAlma, setSparkAlma] = useState(false);

  const animatedCodex = useAnimatedCounter(visible ? rewards.codex : 0, "coin");

  useEffect(() => {
    if (!visible) {
        setInternalVisible(false);
        return;
    };
    setInternalVisible(true);

    // Animar EXP Vida con chispas
    let vida = 0;
    const vidaInterval = setInterval(() => {
      vida += 2;
      if (vida >= rewards.expVida) {
        vida = rewards.expVida;
        clearInterval(vidaInterval);
      }
      setExpVidaAnim(vida);
      setSparkVida(true);
      setTimeout(() => setSparkVida(false), 100);
    }, 20);

    // Animar EXP Alma con chispas
    let alma = 0;
    const almaInterval = setInterval(() => {
      alma += 2;
      if (alma >= rewards.expAlma) {
        alma = rewards.expAlma;
        clearInterval(almaInterval);
      }
      setExpAlmaAnim(alma);
      setSparkAlma(true);
      setTimeout(() => setSparkAlma(false), 100);
    }, 20);

    // Fanfarria si hay subida de nivel
    if (rewards.newLevelVida > rewards.prevLevelVida || rewards.newLevelAlma > rewards.prevLevelAlma) {
      playFanfare("levelup");
    }

    return () => {
      clearInterval(vidaInterval);
      clearInterval(almaInterval);
    };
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
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="text-2xl font-bold text-yellow-300 mb-2 animate-pulse">
              🎖️ ¡Victoria!
            </h2>
            <p className="text-sm text-zinc-300 mb-4">
              El Crisol emite una resonancia de triunfo...
            </p>

            {/* Recompensas */}
            <div className="text-sm text-zinc-400 mb-2 space-y-2 flex flex-col items-center">
              <motion.div
                className="flex items-center gap-2"
                animate={{ scale: [1, 1.4, 1], rotate: [0, 10, -10, 0] }}
                transition={{ duration: 1 }}
              >
                📘 <span className="text-cyan-300 font-semibold">+{animatedCodex}</span>
              </motion.div>
              <motion.div
                className="flex items-center gap-2"
                animate={{ scale: [1, 1.3, 1], rotate: [0, -10, 10, 0] }}
                transition={{ duration: 1 }}
              >
                {rewards.itemIcon || "🗡️"} <span className="text-violet-300">{rewards.item}</span>
              </motion.div>
            </div>

            {/* Barras de EXP */}
            <div className="space-y-2 mt-4 relative">
              <VitalBar
                label={`EXP Vida (Lv ${rewards.prevLevelVida} → ${rewards.newLevelVida})`}
                value={expVidaAnim}
                max={100}
                color="gold"
                showParticles={sparkVida}
              />
              <LevelUpEffect
                active={rewards.newLevelVida > rewards.prevLevelVida}
                color="#facc15"
              />

              <VitalBar
                label={`EXP Alma (Lv ${rewards.prevLevelAlma} → ${rewards.newLevelAlma})`}
                value={expAlmaAnim}
                max={100}
                color="violet"
                showParticles={sparkAlma}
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
