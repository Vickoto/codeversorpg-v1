// src/components/HUD/DiagnosticPanel.tsx
"use client";
import { motion } from "framer-motion";
import { usePulse } from "@/hooks/usePulse";
import VitalBar from "./VitalBar";

export default function DiagnosticPanel({ snapshot }: any) {
  const { intensity } = usePulse();
  const vida = snapshot.stats?.vida ?? 0;
  const mana = snapshot.stats?.mana ?? 0;
  const energia = snapshot.stats?.energia ?? 0;
  const vidaMax = snapshot.stats?.vidaMax ?? 100;
  const manaMax = snapshot.stats?.manaMax ?? 100;
  const energiaMax = snapshot.stats?.energiaMax ?? 100;

  return (
    <motion.div
      animate={{
        scale: 1 + 0.02 * intensity,
        boxShadow: `0 0 ${4 + intensity * 10}px rgba(255,255,255,0.3)`
      }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="p-4 rounded-xl bg-black/60 backdrop-blur-md border border-gray-700 shadow-lg w-72"
    >
      <h2 className="text-lg font-bold text-white mb-2 text-center">
        Diagnóstico del Crisol
      </h2>

      <VitalBar label="Vida" value={vida} max={vidaMax} color="bg-red-500" />
      {manaMax > 0 && (
        <VitalBar label="Mana" value={mana} max={manaMax} color="bg-blue-500" />
      )}
      {energiaMax > 0 && (
        <VitalBar label="Energía" value={energia} max={energiaMax} color="bg-yellow-400" />
      )}
    </motion.div>
  );
}
