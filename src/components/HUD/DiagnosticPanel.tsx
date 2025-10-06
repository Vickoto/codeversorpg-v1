
"use client";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useSimulation } from "@/hooks/useSimulation";
import CrisolButton from "./CrisolButton";

function DiagnosticPanel() {
  const { snapshot, cycle } = useSimulation();
  const [minimized, setMinimized] = useState(false);

  const togglePanel = () => setMinimized(!minimized);

  if (minimized) {
    // 🔘 Modo minimizado: solo el botón con el ciclo adentro
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <CrisolButton onToggle={togglePanel} />
      </div>
    );
  }

  // 🔍 Modo expandido: panel completo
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
          ✕
        </button>
      </div>

      {/* 🔹 Contador de ciclo (solo visible en modo expandido) */}
      <p className="text-sm text-white/80 mb-2">Ciclo: {cycle}</p>

      {/* Ejemplo de stats */}
      <div className="space-y-1 text-sm">
        <p>Nivel de Vida: {snapshot?.vida?.level ?? 1}</p>
        <p>EXP Vida: {snapshot?.vida?.exp?.toFixed(2) ?? 0} / {snapshot?.vida?.maxExp?.toFixed(2) ?? 0}</p>
        <p>Alma Lv: {snapshot?.alma?.nivel ?? 1}</p>
        <p>EXP Alma: {snapshot?.alma?.exp?.toFixed(2) ?? 0} / {snapshot?.alma?.maxExp?.toFixed(2) ?? 0}</p>
        <p>HP: {snapshot?.vida?.current ?? 0} / {snapshot?.vida?.max ?? 0}</p>
        <p>MP: {snapshot?.alma?.current ?? 0} / {snapshot?.alma?.max ?? 0}</p>
        <p>Energía: {snapshot?.energia?.current ?? 0} / {snapshot?.energia?.max ?? 0}</p>
      </div>
    </motion.div>
  );
}

export default DiagnosticPanel;
