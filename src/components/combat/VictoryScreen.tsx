"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLevelUpSound, LevelUpEffect } from "@/hooks/useLevelUpEffect";
import VitalBar from "../HUD/VitalBar";
import { Button } from "../ui/button";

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
  const [expVida, setExpVida] = useState(0);
  const [expAlma, setExpAlma] = useState(0);
  const [levelUpVida, setLevelUpVida] = useState(false);
  const [levelUpAlma, setLevelUpAlma] = useState(false);

  // 🎵 Hooks para gestionar el sonido de subida de nivel
  useLevelUpSound(levelUpVida);
  useLevelUpSound(levelUpAlma);

  useEffect(() => {
    if (visible) {
      setInternalVisible(true);
      setExpVida(0);
      setExpAlma(0);
      setLevelUpVida(false);
      setLevelUpAlma(false);

      const step = 2; // velocidad de llenado
      const interval = setInterval(() => {
        let vidaDone = false;
        let almaDone = false;
        
        setExpVida(prev => {
            if (prev >= rewards.expVida) {
                vidaDone = true;
                return prev;
            }
            const next = Math.min(prev + step, rewards.expVida);
            if (next === rewards.expVida && rewards.newLevelVida > rewards.prevLevelVida && !levelUpVida) {
                setLevelUpVida(true);
            }
            return next;
        });

        setExpAlma(prev => {
            if (prev >= rewards.expAlma) {
                almaDone = true;
                return prev;
            }
            const next = Math.min(prev + step, rewards.expAlma);
             if (next === rewards.expAlma && rewards.newLevelAlma > rewards.prevLevelAlma && !levelUpAlma) {
                setLevelUpAlma(true);
            }
            return next;
        });

        if (vidaDone && almaDone) {
            clearInterval(interval);
        }

      }, 50);

      return () => clearInterval(interval);
    } else {
        setInternalVisible(false);
    }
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

            {/* Recompensas con iconos */}
            <div className="text-sm text-zinc-400 mb-2 space-y-1">
              <p>
                📘 Codex obtenidos:{" "}
                <span className="text-cyan-300 font-semibold">
                  +{rewards.codex}
                </span>
              </p>
              <p>
                {rewards.itemIcon || "🗡️"} Objeto adquirido:{" "}
                <span className="text-violet-300">{rewards.item}</span>
              </p>
            </div>

            {/* Barras de EXP animadas */}
            <div className="space-y-2 mt-4">
              <VitalBar
                label={`EXP Vida (Lv ${rewards.prevLevelVida} → ${rewards.newLevelVida})`}
                value={expVida}
                max={100}
                color="cyan"
                showParticles={true}
              />
              <VitalBar
                label={`EXP Alma (Lv ${rewards.prevLevelAlma} → ${rewards.newLevelAlma})`}
                value={expAlma}
                max={100}
                color="violet"
                showParticles={true}
              />
            </div>
            
            {/* ✨ Efectos visuales de Level Up */}
            <LevelUpEffect active={levelUpVida} color="#facc15" />
            <LevelUpEffect active={levelUpAlma} color="#a855f7" />


            {/* Botón Continuar */}
            <div className="mt-4">
               <Button
                onClick={() => {
                  setInternalVisible(false);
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
