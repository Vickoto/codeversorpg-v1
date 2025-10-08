"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { playFanfare } from "@/lib/audio/fanfare";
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
  const [stage, setStage] = useState<"intro" | "showBars" | "done">("intro");
  const [internalVisible, setInternalVisible] = useState(visible);

  useEffect(() => {
    if (visible) {
      setInternalVisible(true);
      setStage("intro");
      playFanfare("victory");

      const t1 = setTimeout(() => setStage("showBars"), 1500); // mostrar barras
      const t2 = setTimeout(() => setStage("done"), 4000); // mostrar fin
      const t3 = setTimeout(() => {
        if (onComplete) onComplete();
        setInternalVisible(false);
      }, 6000); // cerrar total

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    } else {
        setInternalVisible(false);
    }
  }, [visible, onComplete]);

  const handleClose = () => {
    setInternalVisible(false);
    if(onComplete) onComplete();
  }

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
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* ✨ Halo visual */}
            <motion.div
              className="absolute inset-0 bg-gradient-radial from-yellow-500/10 to-transparent"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: [0.2, 0.5, 0.2], scale: [0.8, 1.2, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />

            <h2 className="text-2xl font-bold text-yellow-300 mb-2 animate-pulse relative z-10">
              🎖️ ¡Victoria!
            </h2>
            <p className="text-sm text-zinc-300 mb-4 relative z-10">
              El Crisol emite una resonancia de triunfo...
            </p>

            {/* ✨ Texto o animación antes de mostrar recompensas */}
            {stage === "intro" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="text-zinc-400 text-sm mt-4 relative z-10"
              >
                Calculando recompensas...
              </motion.div>
            )}

            {/* ✨ Mostrar recompensas y barras de EXP */}
            {stage === "showBars" && (
              <div className="relative z-10">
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
              </div>
            )}

            {/* ✨ Fin de recompensas */}
            {stage === "done" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 text-sm text-green-400 relative z-10"
              >
                ✅ Recompensas registradas
              </motion.div>
            )}

            {/* 🔘 Botón manual de continuar */}
            <div className="relative z-10 mt-4">
              <Button
                onClick={handleClose}
                className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg mt-4 text-sm"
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