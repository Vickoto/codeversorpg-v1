"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useSimulation } from "@/hooks/useSimulation";
import CrisolButton from "./CrisolButton";
import VitalBar from "./VitalBar";
import SimulationLog from "./SimulationLog";

export default function DiagnosticPanel() {
  const { snapshot, cycle } = useSimulation();
  const [minimized, setMinimized] = useState(false);

  const togglePanel = () => setMinimized(!minimized);

  const vidaPct = ((snapshot?.vida?.current ?? 0) / (snapshot?.vida?.max ?? 1)) * 100;
  const almaPct = ((snapshot?.alma?.current ?? 0) / (snapshot?.alma?.max ?? 1)) * 100;
  const energiaPct = ((snapshot?.energia?.current ?? 0) / (snapshot?.energia?.max ?? 1)) * 100;

  if (minimized) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <CrisolButton onToggle={togglePanel} />
      </div>
    );
  }

  return (
    <motion.div
      className="fixed bottom-6 right-6 p-4 bg-black/60 text-white rounded-xl 
                 w-[300px] md:w-[380px] backdrop-blur-lg border border-white/10 shadow-lg"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-bold text-lg">📊 Panel de Diagnóstico</h2>
        <button
          onClick={togglePanel}
          className="text-white/60 hover:text-white transition"
        >
          ⤢ Minimizar
        </button>
      </div>

      <p className="text-sm text-white/80 mb-3">Ciclo: {cycle}</p>
      
      <div className="space-y-3">
        <VitalBar label="Vida" percent={vidaPct} color="red" current={snapshot?.vida?.current ?? 0} max={snapshot?.vida?.max ?? 0} />
        <VitalBar label="Alma" percent={almaPct} color="blue" current={snapshot?.alma?.current ?? 0} max={snapshot?.alma?.max ?? 0} />
        <VitalBar label="Energía" percent={energiaPct} color="amber" current={snapshot?.energia?.current ?? 0} max={snapshot?.energia?.max ?? 0} />
      </div>

      <div className="pt-3 mt-3 border-t border-white/10">
        <SimulationLog />
      </div>
    </motion.div>
  );
}
