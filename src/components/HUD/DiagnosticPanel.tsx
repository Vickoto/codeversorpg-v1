"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useSimulation } from "@/hooks/useSimulation";
import CrisolButton from "./CrisolButton";

export default function DiagnosticPanel() {
  const { snapshot, cycle } = useSimulation();
  const [minimized, setMinimized] = useState(false);

  const togglePanel = () => setMinimized(!minimized);

  // 🔹 Si está minimizado, solo muestra el botón del Crisol
  if (minimized) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <CrisolButton onToggle={togglePanel} />
      </div>
    );
  }

  // 🔹 Panel expandido
  return (
    <motion.div
      className="fixed bottom-6 right-6 p-4 bg-black/60 text-white rounded-xl 
                 w-[300px] md:w-[380px] backdrop-blur-lg border border-white/10 shadow-lg"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-bold text-lg">📊 Panel de Diagnóstico</h2>
        <button
          onClick={togglePanel}
          className="text-white/60 hover:text-white transition"
        >
          ✕
        </button>
      </div>

      {/* 🔁 Ciclo dentro del panel */}
      <p className="text-sm text-white/80 mb-3">Ciclo: {cycle}</p>

      {/* Ejemplo de stats */}
      <div className="space-y-1 text-sm">
        <p>Nivel de Vida: {snapshot?.vida?.nivel ?? 1}</p>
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

// 🩸 Subcomponente de barra con animaciones dinámicas
function Barra({
  label,
  percent,
  color,
}: {
  label: string;
  percent: number;
  color: string;
}) {
  const isLow = percent < 30;
  const pulseScale = isLow ? [1, 1.05, 1] : [1];
  const glowOpacity = isLow ? [0.3, 1, 0.3] : [0];

  return (
    <div className="relative">
      <div className="flex justify-between text-xs mb-1">
        <span>{label}</span>
        <span>{percent.toFixed(1)}%</span>
      </div>

      <div className="w-full h-2 bg-gray-700/50 rounded-full overflow-hidden relative">
        <motion.div
          className={`absolute inset-0 h-full bg-${color}-500`}
          style={{ width: `${percent}%` }}
          animate={{ width: `${percent}%`, scale: pulseScale }}
          transition={{
            duration: 0.6,
            repeat: isLow ? Infinity : 0,
            ease: "easeInOut",
          }}
        />

        {/* Efecto de brillo solo si está bajo */}
        {isLow && (
          <motion.div
            className={`absolute inset-0 h-full bg-${color}-300 blur-md`}
            style={{ width: `${percent}%` }}
            animate={{ opacity: glowOpacity }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}
      </div>
    </div>
  );
}