
"use client";
import { motion } from "framer-motion";
import { useSimulation } from "@/hooks/useSimulation";

function CrisolButton({ onToggle }: { onToggle: () => void }) {
  const { snapshot, cycle } = useSimulation();
  const vida = snapshot?.vida?.current ?? 0;
  const vidaMax = snapshot?.vida?.max ?? 100;
  const vidaPct = Math.min((vida / vidaMax) * 100, 100);

  // Estado del color según nivel de vida
  const color =
    vidaPct < 30 ? "red-500" : vidaPct < 70 ? "amber-400" : "green-400";

  // Escala pulsante según estado vital
  const scale =
    vidaPct < 30 ? [1, 1.25, 1] : vidaPct < 70 ? [1, 1.15, 1] : [1, 1.08, 1];
  const duration =
    vidaPct < 30 ? 0.6 : vidaPct < 70 ? 1.2 : 2; // velocidad del pulso

  return (
    <motion.button
      onClick={onToggle}
      className={`relative flex flex-col items-center justify-center rounded-full bg-${color}/20 border border-${color} shadow-lg w-20 h-20 backdrop-blur-md`}
      animate={{ scale }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <motion.div
        key={cycle}
        className={`absolute inset-0 rounded-full bg-${color}/30 blur-md`}
        initial={{ opacity: 0.8, scale: 0.9 }}
        animate={{ opacity: 0, scale: 1.3 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />
      <p className={`text-${color} font-mono text-lg font-bold z-10`}>
        {cycle}
      </p>
      <span className="text-[10px] text-white/60 z-10">Crisol</span>
    </motion.button>
  );
}

export default CrisolButton;
