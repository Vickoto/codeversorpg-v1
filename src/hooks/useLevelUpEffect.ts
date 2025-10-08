"use client";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

let audioEnabled = true;

// 🔊 Simulación del sonido de fanfarria (a implementar por el Artífice)
export function playFanfare(type: "levelup" | "victory" = "levelup") {
  if (!audioEnabled) return;
  console.log(`🎵 Fanfarria ${type.toUpperCase()} (8-bit) [placeholder]`);
  // Aquí el Artífice inyectará su generador 8-bit real más adelante.
}

// 💫 Hook visual del destello radial
export function LevelUpEffect({ active, color = "#facc15" }: { active: boolean; color?: string }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="absolute inset-0 pointer-events-none flex items-center justify-center"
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

// 🔧 Hook funcional (controla sonido + destello)
export function useLevelUpEffect({ trigger, color = "#facc15" }: { trigger: boolean, color?: string }) {
  useEffect(() => {
    if (trigger) playFanfare("levelup");
  }, [trigger]);

  return <LevelUpEffect active={trigger} color={color} />;
}
