
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { useLevelUpSound, LevelUpEffect } from "@/hooks/useLevelUpEffect";

export default function EndBattleScreen({ show, rewards, onClose }: { show: boolean, rewards: any, onClose: () => void }) {
  const [displayExpVida, setDisplayExpVida] = useState(0);
  const [displayExpAlma, setDisplayExpAlma] = useState(0);
  const [levelUpVida, setLevelUpVida] = useState(false);
  const [levelUpAlma, setLevelUpAlma] = useState(false);
  const [particles, setParticles] = useState<any[]>([]);

  const expVidaGained = rewards?.expVida ?? 0;
  const expAlmaGained = rewards?.expAlma ?? 0;
  
  const prevVida = rewards?.prevLevels?.vida ?? 1;
  const newVida = rewards?.newLevels?.vida ?? prevVida;

  const prevAlma = rewards?.prevLevels?.alma ?? 1;
  const newAlma = rewards?.newLevels?.alma ?? prevAlma;

  // 🔊 Sonido de Level Up (mantiene la regla de hooks)
  useLevelUpSound(levelUpVida);
  useLevelUpSound(levelUpAlma);


  // Animar conteo de EXP
  useEffect(() => {
    if (show) {
      let vida = 0, alma = 0;
      const interval = setInterval(() => {
        let vidaDone = false;
        let almaDone = false;

        if (vida < expVidaGained) {
          vida += Math.ceil(expVidaGained / 30);
          setDisplayExpVida(Math.min(vida, expVidaGained));
        } else {
          vidaDone = true;
        }
        
        if (alma < expAlmaGained) {
          alma += Math.ceil(expAlmaGained / 30);
          setDisplayExpAlma(Math.min(alma, expAlmaGained));
        } else {
          almaDone = true;
        }

        if (vidaDone && almaDone) {
          clearInterval(interval);
          if (newVida > prevVida) setLevelUpVida(true);
          if (newAlma > prevAlma) setLevelUpAlma(true);
        }
      }, 50);
      return () => clearInterval(interval);
    } else {
        setDisplayExpAlma(0);
        setDisplayExpVida(0);
        setLevelUpAlma(false);
        setLevelUpVida(false);
    }
  }, [show, expVidaGained, expAlmaGained, newVida, prevVida, newAlma, prevAlma]);

  // Generar partículas de Level Up
  useEffect(() => {
    if (show && (levelUpVida || levelUpAlma)) {
      const newParticles = Array.from({ length: 20 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 90 + 5,
        y: Math.random() * 20 + 40,
        color: levelUpVida ? "#facc15" : "#a855f7"
      }));
      setParticles(newParticles);
      const timer = setTimeout(() => setParticles([]), 1200);
      return () => clearTimeout(timer);
    }
  }, [levelUpVida, levelUpAlma, show]);

  if (!show) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative bg-zinc-900/90 border border-zinc-700 rounded-2xl p-8 w-[500px] shadow-2xl text-center overflow-hidden"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 120, damping: 12 }}
          >
            <h2 className="text-2xl font-bold mb-4 text-yellow-200">
              ¡Victoria!
            </h2>

            {/* Barras de EXP */}
            <div className="space-y-5 mb-6 relative">
              {/* EXP Vida */}
              <div className="relative">
                <p className="text-sm text-yellow-200 mb-1">
                  EXP Vida +{displayExpVida}
                </p>
                <div className="w-full bg-zinc-800 h-4 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-yellow-500 to-amber-300"
                    initial={{ width: 0 }}
                    animate={{
                      width: `${Math.min((displayExpVida / (expVidaGained || 1)) * 100, 100)}%`,
                    }}
                    transition={{ duration: 1 }}
                  />
                </div>

                {levelUpVida && (
                  <motion.div
                    className="absolute -top-10 left-1/2 -translate-x-1/2 text-yellow-300 font-bold text-lg drop-shadow-lg"
                    initial={{ scale: 0 }}
                    animate={{
                      scale: [1.5, 1, 1.2, 1],
                      opacity: [0, 1, 1, 0],
                    }}
                    transition={{ duration: 1.5 }}
                  >
                    Vida ↑ Nivel {prevVida} → {newVida}
                  </motion.div>
                )}
              </div>

              {/* EXP Alma */}
              <div className="relative">
                <p className="text-sm text-violet-300 mb-1">
                  EXP Alma +{displayExpAlma}
                </p>
                <div className="w-full bg-zinc-800 h-4 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-400"
                    initial={{ width: 0 }}
                    animate={{
                      width: `${Math.min((displayExpAlma / (expAlmaGained || 1)) * 100, 100)}%`,
                    }}
                    transition={{ duration: 1 }}
                  />
                </div>

                {levelUpAlma && (
                  <motion.div
                    className="absolute -top-10 left-1/2 -translate-x-1/2 text-violet-300 font-bold text-lg drop-shadow-lg"
                    initial={{ scale: 0 }}
                    animate={{
                      scale: [1.5, 1, 1.2, 1],
                      opacity: [0, 1, 1, 0],
                    }}
                    transition={{ duration: 1.5 }}
                  >
                    Alma ↑ Nivel {prevAlma} → {newAlma}
                  </motion.div>
                )}
              </div>
            </div>

            {/* Loot */}
            <div className="text-sm space-y-2">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-cyan-300"
              >
                +{rewards.codex} Codex
              </motion.p>

              {rewards.items?.map((item: any, i: number) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 + i * 0.2 }}
                  className="text-sky-200"
                >
                  Obtuviste: <span className="text-white font-semibold">{item.name}</span>
                </motion.p>
              ))}
            </div>
            
            <Button className="mt-8 w-full" onClick={onClose}>Continuar</Button>

            {/* ✨ Efectos visuales de Level Up */}
            <LevelUpEffect active={levelUpVida} color="#facc15" />
            <LevelUpEffect active={levelUpAlma} color="#a855f7" />


            {/* Partículas */}
            {particles.map((p: any) => (
              <motion.div
                key={p.id}
                className="absolute w-2 h-2 rounded-full blur-sm"
                style={{
                  backgroundColor: p.color,
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                }}
                initial={{ opacity: 1, scale: 1 }}
                animate={{ y: -30, opacity: 0, scale: 0.3 }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
