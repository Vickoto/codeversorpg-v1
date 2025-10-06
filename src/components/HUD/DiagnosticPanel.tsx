
"use client";
import { motion } from "framer-motion";
import { usePulse } from "@/hooks/usePulse";
import VitalBar from "./VitalBar";
import { useEffect, useRef } from "react";
import { soundEngine } from "@/lib/simulation/soundEngine";

export default function DiagnosticPanel({ snapshot }: any) {
  const { intensity, cycle } = usePulse();

  const vida = snapshot?.stats?.vida ?? 0;
  const mana = snapshot?.stats?.mana ?? 0;
  const energia = snapshot?.stats?.energia ?? 0;
  const vidaMax = snapshot?.stats?.vidaMax ?? 100;
  const manaMax = snapshot?.stats?.manaMax ?? 100;
  const energiaMax = snapshot?.stats?.energiaMax ?? 100;
  const expVida = snapshot?.vida?.exp ?? 0;
  const expAlma = snapshot?.alma?.exp ?? 0;

  const prevExpVida = useRef(expVida);
  const prevExpAlma = useRef(expAlma);

  useEffect(() => {
    if (expVida !== prevExpVida.current || expAlma !== prevExpAlma.current) {
      soundEngine.playEcho("exp");
      prevExpVida.current = expVida;
      prevExpAlma.current = expAlma;
    }
  }, [expVida, expAlma]);

  if (!snapshot) return null;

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
        <VitalBar label="Alma" value={mana} max={manaMax} color="bg-blue-500" />
      )}
      {energiaMax > 0 && (
        <VitalBar label="Energía" value={energia} max={energiaMax} color="bg-yellow-400" />
      )}
       <div className="text-xs text-gray-400 mt-3">
            <div>EXP Vida: {expVida.toFixed(1)}</div>
            <div>EXP Alma: {expAlma.toFixed(1)}</div>
      </div>
      <div className="text-xs text-gray-500 mt-2 text-center">
            Ciclo {cycle ?? "?"}
      </div>
    </motion.div>
  );
}
