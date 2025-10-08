"use client";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { playFanfare } from "@/lib/audio/fanfare"; 
// Si no existe, descomenta temporalmente:
// export function playFanfare(type: string) { console.log(`🎶 ${type}`); }

// 🎵 Hook solo para reproducir el sonido de Level Up
export function useLevelUpSound(trigger: boolean) {
  useEffect(() => {
    if (trigger) playFanfare("levelup");
  }, [trigger]);
}

// 💫 Componente visual del halo de Level Up
export function LevelUpEffect({
  active,
  color = "#facc15",
}: {
  active: boolean;
  color?: string;
}) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="absolute inset-0 pointer-events-none flex items-center justify-center z-50"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: [0, 1, 0], scale: [1, 1.4, 1.8] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <div
            className="w-[300px] h-[300px] rounded-full blur-3xl"
            style={{
              background: `radial-gradient(circle, ${color}40 0%, transparent 70%)`,
              filter: "drop-shadow(0 0 10px rgba(255,255,255,0.4))",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
