
"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import VitalBar from "../HUD/VitalBar";
import { Button } from "../ui/button";

interface RewardData {
  expVida: number;
  expAlma: number;
  codex: number;
  item: string;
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
  if (!visible) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="victory-screen"
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-[1000]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-zinc-900/90 text-white p-6 rounded-2xl border border-zinc-700 shadow-2xl w-[400px] text-center relative overflow-hidden"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <h2 className="text-2xl font-bold text-yellow-300 mb-2 animate-pulse">
              🎖️ ¡Victoria!
            </h2>
            <p className="text-sm text-zinc-300 mb-4">
              El Crisol emite una resonancia de triunfo...
            </p>

            {/* ✨ Mostrar recompensas y barras de EXP directamente */}
            <div className="text-sm text-zinc-400 mb-2">
              <p>
                Codex obtenidos:{" "}
                <span className="text-cyan-300 font-semibold">
                  +{rewards.codex}
                </span>
              </p>
              <p>
                Objeto adquirido:{" "}
                <span className="text-violet-300">{rewards.item}</span>
              </p>
            </div>

            <div className="space-y-2 mt-4">
              <VitalBar
                label={`EXP Vida (Lv ${rewards.prevLevelVida} → ${rewards.newLevelVida})`}
                value={rewards.expVida}
                max={100}
                color="cyan"
                showParticles={true}
              />
              <VitalBar
                label={`EXP Alma (Lv ${rewards.prevLevelAlma} → ${rewards.newLevelAlma})`}
                value={rewards.expAlma}
                max={100}
                color="violet"
                showParticles={true}
              />
            </div>

            {/* 🔘 Botón manual de continuar */}
            <div className="mt-4">
              <Button
                onClick={() => {
                  if (onComplete) onComplete();
                }}
                className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg text-sm"
              >
                Continuar
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
